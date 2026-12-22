import { ExploreScreen } from '@/features/explore';

import { RootRoute, type TabRoute } from './routes';
import type { TabScreenProps } from './types';

export function ExploreTab({
  navigation,
}: TabScreenProps<typeof TabRoute.Explore>) {
  return (
    <ExploreScreen
      onOpenSyair={syairId =>
        navigation.navigate(RootRoute.Reader, { syairId })
      }
    />
  );
}
