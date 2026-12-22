import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { persistStorage } from '@/shared/lib/storage';

export type LastRead = { syairId: string; page: number };

type LibraryData = {
  savedIds: string[];
  lastRead: LastRead | null;
};

type LibraryState = LibraryData & {
  toggleSaved: (syairId: string) => void;
  recordReading: (lastRead: LastRead) => void;
};

export const useLibraryStore = create<LibraryState>()(
  persist(
    set => ({
      savedIds: [],
      lastRead: null,

      toggleSaved(syairId) {
        set(({ savedIds }) => ({
          savedIds: savedIds.includes(syairId)
            ? savedIds.filter(id => id !== syairId)
            : [syairId, ...savedIds],
        }));
      },

      recordReading(lastRead) {
        set({ lastRead });
      },
    }),
    {
      name: 'library',
      storage: persistStorage,
      partialize: ({ savedIds, lastRead }) => ({ savedIds, lastRead }),
      merge: (persisted, current) => ({ ...current, ...parse(persisted) }),
    },
  ),
);

function parse(persisted: unknown): LibraryData {
  const { savedIds, lastRead } = (persisted ?? {}) as Partial<
    Record<keyof LibraryData, unknown>
  >;
  return {
    savedIds: Array.isArray(savedIds)
      ? savedIds.filter((id): id is string => typeof id === 'string')
      : [],
    lastRead: isLastRead(lastRead) ? lastRead : null,
  };
}

function isLastRead(value: unknown): value is LastRead {
  const { syairId, page } = (value ?? {}) as Partial<LastRead>;
  return (
    typeof syairId === 'string' && Number.isInteger(page) && Number(page) >= 0
  );
}
