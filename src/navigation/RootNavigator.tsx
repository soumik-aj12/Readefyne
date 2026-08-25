import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BottomTabs } from './BottomTabs';
import { MangaDetailsScreen } from '@/components/features/manga/details/MangaDetailsScreen';

import type { RootStackParamList } from './types';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name="MainTabs"
        component={BottomTabs}
      />

      <Stack.Screen
        name="MangaDetails"
        component={MangaDetailsScreen}
      />
    </Stack.Navigator>
  );
}