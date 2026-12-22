import { useMemo } from 'react';
import { useColorScheme } from 'react-native';

import {
  COLOR_SCHEMES,
  type ColorScheme,
  type ColorTokens,
} from './colorSchemes';
import { useThemeStore } from './themeStore';

export function useScheme(): ColorScheme {
  const preference = useThemeStore(state => state.preference);
  const systemScheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  return preference === 'system' ? systemScheme : preference;
}

export function useColors(): ColorTokens {
  return COLOR_SCHEMES[useScheme()];
}

export function useStyles<Styles>(
  createStyles: (colors: ColorTokens) => Styles,
) {
  const colors = useColors();
  return useMemo(() => createStyles(colors), [createStyles, colors]);
}
