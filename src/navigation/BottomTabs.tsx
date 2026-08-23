import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon, {
  MaterialDesignIcons,
} from '@react-native-vector-icons/material-design-icons';

import { useTheme } from '@/theme/ThemeProvider';

import { RootTabParamList } from './types';
import { HomeScreen } from '@/components/features/home';
import { ExploreScreen } from '@/components/features/explore/ExploreScreen';
import { LibraryScreen } from '@/components/features/library/LibraryScreen';
import { DownloadsScreen } from '@/components/features/downloads/DownloadsScreen';
import { SettingsScreen } from '@/components/features/settings/SettingsScreen';
import { ComponentProps } from 'react';

const Tab = createBottomTabNavigator<RootTabParamList>();

export function BottomTabs() {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarShowLabel: false,

        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopWidth: 0,
          height: 72,
        },

        tabBarActiveTintColor: theme.colors.primary,

        tabBarInactiveTintColor: theme.colors.textSecondary,

        tabBarIcon: ({ color, size }) => {
          type IconName = ComponentProps<typeof MaterialDesignIcons>['name'];

          const icons: Record<keyof RootTabParamList, IconName> = {
            Home: 'home',
            Explore: 'compass-outline',
            Library: 'bookshelf',
            Downloads: 'download',
            Settings: 'cog-outline',
          };

          return <Icon name={icons[route.name]} color={color} size={26} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen name="Explore" component={ExploreScreen} />

      <Tab.Screen name="Library" component={LibraryScreen} />

      <Tab.Screen name="Downloads" component={DownloadsScreen} />

      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
