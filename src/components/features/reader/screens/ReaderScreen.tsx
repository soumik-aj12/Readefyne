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
import { useState } from 'react';

import { ReaderProgress } from '../components/ReaderProgress';
import { ReaderHeader } from '../components/ReaderHeader';

type Props = NativeStackScreenProps<RootStackParamList, 'Reader'>;

export function ReaderScreen({ route, navigation }: Props) {
  const { theme } = useTheme();

  const [controlsVisible, setControlsVisible] = useState(true);

  const toggleControls = () => {
    setControlsVisible(visible => !visible);
  };

  const { manga, loading, error } = useManga(route.params.mangaId);

  const chapter = manga?.chapters.find(
    item => item.id === route.params.chapterId,
  );

  const pages = getMockChapterPages(chapter?.id ?? '');

  const { currentPage, progressPercentage, handlePageChange, isLoaded } =
    useReaderProgress({
      mangaId: manga?.id ?? '',
      chapterId: chapter?.id ?? '',
      chapterNumber: chapter?.number ?? 0,
      totalPages: pages.length,
      enabled: !!manga && !!chapter && !loading && !error,
    });

  const currentChapterIndex =
    manga?.chapters.findIndex(item => item.id === route.params.chapterId) ?? -1;

  const previousChapter =
    currentChapterIndex > 0
      ? manga?.chapters[currentChapterIndex - 1]
      : undefined;

  const nextChapter =
    currentChapterIndex >= 0
      ? manga?.chapters[currentChapterIndex + 1]
      : undefined;

  const navigateToChapter = (chapterId: string) => {
    navigation.setParams({ chapterId });
  };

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
      {controlsVisible && (
        <ReaderHeader
          mangaTitle={manga.title}
          chapterNumber={chapter.number}
          {...(chapter.title ? { chapterTitle: chapter.title } : {})}
          onClose={navigation.goBack}
          canGoPrevious={!!previousChapter}
          canGoNext={!!nextChapter}
          onPrevious={() => {
            if (previousChapter) {
              navigateToChapter(previousChapter.id);
            }
          }}
          onNext={() => {
            if (nextChapter) {
              navigateToChapter(nextChapter.id);
            }
          }}
          textColor={theme.colors.text}
          secondaryTextColor={theme.colors.textSecondary}
          borderColor={theme.colors.surfaceVariant}
        />
      )}

      {/* Vertical reading viewport */}
      <ReaderViewport
        key={chapter.id}
        pages={pages}
        onPageChange={handlePageChange}
        initialPage={isLoaded ? currentPage : 1}
        onToggleControls={toggleControls}
      />

      <ReaderProgress
        currentPage={currentPage}
        totalPages={pages.length}
        progressPercentage={progressPercentage}
        primaryColor={theme.colors.primary}
        surfaceColor={theme.colors.surfaceVariant}
        secondaryTextColor={theme.colors.textSecondary}
      />
    </SafeAreaView>
  );
}
