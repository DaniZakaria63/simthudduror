import { StyleSheet, Text, View } from 'react-native';

import { IconButton } from '@/shared/components/IconButton';
import {
  spacing,
  typography,
  useStyles,
  type ColorTokens,
} from '@/shared/theme';

export type PageControlsProps = {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
};

export function PageControls({ page, pageCount, onChange }: PageControlsProps) {
  const styles = useStyles(createStyles);

  return (
    <View style={styles.controls}>
      <IconButton
        icon="back"
        label="Halaman sebelumnya"
        disabled={page === 0}
        onPress={() => onChange(page - 1)}
      />
      <Text accessibilityLiveRegion="polite" style={styles.label}>
        Halaman {page + 1} dari {pageCount}
      </Text>
      <IconButton
        icon="forward"
        label="Halaman berikutnya"
        disabled={page === pageCount - 1}
        onPress={() => onChange(page + 1)}
      />
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    controls: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.lg,
    },
    label: {
      ...typography.label,
      color: colors.textSecondary,
    },
  });
