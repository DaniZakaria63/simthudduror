import { createMMKV } from 'react-native-mmkv';
import { createJSONStorage, type StateStorage } from 'zustand/middleware';

const storage = createMMKV({ id: 'simtudduror' });

const stateStorage: StateStorage = {
  getItem: name => storage.getString(name) ?? null,
  setItem: (name, value) => storage.set(name, value),
  removeItem: name => {
    storage.remove(name);
  },
};

export const persistStorage = createJSONStorage<unknown>(() => stateStorage);
