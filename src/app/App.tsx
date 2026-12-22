import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useScheme, type ColorScheme } from '@/shared/theme';

import { RootNavigator } from './navigation/RootNavigator';

const BAR_STYLES = {
  light: 'dark-content',
  dark: 'light-content',
} as const satisfies Record<ColorScheme, string>;

export default function App() {
  const scheme = useScheme();

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={BAR_STYLES[scheme]} />
      <RootNavigator />
    </SafeAreaProvider>
  );
}
