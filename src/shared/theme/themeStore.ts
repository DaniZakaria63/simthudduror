import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { persistStorage } from '@/shared/lib/storage';

export const THEME_PREFERENCES = ['system', 'light', 'dark'] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];

type ThemeState = {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    set => ({
      preference: 'system',
      setPreference: preference => set({ preference }),
    }),
    {
      name: 'theme',
      storage: persistStorage,
      partialize: ({ preference }) => ({ preference }),
      merge: (persisted, current) => ({
        ...current,
        preference: parsePreference(persisted) ?? current.preference,
      }),
    },
  ),
);

function parsePreference(persisted: unknown) {
  const stored = (persisted as Partial<ThemeState> | undefined)?.preference;
  return THEME_PREFERENCES.find(preference => preference === stored);
}
