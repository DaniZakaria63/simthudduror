import type { Syair } from './types';

export const SYAIR: readonly Syair[] = [
  {
    id: 'habibal-qolbi',
    title: 'Habibal Qolbi',
    tint: 'butter',
    pages: [require('../../../assets/syair/habibal-qolbi.jpg')],
  },
  {
    id: 'allohu-alloh',
    title: 'Allohu Alloh',
    tint: 'sky',
    pages: [require('../../../assets/syair/allohu-alloh.jpeg')],
  },
];

export const findSyair = (id: string) => SYAIR.find(syair => syair.id === id);

export const formatPageCount = ({ pages }: Syair) => `${pages.length} halaman`;

export function searchSyair(query: string) {
  const needle = normalize(query);
  return SYAIR.filter(({ title }) => normalize(title).includes(needle));
}

function normalize(text: string) {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
}
