import { FlashList } from '@shopify/flash-list';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import { Card } from '@/components/primitives/Card';
import { Text } from '@/components/primitives/Text';
import { ChapterSearch } from '@/components/composites/ChapterSearch';
import { useTheme } from '@/theme/ThemeProvider';

import type { MangaChapter } from '@/domain/manga/manga.types';
import type { ChapterListProps } from './ChapterList.types';

import { styles } from './ChapterList.styles';

export function ChapterList({
  chapters,
  onChapterPress,
}: ChapterListProps) {
  const { theme } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');

  const filteredChapters = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return chapters;
    }

    return chapters.filter((chapter) => {
      const number = String(chapter.number);

      const title = chapter.title?.toLowerCase() ?? '';

      return (
        number.includes(query) ||
        title.includes(query)
      );
    });
  }, [chapters, searchQuery]);

  return (
    <View>
      <ChapterSearch
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FlashList<MangaChapter>
        data={filteredChapters}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card variant="filled" padding="none">
            <Pressable
              onPress={() => onChapterPress?.(item)}
              accessibilityRole="button"
              accessibilityLabel={`Chapter ${item.number}`}>
              <View style={styles.chapter}>
                <View style={styles.chapterContent}>
                  <View style={styles.chapterInfo}>
                    <Text
                      variant="titleMedium"
                      style={styles.chapterTitle}>
                      {item.title ?? `Chapter ${item.number}`}
                    </Text>

                    <Text
                      variant="bodySmall"
                      style={styles.chapterNumber}>
                      Chapter {item.number}
                    </Text>
                  </View>

                  <View style={styles.chapterActions}>
                    <MaterialIcon
                      name="chevron-right"
                      size={24}
                      color={theme.colors.textSecondary}
                    />
                  </View>
                </View>
              </View>
            </Pressable>
          </Card>
        )}
      />
    </View>
  );
}