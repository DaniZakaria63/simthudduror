import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icon } from '@/shared/components/Icon';
import {
  radius,
  size,
  spacing,
  TINTS,
  typography,
  useColors,
  useStyles,
  type ColorTokens,
} from '@/shared/theme';

import { formatPageCount } from '../catalog';
import type { Syair } from '../types';

export type SyairRowProps = {
  syair: Syair;
  onPress: (syairId: string) => void;
};

export function SyairRow({ syair, onPress }: SyairRowProps) {
  const colors = useColors();
  const styles = useStyles(createStyles);
  const pageCount = formatPageCount(syair);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${syair.title}, ${pageCount}`}
      accessibilityHint="Membuka bacaan"
      onPress={() => onPress(syair.id)}
      testID={`syair-row-${syair.id}`}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View
        style={[
          styles.thumbnail,
          { backgroundColor: TINTS[syair.tint].background },
        ]}
      >
        <Image source={syair.pages[0]} style={styles.image} />
      </View>
      <View style={styles.text}>
        <Text style={styles.title}>{syair.title}</Text>
        <Text style={styles.meta}>{pageCount}</Text>
      </View>
      <Icon name="forward" color={colors.textMuted} size={16} />
    </Pressable>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.lg,
      paddingVertical: spacing.sm,
    },
    pressed: {
      opacity: 0.6,
    },
    thumbnail: {
      width: size.thumbnail,
      height: size.thumbnail,
      padding: spacing.xs,
      borderRadius: radius.sm,
    },
    image: {
      width: '100%',
      height: '100%',
      borderRadius: spacing.sm,
      resizeMode: 'cover',
    },
    text: {
      flex: 1,
      gap: spacing.xs,
    },
    title: {
      ...typography.title,
      color: colors.textPrimary,
    },
    meta: {
      ...typography.label,
      fontWeight: '400',
      color: colors.textSecondary,
    },
  });
