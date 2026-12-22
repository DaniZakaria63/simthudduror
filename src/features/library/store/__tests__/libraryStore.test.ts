import { persistStorage } from '@/shared/lib/storage';

import { useLibraryStore } from '../libraryStore';

const store = useLibraryStore;

beforeEach(() => store.setState(store.getInitialState(), true));

const rehydrateFrom = async (state: unknown) => {
  persistStorage?.setItem('library', { state, version: 0 });
  await store.persist.rehydrate();
  return store.getState();
};

describe('libraryStore', () => {
  it('saves newest first and removes on the second toggle', () => {
    store.getState().toggleSaved('a');
    store.getState().toggleSaved('b');
    expect(store.getState().savedIds).toEqual(['b', 'a']);
    store.getState().toggleSaved('a');
    expect(store.getState().savedIds).toEqual(['b']);
  });

  it('restores what was stored', async () => {
    const saved = { savedIds: ['a'], lastRead: { syairId: 'a', page: 2 } };
    expect(await rehydrateFrom(saved)).toMatchObject(saved);
  });

  it.each([
    null,
    { savedIds: 'a', lastRead: 'a' },
    { savedIds: [1, null], lastRead: { syairId: 'a', page: -1 } },
    { lastRead: { syairId: 3, page: 0 } },
  ])('ignores malformed data: %j', async stored => {
    expect(await rehydrateFrom(stored)).toMatchObject({
      savedIds: [],
      lastRead: null,
    });
  });
});
