import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';

import { SettingsScreen } from '@/features/settings';

import { ExploreTab } from './exploreRoutes';
import { HomeTab } from './homeRoutes';
import { LibraryTab } from './libraryRoutes';
import { TabRoute } from './routes';
import { TabBar } from './TabBar';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const renderTabBar = (props: BottomTabBarProps) => <TabBar {...props} />;

export function MainTabs() {
  return (
    <Tab.Navigator
      backBehavior="history"
      screenOptions={{ headerShown: false }}
      tabBar={renderTabBar}
    >
      <Tab.Screen name={TabRoute.Home} component={HomeTab} />
      <Tab.Screen name={TabRoute.Explore} component={ExploreTab} />
      <Tab.Screen name={TabRoute.Library} component={LibraryTab} />
      <Tab.Screen name={TabRoute.Settings} component={SettingsScreen} />
    </Tab.Navigator>
  );
}
