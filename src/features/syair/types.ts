import type { ImageSourcePropType } from 'react-native';

import type { Tint } from '@/shared/theme';

export type Syair = {
  id: string;
  title: string;
  tint: Tint;
  pages: readonly [ImageSourcePropType, ...ImageSourcePropType[]];
};
