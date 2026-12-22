import { LibraryScreen } from '@/features/library';

import { RootRoute, TabRoute } from './routes';
import type { TabScreenProps } from './types';

export function LibraryTab({
  navigation,
}: TabScreenProps<typeof TabRoute.Library>) {
  return (
    <LibraryScreen
      onOpenSyair={syairId =>
        navigation.navigate(RootRoute.Reader, { syairId })
      }
      onExplore={() => navigation.navigate(TabRoute.Explore)}
    />
  );
}
