import React, { useEffect } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeProvider';


type IconName =
  React.ComponentProps<typeof MaterialIcon>['name'];

interface TabButtonProps {
  icon: IconName;
  focused: boolean;
  onPress: () => void;
}

const AnimatedView =
  Animated.createAnimatedComponent(View);

export function TabButton({
  icon,
  focused,
  onPress,
}: TabButtonProps) {
  const { theme } = useTheme();

  const scale = useSharedValue(focused ? 1 : 0.85);

  useEffect(() => {
    scale.value = withSpring(
      focused ? 1 : 0.85,
      {
        damping: 14,
        stiffness: 180,
      },
    );
  }, [focused, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: scale.value,
      },
    ],
  }));

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{
        selected: focused,
      }}
      style={styles.pressable}>
      <AnimatedView
        style={[
          styles.iconContainer,
          animatedStyle,
          {
            backgroundColor: focused
              ? theme.colors.primary
              : 'transparent',
          },
        ]}>
        <MaterialIcon
          name={icon}
          size={24}
          color={
            focused
              ? theme.colors.white
              : theme.colors.textSecondary
          }
        />
      </AnimatedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    width: 56,
    height: 56,

    justifyContent: 'center',
    alignItems: 'center',
  },

  iconContainer: {
    width: 48,
    height: 48,

    borderRadius: 24,

    justifyContent: 'center',
    alignItems: 'center',
  },
});