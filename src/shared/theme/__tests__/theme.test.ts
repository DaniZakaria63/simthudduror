import { act, renderHook } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { persistStorage } from '@/shared/lib/storage';

import { COLOR_SCHEMES, TINTS } from '../colorSchemes';
import { useThemeStore } from '../themeStore';
import { useColors, useScheme } from '../useTheme';

const systemScheme = jest.spyOn(ReactNative, 'useColorScheme');

beforeEach(() => {
  systemScheme.mockReturnValue('light');
  useThemeStore.setState(useThemeStore.getInitialState(), true);
});

function contrast(first: string, second: string) {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map(start => {
      const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
      return channel <= 0.03928
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [dark, light] = [luminance(first), luminance(second)].sort(
    (a, b) => a - b,
  );
  return (light + 0.05) / (dark + 0.05);
}

describe('theme', () => {
  it('follows the system until a theme is chosen', () => {
    systemScheme.mockReturnValue('dark');
    const { result } = renderHook(() => useScheme());
    expect(result.current).toBe('dark');
    act(() => useThemeStore.getState().setPreference('light'));
    expect(result.current).toBe('light');
  });

  it('serves the colors of the chosen theme', () => {
    useThemeStore.getState().setPreference('dark');
    const { result } = renderHook(() => useColors());
    expect(result.current).toBe(COLOR_SCHEMES.dark);
  });

  it.each([
    ['dark', 'dark'],
    ['neon', 'system'],
    [undefined, 'system'],
  ])('restores a stored preference of %s as %s', async (stored, expected) => {
    persistStorage?.setItem('theme', {
      state: { preference: stored },
      version: 0,
    });
    await useThemeStore.persist.rehydrate();
    expect(useThemeStore.getState().preference).toBe(expected);
  });

  it.each(Object.entries(COLOR_SCHEMES))(
    'keeps text readable in the %s theme',
    (_, colors) => {
      [colors.bgPrimary, colors.bgSurface].forEach(background =>
        [colors.textPrimary, colors.textSecondary, colors.textMuted].forEach(
          text =>
            expect(contrast(text, background)).toBeGreaterThanOrEqual(4.5),
        ),
      );
      expect(contrast(colors.textMuted, colors.bgSunken)).toBeGreaterThan(4.3);
      expect(
        contrast(colors.textOnAction, colors.action),
      ).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(Object.entries(TINTS))('keeps text readable on %s', (_, tint) => {
    expect(contrast(tint.text, tint.background)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(tint.textOnAction, tint.action)).toBeGreaterThanOrEqual(
      4.5,
    );
  });
});
