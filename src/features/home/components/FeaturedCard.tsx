import { Image, StyleSheet, Text, View } from 'react-native';

import { formatPageCount, type Syair } from '@/features/syair';
import { Button } from '@/shared/components/Button';
import { radius, spacing, TINTS, typography } from '@/shared/theme';

export type FeaturedCardProps = {
  syair: Syair;
  label: string;
  onOpen: (syairId: string) => void;
};

export function FeaturedCard({ syair, label, onOpen }: FeaturedCardProps) {
  const { background, text } = TINTS[syair.tint];
  const textColor = { color: text };

  return (
    <View style={[styles.card, { backgroundColor: background }]}>
      <Text style={[typography.label, textColor]}>{label}</Text>
      <Image
        source={syair.pages[0]}
        accessibilityElementsHidden
        importantForAccessibility="no"
        style={styles.cover}
      />
      <Text style={[typography.cardTitle, textColor]}>{syair.title}</Text>
      <Text style={[typography.caption, textColor]}>
        {formatPageCount(syair)}
      </Text>
      <Button
        label="Baca"
        accessibilityLabel={`Baca ${syair.title}`}
        tint={syair.tint}
        onPress={() => onOpen(syair.id)}
        style={styles.action}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: spacing.xs,
    padding: spacing.xxl,
    borderRadius: radius.xl,
  },
  cover: {
    width: '100%',
    height: 180,
    marginVertical: spacing.md,
    borderRadius: radius.sm,
    resizeMode: 'cover',
  },
  action: {
    marginTop: spacing.md,
  },
});
