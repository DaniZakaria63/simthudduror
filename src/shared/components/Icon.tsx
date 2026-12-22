import {
  Image,
  StyleSheet,
  type ImageStyle,
  type StyleProp,
} from 'react-native';

import { size as sizes } from '@/shared/theme';

const ICONS = {
  back: require('../../../assets/icons/alt-arrow-left.png'),
  check: require('../../../assets/icons/check.png'),
  clear: require('../../../assets/icons/close-circle-bold.png'),
  dark: require('../../../assets/icons/moon.png'),
  forward: require('../../../assets/icons/alt-arrow-right.png'),
  home: require('../../../assets/icons/home-outline.png'),
  homeActive: require('../../../assets/icons/home.png'),
  light: require('../../../assets/icons/sun-2.png'),
  saved: require('../../../assets/icons/star.png'),
  savedActive: require('../../../assets/icons/star-bold.png'),
  search: require('../../../assets/icons/magnifer.png'),
  settings: require('../../../assets/icons/widget.png'),
  settingsActive: require('../../../assets/icons/widget-bold.png'),
  system: require('../../../assets/icons/monitor-smartphone.png'),
} as const;

export type IconName = keyof typeof ICONS;

export type IconProps = {
  name: IconName;
  color: string;
  size?: number;
  style?: StyleProp<ImageStyle>;
};

export function Icon({ name, color, size = sizes.icon, style }: IconProps) {
  return (
    <Image
      source={ICONS[name]}
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={[
        styles.icon,
        { width: size, height: size, tintColor: color },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  icon: {
    resizeMode: 'contain',
  },
});
