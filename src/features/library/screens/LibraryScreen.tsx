import { SyairList } from '@/features/syair';
import { EmptyState } from '@/shared/components/EmptyState';
import { ScreenHeader } from '@/shared/components/ScreenHeader';

import { useSavedSyair } from '../hooks/useLibrary';

export type LibraryScreenProps = {
  onOpenSyair: (syairId: string) => void;
  onExplore: () => void;
};

export function LibraryScreen({ onOpenSyair, onExplore }: LibraryScreenProps) {
  const saved = useSavedSyair();

  return (
    <SyairList
      data={saved}
      onOpenSyair={onOpenSyair}
      header={
        <ScreenHeader
          title="Tersimpan"
          subtitle="Syair yang Anda simpan di perangkat ini"
        />
      }
      empty={
        <EmptyState
          title="Belum ada yang disimpan"
          message="Ketuk bintang saat membaca untuk menyimpan syair."
          action={{ label: 'Jelajahi syair', onPress: onExplore }}
        />
      }
    />
  );
}
