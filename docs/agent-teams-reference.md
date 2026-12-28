# Agent Teams: Master Reference

Written for: Claude Code, when designing and spawning agent teams in this repo (and future repos).

Source: https://code.claude.com/docs/en/agent-teams (fetched 2026-12-28). Agent teams are experimental. Re-check the source before relying on version-specific details, since behavior changes between Claude Code releases.

---

## 1. What an agent team is

An agent team is one **lead** Claude Code session plus several **teammates**. Each teammate is a separate Claude Code instance with its own context window. Teammates message each other directly and share a task list. The lead assigns work, coordinates, and synthesizes results. You can also message any teammate directly.

| Component | Role |
| :- | :- |
| Team lead | The main session. Spawns teammates, assigns tasks, synthesizes results. Fixed for the session's lifetime. |
| Teammates | Independent Claude Code instances, each working on assigned or self-claimed tasks. |
| Task list | Shared work items (pending / in progress / completed), with dependencies. Used by agents that have the Task tools. |
| Mailbox | Messaging between agents. |

---

## 2. Decision: team, subagents, or a single session?

| | Single session | Subagents | Agent team |
| :- | :- | :- | :- |
| Context | One window | Own window; result returns to caller | Own window per teammate; fully independent |
| Communication | n/a | Return a result to the caller (named subagents can also message each other) | Teammates message each other directly |
| Coordination | You | Main agent manages all work | Self-coordination via messages + shared task list |
| Best for | Sequential work, small changes | Focused tasks where only the answer matters | Work that needs discussion, challenge, or independent parallel ownership |
| Token cost | Baseline | Lower (results summarized back) | Highest (each teammate is a full Claude instance) |

**Default to a single session or subagents.** Use a team only when teammates need to share findings, challenge each other, or work in parallel on separate files.

**Use a team for:**
- **Parallel review / research:** e.g., security, performance, and test-coverage reviewers on the same PR.
- **New modules or features** where each teammate owns distinct files.
- **Debugging with competing hypotheses:** teammates try to disprove each other, which counters anchoring.
- **Cross-layer work:** frontend, backend, and tests, each owned by one teammate.

**Avoid a team for:**
- Sequential tasks where step N depends on step N-1.
- Many edits to the same file.
- Routine, small tasks. The coordination cost exceeds the benefit.

---

## 3. Enabling agent teams

Agent teams are **disabled by default**. Enable via environment variable, either in the shell or in settings:

```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}
```

**Side effect to know about:** while enabled, a subagent Claude names in an Agent call (with a `name`) launches as a **teammate**, so teams can form without you asking. Claude Code does not ask for confirmation. To turn this off, set the variable to `"0"` in settings. No new session is needed.

- Setting `0` in user `settings.json` is overridden by higher-precedence sources (project, local, `--settings`) setting `1`, and by managed settings.
- Teams require an **interactive session**. With `-p` (print mode) or the Agent SDK, teammates are not spawned, and named subagents run as ordinary subagents.

---

## 4. Starting a team

Describe the task and the teammates in natural language. Name roles and, if useful, the count and model:

```text
Spawn 3 teammates to review PR #142:
- One focused on security implications
- One checking performance impact
- One validating test coverage
Have them each review and report findings.
```

Notes:
- Claude may use **subagents instead of teammates** even when you want a team. Subagents show in the same panel, so the panel alone does not prove a team formed. If Claude used subagents, ask again and say explicitly "create an agent team."
- Give predictable **names** in the instruction if you will message teammates later. The lead assigns names at spawn; any teammate can message any other by name.

---

## 5. Display modes

| Mode | How | Requirements |
| :- | :- | :- |
| **In-process** (default) | All teammates run in your main terminal. Navigate with the agent panel. | Any terminal |
| **Split panes** | Each teammate gets a pane. | tmux, or iTerm2 with `it2` CLI and Python API enabled |

Set the mode in `~/.claude/settings.json`:

```json
{
  "teammateMode": "auto"
}
```

- `"auto"`: split panes inside tmux/iTerm2, in-process elsewhere.
- `"tmux"`: split panes in a separate tmux session, when outside tmux/iTerm2. Copy the `View teammates` command from the prompt to watch.
- `"iterm2"`: use when panes do not open in your iTerm2 window.
- One-session override: `claude --teammate-mode auto` (experimental flag, not in `--help`).

tmux note: `tmux -CC` in iTerm2 is the suggested entry point. Usage tags set with `/tags` are only attributed to teammates when running under tmux.

### In-process controls

| Key / action | Effect |
| :- | :- |
| Up / Down | Select a teammate in the agent panel |
| Enter | Open the selected teammate's transcript and message it |
| Escape | Clear selection. While viewing a transcript, interrupts that teammate's current turn |
| `x` (on selected teammate) | Stop that teammate |
| Ctrl+T | Toggle the task list |
| Shift+Tab (while viewing) | Cycle that teammate's permission mode |

While viewing an in-process teammate: plain text and skills go to that teammate. `/compact`, `/clear`, `/rewind` act on the **lead** (you will be asked to confirm). `/model` and `/fast` do not run from this view; they set the lead's settings.

Panel display: idle rows hide after 30 seconds once every agent is idle, and reappear on the next turn. Beyond three idle teammates, extras collapse into one row (e.g., `2 idle agents`).

---

## 6. Controlling the team

### Models
Claude picks each teammate's model from, in order:
1. The model named in your spawn prompt for that teammate.
2. For a subagent-definition-based teammate, the definition's `model` (`inherit` = lead's model).
3. `CLAUDE_CODE_SUBAGENT_MODEL`, if set to anything other than `inherit`.
4. The lead's current model.

`CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (v2.1.257+) skips sources 1 and 2. A mod's `agent.spawn` hook can also override the model.

Blocked models (per `availableModels`) fall back to the lead's model, or to `CLAUDE_CODE_SUBAGENT_MODEL` first when set. Family aliases like `opus` are resolved to the newest permitted version on the Anthropic API and Claude Platform on AWS.

`teammateDefaultModel` was removed in v2.1.234 and is ignored. Name the model in the prompt instead.

### Plan before implementing
For risky work, start the lead in plan mode:

```bash
claude --permission-mode plan
```

A teammate spawned while the lead is in plan mode plans first. When its plan is ready it sends an approval request. If you have not changed its permission mode since spawn, the plan is **auto-approved** without the lead reviewing it. If you put a running in-process teammate into plan mode yourself (Shift+Tab), the **lead** reviews the plan instead.

### Messaging
- Message a teammate by name, directly or via the lead.
- "Send to everyone" is not a single action. Send one message per recipient.
- Permission prompts from teammates appear in the **lead** session. Approve them there.

### Task assignment
- **Lead assigns:** tell the lead which teammate takes which task.
- **Self-claim:** after finishing, a teammate takes the next unassigned, unblocked task.
- A task depending on incomplete tasks shows as blocked. Dependencies unblock automatically on completion.

### Shutdown
Ask by name: `Ask the researcher teammate to shut down`. The teammate may approve (exit gracefully) or reject with an explanation. The team config is removed when the lead's session exits normally.

---

## 7. Quality gates (hooks)

| Hook | When it runs | Exit code 2 |
| :- | :- | :- |
| `TeammateIdle` | A teammate is about to go idle | Sends feedback; teammate keeps working |
| `TaskCreated` | A task is being created | Prevents creation; sends feedback |
| `TaskCompleted` | A task is being marked complete | Prevents completion; sends feedback |

Use these to enforce rules such as "tests must pass before a task is complete."

---

## 8. Teammate definitions (reusable roles)

Define a role once as a subagent definition (project, user, managed, or plugin scope), and reuse it as either a subagent or a teammate:

```text
Spawn a teammate using the security-reviewer agent type to audit the auth module.
```

Which parts of a definition apply:

| Field | In-process teammates | Split-pane teammates |
| :- | :- | :- |
| `tools` | Limits tools. Adds Read/Write/Edit if persistent memory is on, plus `SendMessage` and Task tools | Limits tools (same base rule) |
| `model` | Used if the spawn prompt names no model | Same |
| `disallowedTools` | Removed from the set; `SendMessage` and Task tools stay even if listed | Applies |
| `effort` | Applied | Applied |
| `autoCompactWindow` | Applied (v2.1.296+) | Ignored |
| Body | Appended to the default system prompt | **Replaces** the default system prompt |
| `skills` | Not applied; teammates load skills from project/user settings | Same |
| `mcpServers` | Ignored; teammates load MCP from project/user settings | Applied |

Restored teammates re-apply a project `.claude/agents/` definition only if you have **trusted the folder containing the file**. Trusting a parent folder does not count.

---

## 9. Context, permissions, and cost

### Context
- Each teammate loads the same project context as a normal session: CLAUDE.md, MCP servers, skills. Honors `--setting-sources` if the lead uses it.
- Teammates do **not** inherit the lead's conversation history. The spawn prompt is their only task brief, so put task-specific detail in it.
- Teammates communicate through: automatic message delivery, idle notifications (which include the teammate's final answer or API-error text), and the shared task list.

### Permissions
- Teammates start in the **lead's** permission mode. You cannot set a per-teammate mode at spawn.
- `bypassPermissions` (from `--dangerously-skip-permissions`) propagates to teammates. Be deliberate about this.
- Lead in `dontAsk` mode: the teammate starts in Manual.
- Lead in `acceptEdits`, `auto`, or `bypassPermissions`: an in-process teammate not in plan mode stays in the lead's mode. Switching the teammate to Manual does not change that. To make it ask before editing, switch the lead to Manual too.
- In-process teammates obey the lead's live allow/deny rules, including `--disallowedTools`, `--tools`, and `--allowedTools`.
- Split-pane teammates: `--allowedTools` is **not** passed. Pre-approve with `--settings`:

```bash
claude --settings '{"permissions":{"allow":["Bash(npm *)"]}}'
```

- In auto mode, the classifier treats approval claims relayed between agents as untrusted, not as your confirmation. It also reviews `SendMessage` (including shutdown requests) before delivery.

### Token cost
- Usage scales with the number of active teammates. Each is a full, independent context.
- In-process teammate prompt cache lasts **5 minutes by default**, even on a subscription. Set `subagentPromptCacheTtl` to `1h` to extend it. 1-hour cache writes bill at a higher rate.
- Rule of thumb: worth it for research, review, and new feature work. Wasteful for routine tasks.

---

## 10. Team sizing and task sizing

**Team size**
- No hard limit. Costs scale linearly. Coordination overhead grows with size. Returns diminish.
- **Start with 3 to 5 teammates.** With 15 independent tasks, 3 is a good start.
- Three focused teammates often beat five scattered ones.

**Task size**
- Too small: coordination cost exceeds the benefit.
- Too large: teammates work too long without check-ins and may waste effort.
- Right size: a self-contained unit with a clear deliverable (one function, one test file, one review).
- Target **5 to 6 tasks per teammate**. This keeps everyone busy and lets the lead reassign work when someone is stuck.

---

## 11. Best practices

1. **Give full context in the spawn prompt.** Teammates do not see the lead's history. Include the goal, the files, constraints, and the expected output format.
2. **Assign file ownership.** Two teammates editing the same file overwrite each other. Give each teammate a distinct set of files.
3. **Start with read-only work.** Reviews, research, and bug investigation have clear boundaries and do not write code. Move to implementation once the team is working well.
4. **Require a deliverable format.** For example: "report findings with severity ratings," "update `docs/findings.md` with the consensus."
5. **Monitor and steer.** Check progress, redirect dead ends, and synthesize as results arrive. Do not leave a team unattended for long.
6. **Hold the lead to its job.** If the lead starts implementing itself, say: "Wait for your teammates to complete their tasks before proceeding."
7. **Use adversarial framing for debugging.** Ask teammates to disprove each other's theories. A surviving hypothesis is much more likely to be the real cause.
8. **Pre-approve common operations** before spawning, to cut permission prompts.

### Example prompts

**Parallel code review**
```text
Spawn three teammates to review PR #142:
- One focused on security implications
- One checking performance impact
- One validating test coverage
Have them each review and report findings. Then synthesize across all three.
```

**Competing hypotheses**
```text
Users report the app exits after one message instead of staying connected.
Spawn 5 agent teammates to investigate different hypotheses. Have them talk to
each other to try to disprove each other's theories, like a scientific debate.
Update the findings doc with whatever consensus emerges.
```

**Security reviewer with context**
```text
Spawn a security reviewer teammate with the prompt: "Review the authentication
module at src/auth/ for security vulnerabilities. Focus on token handling,
session management, and input validation. The app uses JWT tokens stored in
httpOnly cookies. Report any issues with severity ratings."
```

**Planned refactor**
```text
(lead started with: claude --permission-mode plan)
Spawn an architect teammate to refactor the authentication module. Have it
plan first; I will review the plan before it implements.
```

---

## 12. Troubleshooting

| Symptom | Cause / fix |
| :- | :- |
| Teammates not visible | In-process: use arrow keys in the agent panel below the prompt. A row that vanished after idling is hidden, not stopped; message the teammate by name to bring it back. |
| No teammates spawned | Task may not have seemed complex enough. Ask explicitly for an agent team. |
| Split panes do not open | Check `which tmux` (macOS/Linux/WSL). For iTerm2, verify `it2` is installed and the Python API is enabled (iTerm2 > Settings > General > Magic). |
| Claude spawns subagents instead of teammates | Expected while teams are enabled. Set `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` to `"0"` to revert. |
| Too many permission prompts | Pre-approve in permission settings before spawning. Prompts route to the lead. |
| Teammate stopped after an error | Select it and press Enter to read its output. Then send more instructions, or spawn a replacement. A message from the lead or another teammate wakes a teammate waiting to retry an API request. |
| Lead declared the team done early | Tell it to keep going. |
| Orphaned tmux panes (outside tmux) | Look for `claude-swarm-<lead-pid>` sockets in `${TMUX_TMPDIR:-/tmp}/tmux-$(id -u)/`. Only if the lead PID is gone (`ps -p <pid>`), run `tmux -L claude-swarm-<pid> kill-session -t claude-swarm`. |

---

## 13. Known limitations (experimental)

- **Resume:** exiting and resuming the lead leaves in-process teammates stopped. If the lead cannot reach one, have it spawn a new one.
- **Task status lag:** teammates sometimes fail to mark tasks complete, which blocks dependents. Verify the work, update the status, or ask the lead to nudge the teammate.
- **Slow shutdown:** teammates finish their current request or tool call first.
- **One team per session.** No named teams, and no sharing across sessions.
- **No nested teams.** Teammates cannot spawn teammates.
- **No background subagents from teammates.** A subagent definition with `background: true` errors. `run_in_background: true` fails or runs in the foreground.
- **Lead is fixed.** You cannot promote a teammate or transfer leadership.
- **No per-teammate permission mode at spawn.**
- **Split panes need tmux or iTerm2.** In-process mode works in any terminal.

---

## 14. Storage and files

| Path | Contents | Lifetime |
| :- | :- | :- |
| `~/.claude/teams/{team-name}/config.json` | Team members, agent IDs, runtime state (session IDs, tmux pane IDs) | Removed on normal lead exit |
| `~/.claude/teams/{team-name}/inboxes/{agent-name}.json` | Mailbox per agent | Team lifetime |
| `~/.claude/tasks/{team-name}/` | Task list | Kept after session; governed by `cleanupPeriodDays` |

- Team names are `session-` plus the first 8 characters of the session ID.
- Do not hand-edit `config.json`. It is runtime state. For reusable roles, use subagent definitions.
- There is **no project-level team config**. A `.claude/teams/teams.json` file is not recognized.
- Messages count as sent only when the mailbox write succeeds. A failed write returns an error to the sender.

---

## 15. Pre-flight checklist

Before spawning a team, confirm:

- [ ] A team is justified: the work needs discussion, challenge, or parallel file ownership. A single session or subagents would not do.
- [ ] `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` is set, and you are in an interactive session.
- [ ] Display mode chosen (in-process, or split panes with tmux/iTerm2).
- [ ] Team size is 3 to 5 unless there is a clear reason for more.
- [ ] Each teammate has a named role, a distinct file or question ownership, and a deliverable format.
- [ ] Spawn prompts are self-contained: goal, files, constraints, expected output.
- [ ] Models chosen explicitly if cost matters (e.g., "use Sonnet for each teammate").
- [ ] Lead permission mode is deliberate. Remember `bypassPermissions` propagates.
- [ ] Common operations pre-approved to reduce prompts.
- [ ] Plan-first set (`--permission-mode plan`) for risky refactors.
- [ ] Quality-gate hooks (`TaskCompleted`, `TeammateIdle`) configured if the team must meet a standard.
- [ ] Monitoring plan: who checks progress, and when you will synthesize.
- [ ] Shutdown plan: ask teammates to stop once the work is done.

---

## 16. Applying this to petcare-companion

Context from this repo's `CLAUDE.md`, which affects team design:

- **Project context loads automatically** into every teammate (`CLAUDE.md`, skills, MCP servers). Keep `CLAUDE.md` accurate, since every teammate reads it.
- **Current state is mostly static mockups** (Today, Medicines, Vet & Docs, Food & Diet tabs). Good team work is independent per-tab or per-area: each teammate owns one tab's files under `src/app/` and its shared components under `src/components/`.
- **Shared files are a conflict risk.** Assign `src/constants/theme.ts`, `src/app/_layout.tsx`, and the two tab-config files (`app-tabs.tsx` and `app-tabs.web.tsx`) to a single owner. Changes to these must stay in sync. A new tab must be added to **both** tab files.
- **Lint is broken** (`npm run lint`, ESLint 8/9 mismatch). Do not make a teammate's quality gate depend on lint until it is fixed.
- **No test runner exists.** Gate on `npm run typecheck` (`tsc --noEmit`, strict), which passes on the current tree. Do not claim a test command exists.
- **Planned dependencies are not installed.** Do not have teammates add TanStack Query, Zustand, Zod, Supabase, etc. in parallel. Add them one approved slice at a time, per `CLAUDE.md`.
- **Open decisions in `IMPLEMENTATION_PLAN.md`** should be resolved, and recorded in `SPEC.md`, before medicines, food, or document-extraction teammates start. Do not spawn teams on those areas before then.
- **Git:** Do not have teammates commit. Commits only when you ask.
- **Existing project agents:** `.claude/agents/DocsExplorer.md` is a reusable role. Spawn it as a teammate when a team needs library docs: "Spawn a teammate using the DocsExplorer agent type to look up Expo Router docs." Doc lookup is required for third-party libraries under `CLAUDE.md`.
- **Existing command:** `.claude/commands/code-review.md` can serve as a review step. Pair it with a team for parallel review of a PR.

### Starter team templates for this repo

**Tab build-out (after the decisions above are resolved)**
- Lead: integrates shared files; owns `src/constants/theme.ts`, `src/app/_layout.tsx`, `src/components/app-tabs.tsx`, and `src/components/app-tabs.web.tsx` (the tab-bar files are in `src/components/`, not `src/app/`).
- Teammate A: Today tab (`src/app/index.tsx`) and its components.
- Teammate B: Medicines tab (`src/app/medicines.tsx`) and its components.
- Teammate C: Vet & Docs tab (`src/app/vet.tsx`) and its components.
- Teammate D: Food & Diet tab (`src/app/food.tsx`) and its components. Add a fourth teammate only when the work needs it; the project starts with three.
- Gate: `TaskCompleted` hook runs `npm run typecheck`.

**Parallel PR review**
- Security, performance, and test-coverage reviewers, each read-only. Lead synthesizes. Pair with `/code-review`.

**Dependency-free debugging**
- Three to five teammates, each owning one hypothesis. Require them to try to disprove the others. Output goes to a findings doc.

---

## 17. Maintaining this guide

- Re-fetch the source page when Claude Code is upgraded, and update sections 3, 5, 9, 13, and any version-specific notes (`v2.1.x`).
- Record any real team run that went well or badly in the relevant section, with the date, team size, and outcome. This is the main way the guide gets better.
- Keep this file limited to what is true now. Delete anything that is no longer accurate, rather than marking it obsolete.
