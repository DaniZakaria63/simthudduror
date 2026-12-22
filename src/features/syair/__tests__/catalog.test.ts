import { findSyair, formatPageCount, searchSyair, SYAIR } from '../catalog';

describe('catalog', () => {
  it('has a unique id and at least one page for every syair', () => {
    expect(new Set(SYAIR.map(({ id }) => id)).size).toBe(SYAIR.length);
    SYAIR.forEach(({ pages }) => expect(pages.length).toBeGreaterThan(0));
  });

  it('finds a syair by id', () => {
    expect(findSyair('allohu-alloh')?.title).toBe('Allohu Alloh');
    expect(findSyair('missing')).toBeUndefined();
  });

  it('counts pages', () => {
    expect(formatPageCount(SYAIR[0])).toBe('1 halaman');
  });

  it.each([
    ['HABIBAL', ['habibal-qolbi']],
    ['  habibal   qolbi ', ['habibal-qolbi']],
    ['al', ['habibal-qolbi', 'allohu-alloh']],
    ['', ['habibal-qolbi', 'allohu-alloh']],
    ['zzz', []],
  ])('searches titles for "%s"', (query, ids) => {
    expect(searchSyair(query).map(({ id }) => id)).toEqual(ids);
  });
});
