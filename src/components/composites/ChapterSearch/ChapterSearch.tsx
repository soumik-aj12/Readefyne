import MaterialIcon from '@react-native-vector-icons/material-design-icons';
import { TextInput, View } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

import type { ChapterSearchProps } from './ChapterSearch.types';
import { styles } from './ChapterSearch.styles';

export function ChapterSearch({
  value,
  onChangeText,
  placeholder = 'Search chapters...',
}: ChapterSearchProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surfaceVariant,
        },
      ]}>
      <MaterialIcon
        name="magnify"
        size={22}
        color={theme.colors.textSecondary}
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        style={[
          styles.input,
          {
            color: theme.colors.text,
          },
        ]}
        accessibilityLabel="Search chapters"
      />
    </View>
  );
}