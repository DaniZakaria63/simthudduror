import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootRoute, type TabRoute } from './routes';

export type TabParamList = Record<TabRoute, undefined>;

export type RootStackParamList = {
  [RootRoute.Tabs]: NavigatorScreenParams<TabParamList>;
  [RootRoute.Reader]: { syairId: string };
};

export type RootScreenProps<Route extends RootRoute> = NativeStackScreenProps<
  RootStackParamList,
  Route
>;

export type TabScreenProps<Route extends TabRoute> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, Route>,
  NativeStackScreenProps<RootStackParamList>
>;
