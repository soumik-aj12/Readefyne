import { View, StyleSheet } from 'react-native';

import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import MaterialIcon, {
  MaterialDesignIcons,
} from '@react-native-vector-icons/material-design-icons';

import { TabButton } from './TabButton';
import { useTheme } from '@/theme/ThemeProvider';
import type { RootTabParamList } from '../types';
import { ComponentProps } from 'react';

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

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.colors.surface,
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
    marginBottom: 20,

    paddingVertical: 10,

    borderRadius: 24,

    elevation: 10,
  },
});
