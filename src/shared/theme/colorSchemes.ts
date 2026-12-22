import { palette } from './palette';

export type ColorScheme = 'light' | 'dark';

export type ColorTokens = {
  bgPrimary: string;
  bgSurface: string;
  bgSunken: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  action: string;
  textOnAction: string;
};

export const COLOR_SCHEMES = {
  light: {
    bgPrimary: palette.paper50,
    bgSurface: palette.white,
    bgSunken: palette.paper200,
    textPrimary: palette.paper900,
    textSecondary: palette.paper700,
    textMuted: palette.paper600,
    border: palette.paper300,
    action: palette.charcoal,
    textOnAction: palette.white,
  },
  dark: {
    bgPrimary: palette.black,
    bgSurface: palette.night900,
    bgSunken: palette.night800,
    textPrimary: palette.linen,
    textSecondary: palette.paper400,
    textMuted: palette.paper500,
    border: palette.night700,
    action: palette.linen,
    textOnAction: palette.paper900,
  },
} as const satisfies Record<ColorScheme, ColorTokens>;

export type Tint = 'butter' | 'blush' | 'sky';

export type TintTokens = {
  background: string;
  text: string;
  action: string;
  textOnAction: string;
};

export const TINTS = {
  butter: {
    background: palette.butter,
    text: palette.paper900,
    action: palette.butterDeep,
    textOnAction: palette.white,
  },
  blush: {
    background: palette.blush,
    text: palette.paper900,
    action: palette.blushDeep,
    textOnAction: palette.white,
  },
  sky: {
    background: palette.sky,
    text: palette.paper900,
    action: palette.skyDeep,
    textOnAction: palette.white,
  },
} as const satisfies Record<Tint, TintTokens>;
