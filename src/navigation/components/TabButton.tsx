import { Pressable, StyleSheet } from 'react-native';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';
import Animated, {
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '@/theme/ThemeProvider';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props {
  icon: React.ComponentProps<typeof MaterialIcon>['name'];
  focused: boolean;
  onPress: () => void;
}

const styles = StyleSheet.create({
  container: {
    width: 52,
    height: 52,
    borderRadius: 26,

    justifyContent: 'center',
    alignItems: 'center',
  },
});

export function TabButton({ icon, focused, onPress }: Props) {
  const { theme } = useTheme();

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        scale: withSpring(focused ? 1.2 : 0.92),
      },
    ],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      style={[
        styles.container,
        animatedStyle,
        {
          backgroundColor: focused ? theme.colors.primary : 'transparent',
        },
      ]}
    >
      <MaterialIcon
        name={icon}
        size={24}
        color={focused ? theme.colors.white : theme.colors.textSecondary}
      />
    </AnimatedPressable>
  );
}
