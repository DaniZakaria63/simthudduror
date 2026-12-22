import { fireEvent, render, screen } from '@testing-library/react-native';

import type { Syair } from '@/features/syair';

import { ReaderScreen } from '../ReaderScreen';

const mockBook: Syair = {
  id: 'book',
  title: 'Dua Halaman',
  tint: 'sky',
  pages: [
    { uri: 'one.png', width: 100, height: 200 },
    { uri: 'two.png', width: 100, height: 200 },
  ],
};

jest.mock('@/features/syair', () => {
  const actual = jest.requireActual('@/features/syair');
  return {
    ...actual,
    findSyair: (id: string) =>
      id === 'book' ? mockBook : actual.findSyair(id),
  };
});

const renderReader = (syairId: string) => {
  const onBack = jest.fn();
  const view = render(<ReaderScreen syairId={syairId} onBack={onBack} />);
  return { onBack, ...view };
};

describe('ReaderScreen', () => {
  it('shows a single page without page controls', () => {
    const { onBack } = renderReader('habibal-qolbi');
    expect(screen.getByText('Habibal Qolbi')).toBeTruthy();
    expect(screen.getByLabelText('Habibal Qolbi, halaman 1')).toBeTruthy();
    expect(screen.queryByLabelText('Halaman berikutnya')).toBeNull();
    fireEvent.press(screen.getByLabelText('Kembali'));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('turns pages and resumes where the reader stopped', () => {
    const { unmount } = renderReader('book');
    expect(screen.getByLabelText('Halaman sebelumnya')).toBeDisabled();
    fireEvent.press(screen.getByLabelText('Halaman berikutnya'));
    expect(screen.getByText('Halaman 2 dari 2')).toBeTruthy();
    expect(screen.getByLabelText('Halaman berikutnya')).toBeDisabled();
    unmount();

    renderReader('book');
    expect(screen.getByLabelText('Dua Halaman, halaman 2')).toBeTruthy();
  });

  it('saves and unsaves', () => {
    renderReader('habibal-qolbi');
    fireEvent.press(screen.getByLabelText('Simpan'));
    expect(screen.getByLabelText('Hapus dari tersimpan')).toBeSelected();
    fireEvent.press(screen.getByLabelText('Hapus dari tersimpan'));
    expect(screen.getByLabelText('Simpan')).toBeTruthy();
  });

  it('offers a way back from an unknown syair', () => {
    const { onBack } = renderReader('missing');
    expect(screen.getByText('Syair tidak ditemukan')).toBeTruthy();
    fireEvent.press(screen.getByText('Kembali'));
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});
