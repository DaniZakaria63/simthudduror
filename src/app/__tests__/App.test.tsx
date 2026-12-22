import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import App from '../App';

const openTab = (label: string) =>
  fireEvent.press(screen.getByRole('tab', { name: label }));

const goBack = () => {
  fireEvent.press(screen.getByTestId('reader-back'));
  act(() => jest.runOnlyPendingTimers());
};

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

describe('App', () => {
  it('opens on Beranda and continues the last reading', () => {
    render(<App />);
    expect(screen.getByRole('tab', { name: 'Beranda' })).toBeSelected();
    expect(screen.getByText('Mulai membaca')).toBeTruthy();

    fireEvent.press(screen.getByTestId('syair-row-allohu-alloh'));
    expect(screen.getByLabelText('Allohu Alloh, halaman 1')).toBeTruthy();
    goBack();

    expect(screen.getByText('Lanjutkan membaca')).toBeTruthy();
    fireEvent.press(screen.getByLabelText('Baca Allohu Alloh'));
    expect(screen.getByLabelText('Allohu Alloh, halaman 1')).toBeTruthy();
  });

  it('searches from Beranda', () => {
    render(<App />);
    fireEvent.press(screen.getByText('Cari'));
    expect(screen.getByRole('tab', { name: 'Jelajah' })).toBeSelected();

    const field = screen.getByLabelText('Cari syair');
    fireEvent.changeText(field, 'zzz');
    expect(screen.getByText('Tidak ditemukan')).toBeTruthy();
    fireEvent.press(screen.getByText('Tampilkan semua'));
    fireEvent.changeText(field, 'habibal');
    fireEvent.press(screen.getByLabelText('Hapus pencarian'));
    expect(field.props.value).toBe('');
    fireEvent.changeText(field, 'habibal');
    fireEvent.press(screen.getAllByTestId('syair-row-habibal-qolbi').at(-1)!);
    expect(screen.getByLabelText('Habibal Qolbi, halaman 1')).toBeTruthy();
  });

  it('lists saved syair in Tersimpan', () => {
    render(<App />);
    openTab('Tersimpan');
    expect(screen.getByText('Belum ada yang disimpan')).toBeTruthy();
    fireEvent.press(screen.getByText('Jelajahi syair'));
    expect(screen.getByRole('tab', { name: 'Jelajah' })).toBeSelected();

    fireEvent.press(screen.getAllByTestId('syair-row-habibal-qolbi').at(-1)!);
    fireEvent.press(screen.getByLabelText('Simpan'));
    goBack();
    openTab('Tersimpan');
    expect(screen.queryByText('Belum ada yang disimpan')).toBeNull();
    fireEvent.press(screen.getAllByTestId('syair-row-habibal-qolbi').at(-1)!);
    expect(screen.getByLabelText('Hapus dari tersimpan')).toBeTruthy();
  });

  it('changes the theme straight away', () => {
    render(<App />);
    openTab('Pengaturan');
    const color = () =>
      StyleSheet.flatten(
        screen.getByRole('header', { name: 'Pengaturan' }).props.style,
      ).color;
    const before = color();
    fireEvent.press(screen.getByRole('radio', { name: 'Gelap' }));
    expect(screen.getByRole('radio', { name: 'Gelap' })).toBeChecked();
    expect(color()).not.toBe(before);
  });
});
