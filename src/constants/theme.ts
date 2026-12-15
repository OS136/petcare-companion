/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#17202A',
    background: '#F8F9FA',
    surface: '#FFFFFF',
    border: '#E9ECEF',
    primary: '#2A7B76',
    primarySoft: '#E6F2F1',
    healthy: '#2E7D32',
    warning: '#D97706',
    danger: '#C62828',
    backgroundElement: '#F1F4F5',
    backgroundSelected: '#E6F2F1',
    textSecondary: '#667085',
  },
  dark: {
    text: '#F7FAF9',
    background: '#101716',
    surface: '#192220',
    border: '#30403D',
    primary: '#63AFA8',
    primarySoft: '#203936',
    healthy: '#71B878',
    warning: '#E3A34A',
    danger: '#E36B6B',
    backgroundElement: '#24312F',
    backgroundSelected: '#203936',
    textSecondary: '#B7C4C1',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
