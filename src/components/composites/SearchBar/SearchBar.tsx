import { View, TextInput } from 'react-native';

import Icon from '@react-native-vector-icons/material-design-icons';

import { useTheme } from '@/theme/ThemeProvider';

interface Props {
  value: string;
  onChange: (text: string) => void;
}

export function SearchBar({
  value,
  onChange,
}: Props) {
  const { theme } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        borderRadius: theme.radius.lg,
        paddingHorizontal: theme.spacing.md,
        height: 52,
      }}>
      <Icon
        name="magnify"
        size={22}
        color={theme.colors.textSecondary}
      />

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder="Search manga..."
        placeholderTextColor={theme.colors.textSecondary}
        style={{
          flex: 1,
          marginLeft: theme.spacing.sm,
          color: theme.colors.text,
          fontSize: 16,
        }}
      />
    </View>
  );
}