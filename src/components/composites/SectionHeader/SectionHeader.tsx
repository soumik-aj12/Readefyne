import { View, Pressable } from 'react-native';

import { Text } from '@components/primitives/Text';
import { useTheme } from '@/theme/ThemeProvider';

interface Props {
  title: string;
  onPress?: () => void;
}

export function SectionHeader({
  title,
  onPress,
}: Props) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
      <Text variant="headlineLarge">{title}</Text>

      {onPress && (
        <Pressable onPress={onPress}>
          <Text
            variant="bodyMedium"
            style={{
              color: theme.colors.primary,
            }}>
            See all
          </Text>
        </Pressable>
      )}
    </View>
  );
}