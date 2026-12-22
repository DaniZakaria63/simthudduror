import { useCallback, type ReactElement } from 'react';
import { FlatList, StyleSheet, type ListRenderItemInfo } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing } from '@/shared/theme';

import type { Syair } from '../types';
import { SyairRow } from './SyairRow';

export type SyairListProps = {
  data: readonly Syair[];
  onOpenSyair: (syairId: string) => void;
  header: ReactElement;
  empty?: ReactElement;
};

const keyExtractor = ({ id }: Syair) => id;

export function SyairList({
  data,
  onOpenSyair,
  header,
  empty,
}: SyairListProps) {
  const { top } = useSafeAreaInsets();
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Syair>) => (
      <SyairRow syair={item} onPress={onOpenSyair} />
    ),
    [onOpenSyair],
  );

  return (
    <FlatList
      data={data}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListHeaderComponent={header}
      ListEmptyComponent={empty}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, { paddingTop: top }]}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
});
