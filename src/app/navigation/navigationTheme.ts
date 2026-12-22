import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import type { ColorScheme, ColorTokens } from '@/shared/theme';

const BASE_THEMES = {
  light: DefaultTheme,
  dark: DarkTheme,
} as const satisfies Record<ColorScheme, Theme>;

export function createNavigationTheme(
  scheme: ColorScheme,
  colors: ColorTokens,
): Theme {
  return {
    ...BASE_THEMES[scheme],
    colors: {
      primary: colors.action,
      background: colors.bgPrimary,
      card: colors.bgSurface,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.action,
    },
  };
}
