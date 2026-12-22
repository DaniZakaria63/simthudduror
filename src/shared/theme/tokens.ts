import { Platform, type TextStyle } from 'react-native';

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 12,
  lg: 24,
  xl: 28,
  pill: 999,
} as const;

export const size = {
  touch: 44,
  icon: 24,
  thumbnail: 64,
} as const;

const serif = Platform.select({ ios: 'Georgia', default: 'serif' });

export const typography = {
  heading: { fontFamily: serif, fontSize: 28, lineHeight: 34 },
  subheading: { fontFamily: serif, fontSize: 20, lineHeight: 26 },
  cardTitle: { fontSize: 20, lineHeight: 26, fontWeight: '600' },
  title: { fontSize: 17, lineHeight: 22, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 24 },
  bodySmall: { fontSize: 14, lineHeight: 21 },
  label: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
  caption: { fontSize: 12, lineHeight: 16 },
  button: { fontSize: 16, lineHeight: 20, fontWeight: '600' },
  tab: { fontSize: 11, lineHeight: 14, fontWeight: '500' },
} as const satisfies Record<string, TextStyle>;
