import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon, type IconName } from '@/shared/components/Icon';
import {
  spacing,
  typography,
  useColors,
  useStyles,
  type ColorTokens,
} from '@/shared/theme';

import { TabRoute } from './routes';

const TABS = {
  [TabRoute.Home]: { label: 'Beranda', icon: 'home', activeIcon: 'homeActive' },
  [TabRoute.Explore]: {
    label: 'Jelajah',
    icon: 'search',
    activeIcon: 'search',
  },
  [TabRoute.Library]: {
    label: 'Tersimpan',
    icon: 'saved',
    activeIcon: 'savedActive',
  },
  [TabRoute.Settings]: {
    label: 'Pengaturan',
    icon: 'settings',
    activeIcon: 'settingsActive',
  },
} as const satisfies Record<
  TabRoute,
  { label: string; icon: IconName; activeIcon: IconName }
>;

export function TabBar({ state, navigation, insets }: BottomTabBarProps) {
  const colors = useColors();
  const styles = useStyles(createStyles);

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.bar, { paddingBottom: insets.bottom }]}
    >
      {state.routes.map((route, index) => {
        const tab = TABS[route.name as TabRoute];
        const isActive = state.index === index;
        const color = isActive ? colors.textPrimary : colors.textMuted;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isActive && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: isActive }}
            onPress={onPress}
            testID={`tab-${route.name}`}
            style={styles.tab}
          >
            <Icon name={isActive ? tab.activeIcon : tab.icon} color={color} />
            <Text style={[typography.tab, { color }]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    bar: {
      flexDirection: 'row',
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: colors.border,
      backgroundColor: colors.bgSurface,
    },
    tab: {
      flex: 1,
      minHeight: 56,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
    },
  });
