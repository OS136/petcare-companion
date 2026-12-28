/// <reference types="jest" />
import { Colors } from '@/constants/theme';

describe('theme colors', () => {
  it('defines the same tokens in light and dark mode', () => {
    expect(Object.keys(Colors.dark).sort()).toEqual(Object.keys(Colors.light).sort());
  });

  it('uses the SPEC primary action color in light mode', () => {
    // SPEC.md section 5.1: Primary Action #2A7B76 (Deep Sage Teal)
    expect(Colors.light.primary).toBe('#2A7B76');
  });

  it('uses the SPEC canvas and card colors in light mode', () => {
    // SPEC.md section 5.1: Canvas #F8F9FA, Card #FFFFFF, Border #E9ECEF
    expect(Colors.light.background).toBe('#F8F9FA');
    expect(Colors.light.surface).toBe('#FFFFFF');
    expect(Colors.light.border).toBe('#E9ECEF');
  });
});
