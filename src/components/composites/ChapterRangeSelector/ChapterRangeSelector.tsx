import { Pressable, ScrollView, View } from 'react-native';

import { Text } from '@/components/primitives/Text';
import { useTheme } from '@/theme/ThemeProvider';

import type { ChapterRange } from '@/components/features/manga/utils/chapterRange.utils';

interface ChapterRangeSelectorProps {
  ranges: ChapterRange[];
  selectedRangeId: string | null;
  onSelect: (range: ChapterRange) => void;
}

export function ChapterRangeSelector({
  ranges,
  selectedRangeId,
  onSelect,
}: ChapterRangeSelectorProps) {
  const { theme } = useTheme();

  if (ranges.length === 0) {
    return null;
  }

  return (
    <View style={{ marginTop: 16, marginBottom: 12 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: 8,
          paddingRight: 16,
        }}
      >
        {ranges.map(range => {
          const selected = range.id === selectedRangeId;

          return (
            <Pressable
              key={range.id}
              onPress={() => onSelect(range)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`Chapters ${range.label}`}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 9,
                borderRadius: 24,
                backgroundColor: selected
                  ? theme.colors.primary
                  : theme.colors.surfaceVariant,
                borderWidth: selected ? 0 : 1,
                borderColor: theme.colors.surfaceVariant,
              }}
            >
              <Text
                variant="labelMedium"
                style={{
                  color: selected
                    ? theme.colors.background
                    : theme.colors.textSecondary,
                }}
              >
                {range.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}