import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useLastReadSyair } from '@/features/library';
import { SYAIR, SyairList } from '@/features/syair';
import { ScreenHeader } from '@/shared/components/ScreenHeader';
import {
  size,
  spacing,
  typography,
  useStyles,
  type ColorTokens,
} from '@/shared/theme';

import { FeaturedCard } from '../components/FeaturedCard';

export type HomeScreenProps = {
  onOpenSyair: (syairId: string) => void;
  onExplore: () => void;
};

export function HomeScreen({ onOpenSyair, onExplore }: HomeScreenProps) {
  const styles = useStyles(createStyles);
  const lastRead = useLastReadSyair();

  return (
    <SyairList
      data={SYAIR}
      onOpenSyair={onOpenSyair}
      header={
        <>
          <ScreenHeader
            title="Simtudduror"
            subtitle="Kumpulan syair dan maulid"
          />
          <FeaturedCard
            syair={lastRead ?? SYAIR[0]}
            label={lastRead ? 'Lanjutkan membaca' : 'Mulai membaca'}
            onOpen={onOpenSyair}
          />
          <View style={styles.section}>
            <Text accessibilityRole="header" style={styles.sectionTitle}>
              Semua syair
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={onExplore}
              style={styles.link}
            >
              <Text style={styles.linkText}>Cari</Text>
            </Pressable>
          </View>
        </>
      }
    />
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    section: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: spacing.xl,
    },
    sectionTitle: {
      ...typography.label,
      color: colors.textPrimary,
    },
    link: {
      minWidth: size.touch,
      minHeight: size.touch,
      alignItems: 'flex-end',
      justifyContent: 'center',
    },
    linkText: {
      ...typography.label,
      color: colors.textSecondary,
    },
  });
