import { StyleSheet, Text, View } from 'react-native';

import {
  spacing,
  typography,
  useStyles,
  type ColorTokens,
} from '@/shared/theme';

import { Button } from './Button';

export type EmptyStateProps = {
  title: string;
  message: string;
  action?: { label: string; onPress: () => void };
};

export function EmptyState({ title, message, action }: EmptyStateProps) {
  const styles = useStyles(createStyles);

  return (
    <View style={styles.container}>
      <Text accessibilityRole="header" style={styles.title}>
        {title}
      </Text>
      <Text style={styles.message}>{message}</Text>
      {action ? (
        <Button
          label={action.label}
          onPress={action.onPress}
          style={styles.action}
        />
      ) : null}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.sm,
      padding: spacing.xxxl,
    },
    title: {
      ...typography.subheading,
      color: colors.textPrimary,
      textAlign: 'center',
    },
    message: {
      ...typography.bodySmall,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    action: {
      marginTop: spacing.lg,
    },
  });
