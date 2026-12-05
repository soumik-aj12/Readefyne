/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-native/no-inline-styles */
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActivityIndicator, Pressable, View } from 'react-native';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Text } from '@/components/primitives/Text';
import { useTheme } from '@/theme/ThemeProvider';
import type { RootStackParamList } from '@/navigation/types';
import { useManga } from '@/components/features/manga/hooks/useManga';
import { getMockChapterPages } from '../mocks/chapterPages.mock';
import { ReaderViewport } from '../components/ReaderViewPort';
import { useReaderProgress } from '../hooks/useReaderProgress';
//import { readingProgressRepository } from '@/infrastructure/database/repositories/SQLiteReadingProgressRepository';

type Props = NativeStackScreenProps<RootStackParamList, 'Reader'>;

export function ReaderScreen({ route, navigation }: Props) {
  const testProgress = {
    mangaId: 'test-manga',
    chapterId: 'test-chapter-1',
    chapterNumber: 1,
    pageNumber: 3,
    totalPages: 10,
    progress: 0.3,
    lastReadAt: new Date().toISOString(),
  };

  // readingProgressRepository.save(testProgress);

  // const savedProgress = readingProgressRepository.getByMangaId('test-manga');

  // console.log('Saved progress:', savedProgress);
  const { theme } = useTheme();

  const { manga, loading, error } = useManga(route.params.mangaId);

  const chapter = manga?.chapters.find(
    item => item.id === route.params.chapterId,
  );

  const pages = getMockChapterPages(chapter?.id ?? '');

  const {
    currentPage,
    progress,
    progressPercentage,
    handlePageChange,
    isLoaded,
  } = useReaderProgress({
    mangaId: manga?.id ?? '',
    chapterId: chapter?.id ?? '',
    chapterNumber: chapter?.number ?? 0,
    totalPages: pages.length,
    enabled: !!manga && !!chapter && !loading && !error,
  });

  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.colors.background,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />

        <Text variant="bodyMedium" style={{ marginTop: 12 }}>
          Preparing your reading experience...
        </Text>
      </SafeAreaView>
    );
  }

  if (error || !manga || !chapter) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: theme.colors.background,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 24,
        }}
      >
        <MaterialIcon
          name="book-off-outline"
          size={48}
          color={theme.colors.primary}
        />

        <Text variant="headlineSmall" style={{ marginTop: 16 }}>
          Chapter unavailable
        </Text>

        <Text
          variant="bodyMedium"
          style={{
            marginTop: 8,
            color: theme.colors.textSecondary,
            textAlign: 'center',
          }}
        >
          We couldn't load this chapter.
        </Text>

        <Pressable
          onPress={navigation.goBack}
          style={{ marginTop: 24 }}
          accessibilityRole="button"
        >
          <Text variant="labelLarge" style={{ color: theme.colors.primary }}>
            Go back
          </Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
      }}
      edges={['top', 'left', 'right', 'bottom']}
    >
      {/* Reader header */}
      <View
        style={{
          height: 58,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.surfaceVariant,
        }}
      >
        <Pressable
          onPress={navigation.goBack}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Close reader"
        >
          <MaterialIcon name="arrow-left" size={26} color={theme.colors.text} />
        </Pressable>

        <View style={{ flex: 1, marginLeft: 16 }}>
          <Text variant="titleMedium" numberOfLines={1}>
            {manga.title}
          </Text>

          <Text
            variant="bodySmall"
            style={{ color: theme.colors.textSecondary }}
            numberOfLines={1}
          >
            Chapter {chapter.number}
            {chapter.title ? ` · ${chapter.title}` : ''}
          </Text>
        </View>
      </View>

      {/* Vertical reading viewport */}
      <ReaderViewport
        pages={pages}
        onPageChange={handlePageChange}
        initialPage={isLoaded ? currentPage : 1}
      />

      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderTopWidth: 1,
          borderTopColor: theme.colors.surfaceVariant,
          gap: 8,
        }}
      >
        <View
          style={{
            height: 4,
            backgroundColor: theme.colors.surfaceVariant,
            borderRadius: 4,
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              width: `${progressPercentage}%`,
              height: '100%',
              backgroundColor: theme.colors.primary,
              borderRadius: 4,
            }}
          />
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text variant="labelSmall">
            Page {currentPage} / {pages.length}
          </Text>

          <Text
            variant="labelSmall"
            style={{ color: theme.colors.textSecondary }}
          >
            {progressPercentage}% completed
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
