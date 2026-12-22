import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  getResumePage,
  useRecordReading,
  useSavedToggle,
} from '@/features/library';
import { findSyair, type Syair } from '@/features/syair';
import { EmptyState } from '@/shared/components/EmptyState';
import { IconButton } from '@/shared/components/IconButton';
import {
  spacing,
  typography,
  useStyles,
  type ColorTokens,
} from '@/shared/theme';

import { PageControls } from '../components/PageControls';
import { ZoomableImage } from '../components/ZoomableImage';

export type ReaderScreenProps = { syairId: string; onBack: () => void };

export function ReaderScreen({ syairId, onBack }: ReaderScreenProps) {
  const syair = findSyair(syairId);

  return syair ? (
    <Reader syair={syair} onBack={onBack} />
  ) : (
    <EmptyState
      title="Syair tidak ditemukan"
      message="Bacaan ini tidak tersedia lagi."
      action={{ label: 'Kembali', onPress: onBack }}
    />
  );
}

function Reader({ syair, onBack }: { syair: Syair; onBack: () => void }) {
  const styles = useStyles(createStyles);
  const { top, bottom } = useSafeAreaInsets();
  const [page, setPage] = useState(() => getResumePage(syair));
  const { isSaved, toggle } = useSavedToggle(syair.id);
  const recordReading = useRecordReading();
  const pageCount = syair.pages.length;

  useEffect(() => {
    recordReading({ syairId: syair.id, page });
  }, [page, recordReading, syair.id]);

  return (
    <View style={[styles.screen, { paddingTop: top, paddingBottom: bottom }]}>
      <View style={styles.topBar}>
        <IconButton
          icon="back"
          label="Kembali"
          onPress={onBack}
          testID="reader-back"
        />
        <Text accessibilityRole="header" numberOfLines={1} style={styles.title}>
          {syair.title}
        </Text>
        <IconButton
          icon={isSaved ? 'savedActive' : 'saved'}
          label={isSaved ? 'Hapus dari tersimpan' : 'Simpan'}
          selected={isSaved}
          onPress={toggle}
          testID="reader-save"
        />
      </View>
      <ZoomableImage
        key={page}
        source={syair.pages[page]}
        accessibilityLabel={`${syair.title}, halaman ${page + 1}`}
        testID="reader-page"
      />
      {pageCount > 1 ? (
        <PageControls page={page} pageCount={pageCount} onChange={setPage} />
      ) : null}
    </View>
  );
}

const createStyles = (colors: ColorTokens) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.bgPrimary,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      paddingHorizontal: spacing.sm,
    },
    title: {
      ...typography.title,
      flex: 1,
      color: colors.textPrimary,
      textAlign: 'center',
    },
  });
