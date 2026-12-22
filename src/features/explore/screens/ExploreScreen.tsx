import { useMemo, useState } from 'react';

import { searchSyair, SyairList } from '@/features/syair';
import { EmptyState } from '@/shared/components/EmptyState';
import { ScreenHeader } from '@/shared/components/ScreenHeader';
import { SearchField } from '@/shared/components/SearchField';

export type ExploreScreenProps = { onOpenSyair: (syairId: string) => void };

export function ExploreScreen({ onOpenSyair }: ExploreScreenProps) {
  const [query, setQuery] = useState('');
  const results = useMemo(() => searchSyair(query), [query]);

  return (
    <SyairList
      data={results}
      onOpenSyair={onOpenSyair}
      header={
        <>
          <ScreenHeader title="Jelajah" subtitle="Cari syair dari judulnya" />
          <SearchField
            value={query}
            onChangeText={setQuery}
            placeholder="Cari syair"
          />
        </>
      }
      empty={
        <EmptyState
          title="Tidak ditemukan"
          message={`Tidak ada syair dengan judul “${query.trim()}”.`}
          action={{ label: 'Tampilkan semua', onPress: () => setQuery('') }}
        />
      }
    />
  );
}
