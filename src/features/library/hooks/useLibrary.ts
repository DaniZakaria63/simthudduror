import { useMemo } from 'react';

import { findSyair, type Syair } from '@/features/syair';

import { useLibraryStore } from '../store/libraryStore';

export function useSavedSyair(): Syair[] {
  const savedIds = useLibraryStore(state => state.savedIds);
  return useMemo(() => savedIds.flatMap(id => findSyair(id) ?? []), [savedIds]);
}

export function useSavedToggle(syairId: string) {
  const isSaved = useLibraryStore(state => state.savedIds.includes(syairId));
  const toggleSaved = useLibraryStore(state => state.toggleSaved);
  return { isSaved, toggle: () => toggleSaved(syairId) };
}

export function useLastReadSyair(): Syair | undefined {
  const syairId = useLibraryStore(state => state.lastRead?.syairId);
  return syairId === undefined ? undefined : findSyair(syairId);
}

export function getResumePage({ id, pages }: Syair) {
  const { lastRead } = useLibraryStore.getState();
  return lastRead?.syairId === id
    ? Math.min(lastRead.page, pages.length - 1)
    : 0;
}

export const useRecordReading = () =>
  useLibraryStore(state => state.recordReading);
