import { HomeScreen } from '@/features/home';

import { RootRoute, TabRoute } from './routes';
import type { TabScreenProps } from './types';

export function HomeTab({ navigation }: TabScreenProps<typeof TabRoute.Home>) {
  return (
    <HomeScreen
      onOpenSyair={syairId =>
        navigation.navigate(RootRoute.Reader, { syairId })
      }
      onExplore={() => navigation.navigate(TabRoute.Explore)}
    />
  );
}
