import { ReaderScreen } from '@/features/reader';

import type { RootRoute } from './routes';
import type { RootScreenProps } from './types';

export function ReaderRoute({
  navigation,
  route,
}: RootScreenProps<typeof RootRoute.Reader>) {
  return (
    <ReaderScreen
      syairId={route.params.syairId}
      onBack={() => navigation.goBack()}
    />
  );
}
