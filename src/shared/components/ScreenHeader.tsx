import { StyleSheet, Text, View } from 'react-native';

import {
  spacing,
  typography,
  useStyles,
  type ColorTokens,
} from '@/shared/theme';

export type ScreenHeaderProps = { title: string; subtitle?: string };

export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  const styles = useStyles(createStyles);

  return (
    <View style={styles.header}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    header: {
      gap: spacing.xs,
      paddingVertical: spacing.xl,
    },
    title: {
      ...typography.heading,
      color: colors.textPrimary,
    },
    subtitle: {
      ...typography.bodySmall,
      color: colors.textSecondary,
    },
  });
