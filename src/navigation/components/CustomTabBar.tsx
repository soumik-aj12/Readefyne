import { View, StyleSheet } from 'react-native';

import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { MaterialDesignIcons } from '@react-native-vector-icons/material-design-icons';

import { TabButton } from './TabButton';
import { useTheme } from '@/theme/ThemeProvider';
import type { RootTabParamList } from '../types';
import { ComponentProps } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type IconName = ComponentProps<typeof MaterialDesignIcons>['name'];

const icons: Record<keyof RootTabParamList, IconName> = {
  Home: 'home',
  Explore: 'compass-outline',
  Library: 'bookshelf',
  Downloads: 'download',
  Settings: 'cog-outline',
};

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.colors.surface,
          paddingBottom: Math.max(insets.bottom, 8),
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const routeName = route.name as keyof RootTabParamList;
        const focused = state.index === index;

        return (
          <TabButton
            key={route.key}
            icon={icons[routeName]}
            focused={focused}
            onPress={() => navigation.navigate(routeName)}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',

    justifyContent: 'space-around',
    alignItems: 'center',

    marginHorizontal: 16,
    marginBottom: 12,

    paddingTop: 8,

    borderRadius: 28,

    elevation: 12,

    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: {
      width: 0,
      height: 8,
    },
  },
});