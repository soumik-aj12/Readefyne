import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { HomeScreen } from '@/components/features/home';
import { ExploreScreen } from '@/components/features/explore/ExploreScreen';
import { LibraryScreen } from '@/components/features/library/LibraryScreen';
import { DownloadsScreen } from '@/components/features/downloads/DownloadsScreen';
import { SettingsScreen } from '@/components/features/settings/SettingsScreen';

import { CustomTabBar } from './components/CustomTabBar';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

export function BottomTabs() {

  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen name="Explore" component={ExploreScreen} />

      <Tab.Screen name="Library" component={LibraryScreen} />

      <Tab.Screen name="Downloads" component={DownloadsScreen} />

      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
