---
description: Perform an in-depth code review
argument-hint: [BUGS | SECURITY | PERFORMANCE | combination such as BUGS,SECURITY]
allowed-tools: Read, Glob, Grep, Bash(git status:*), Bash(git log:*), Bash(git ls-files:*)
---

MODE: $ARGUMENTS

Mode selection (case-insensitive, spaces ignored):
- MODE == BUGS: Focus ONLY on logical and other bugs.
- MODE == SECURITY: Focus ONLY on security issues.
- MODE == PERFORMANCE: Focus ONLY on performance issues.

MODE can also be a comma-separated combination, such as "BUGS,SECURITY". In that case, perform a combined review that covers exactly those focus areas.

If MODE is set to anything else or is empty, perform a thorough, general code review covering bugs, security, performance, and maintainability.

Scope:
- Review the entire codebase. Skip dependencies and generated or binary output: node_modules, .expo, native ios/android build folders, lock files, and images or other assets.
- Read CLAUDE.md first and follow the architecture and conventions it describes.
- Respect the known-state notes in CLAUDE.md, such as static mockup screens and dependencies that are planned but not installed. Do not report those as bugs. Do report code that contradicts them.
- This is a read-only review. Do not edit, format, run, or commit anything.

Process:
1. Map the project structure first (Glob, then the key entry points) so you understand the architecture before judging individual files.
2. Don't rush. Explore the codebase file by file, and use Grep to check how code is used across files.
3. Verify each finding by reading the surrounding code before you report it. Do not report speculative issues.

Report format:
For each finding, give:
- Severity: Critical, High, Medium, or Low
- Location: path/to/file.ts:line
- Problem: what is wrong and why it matters
- Suggested fix

Group findings by severity, most severe first. End with a summary that gives the count per severity and the top three priorities. If a mode found no issues, say so explicitly.
