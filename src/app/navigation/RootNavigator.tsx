import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useMemo } from 'react';

import { useColors, useScheme } from '@/shared/theme';

import { MainTabs } from './MainTabs';
import { createNavigationTheme } from './navigationTheme';
import { ReaderRoute } from './readerRoutes';
import { RootRoute } from './routes';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const scheme = useScheme();
  const colors = useColors();
  const theme = useMemo(
    () => createNavigationTheme(scheme, colors),
    [colors, scheme],
  );

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name={RootRoute.Tabs} component={MainTabs} />
        <Stack.Screen name={RootRoute.Reader} component={ReaderRoute} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
