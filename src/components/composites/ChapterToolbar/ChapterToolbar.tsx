import MaterialIcon from '@react-native-vector-icons/material-design-icons';
import { Pressable, TextInput, View } from 'react-native';

import { Text } from '@/components/primitives/Text';
import { useTheme } from '@/theme/ThemeProvider';

import type { ChapterToolbarProps } from './ChapterToolbar.types';
import { styles } from './ChapterToolbar.styles';

import { ChapterRangeSelector } from '@/components/composites/ChapterRangeSelector';

export function ChapterToolbar({
  chapterCount,
  searchQuery,
  onSearchChange,
  onJumpPress,
  ranges,
  selectedRangeId,
  onRangeChange,
}: ChapterToolbarProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.headingRow}>
        <Text variant="titleLarge">Chapters</Text>

        <Text variant="bodySmall">{chapterCount} chapters</Text>
      </View>

      <ChapterRangeSelector
        ranges={ranges}
        selectedRangeId={selectedRangeId}
        onSelect={onRangeChange}
      />

      <View
        style={[
          styles.searchContainer,
          {
            backgroundColor: theme.colors.surfaceVariant,
          },
        ]}
      >
        <MaterialIcon
          name="magnify"
          size={22}
          color={theme.colors.textSecondary}
        />

        <TextInput
          value={searchQuery}
          onChangeText={onSearchChange}
          placeholder="Search chapters..."
          placeholderTextColor={theme.colors.textSecondary}
          style={[
            styles.searchInput,
            {
              color: theme.colors.text,
            },
          ]}
          keyboardType="default"
          returnKeyType="search"
          accessibilityLabel="Search chapters"
        />

        {searchQuery.length > 0 && (
          <Pressable
            onPress={() => onSearchChange('')}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Clear chapter search"
          >
            <MaterialIcon
              name="close-circle"
              size={20}
              color={theme.colors.textSecondary}
            />
          </Pressable>
        )}
      </View>

      <Pressable
        onPress={onJumpPress}
        style={[
          styles.jumpButton,
          {
            backgroundColor: theme.colors.surfaceVariant,
          },
        ]}
        accessibilityRole="button"
        accessibilityLabel="Jump to chapter"
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 12,
          }}
        >
          <MaterialIcon
            name="format-list-numbered"
            size={20}
            color={theme.colors.primary}
          />

          <Text
            variant="labelLarge"
            style={{
              marginLeft: 8,
              color: theme.colors.primary,
            }}
          >
            Jump to Chapter
          </Text>
        </View>
      </Pressable>
    </View>
  );
}
