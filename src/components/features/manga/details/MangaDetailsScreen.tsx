import { useRef, useState, useMemo, useEffect } from 'react';

import { ActivityIndicator, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import { FlashList, type FlashListRef } from '@shopify/flash-list';

import type { MangaChapter } from '@/domain/manga/manga.types';
import type { RootStackParamList } from '@/navigation/types';

import { styles } from './MangaDetailsScreen.styles';

import { useManga } from '../hooks/useManga';
import { useTheme } from '@/theme/ThemeProvider';

import { MangaDetailsHeader } from '@/components/features/manga/details/MangaDetailsHeader';
import { Text } from '@/components/primitives/Text';
import { ChapterRow } from '@/components/composites/ChapterRow';
import { ChapterToolbar } from '@/components/composites/ChapterToolbar/ChapterToolbar';
import { ChapterJumpModal } from '@/components/composites/ChapterJumpModal/ChapterJumpModal';
import {
  createChapterRanges,
  getChapterRange,
  type ChapterRange,
} from '../utils/chapterRange.utils';

type Props = NativeStackScreenProps<RootStackParamList, 'MangaDetails'>;

export function MangaDetailsScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const { manga, loading, error } = useManga(route.params.mangaId);

  const listRef = useRef<FlashListRef<MangaChapter>>(null);

  const [jumpModalVisible, setJumpModalVisible] = useState(false);

  const [jumpChapter, setJumpChapter] = useState('');

  const [selectedRangeId, setSelectedRangeId] = useState<string | null>(null);

  const [pendingJumpChapter, setPendingJumpChapter] = useState<number | null>(
    null,
  );

  const chapterRanges = useMemo(
    () =>
      createChapterRanges(manga?.chapters.map(chapter => chapter.number) ?? []),
    [manga?.chapters],
  );
  const activeRange =
    chapterRanges.find(range => range.id === selectedRangeId) ??
    chapterRanges[0];

  const filteredChapters = useMemo(() => {
    if (!manga || !activeRange) {
      return [];
    }

    const query = searchQuery.trim().toLowerCase();

    return manga.chapters.filter(chapter => {
      const belongsToRange =
        chapter.number >= activeRange.start &&
        chapter.number <= activeRange.end;

      if (!belongsToRange) {
        return false;
      }

      if (!query) {
        return true;
      }

      return (
        String(chapter.number).includes(query) ||
        chapter.title?.toLowerCase().includes(query) === true
      );
    });
  }, [manga, activeRange, searchQuery]);

  useEffect(() => {
    if (pendingJumpChapter === null) {
      return;
    }

    const index = filteredChapters.findIndex(
      chapter => chapter.number === pendingJumpChapter,
    );

    if (index < 0) {
      return;
    }

    const frame = requestAnimationFrame(() => {
      listRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.3,
      });

      setPendingJumpChapter(null);
    });

    return () => cancelAnimationFrame(frame);
  }, [pendingJumpChapter, filteredChapters]);

  const handleJumpPress = () => {
    console.log('Jump to chapter');
    setJumpChapter('');
    setJumpModalVisible(true);
  };

  const handleChapterPress = (chapter: MangaChapter) => {
    console.log(`Opening ${manga?.title} - Chapter ${chapter.number}`);

    // Reader navigation will go here later.
  };

  const handleContinueReading = () => {
    console.log(`Continue reading ${manga?.title}`);

    // Reader navigation will go here later.
  };

  const handleJumpCancel = () => {
    setJumpModalVisible(false);
    setJumpChapter('');
  };

  const handleRangeChange = (range: ChapterRange) => {
    setSelectedRangeId(range.id);
  };

  const handleJumpConfirm = () => {
    if (!manga) {
      return;
    }

    const chapterNumber = Number(jumpChapter);

    if (!Number.isInteger(chapterNumber) || chapterNumber < 1) {
      return;
    }

    const targetChapter = manga.chapters.find(
      chapter => chapter.number === chapterNumber,
    );

    if (!targetChapter) {
      return;
    }

    const targetRange = getChapterRange(chapterNumber, chapterRanges);

    if (!targetRange) {
      return;
    }

    setSearchQuery('');
    setSelectedRangeId(targetRange.id);
    setPendingJumpChapter(chapterNumber);
    setJumpModalVisible(false);
  };

  /*
   * Loading
   */
  if (loading) {
    return (
      <View
        style={[
          styles.stateContainer,
          {
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <View style={styles.stateHeader}>
          <BackButton onPress={navigation.goBack} />
        </View>

        <View style={styles.stateContent}>
          <ActivityIndicator size="large" color={theme.colors.primary} />

          <Text variant="bodyMedium" style={styles.stateText}>
            Loading manga...
          </Text>
        </View>
      </View>
    );
  }

  /*
   * Error
   */
  if (error) {
    return (
      <View
        style={[
          styles.stateContainer,
          {
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <View style={styles.stateHeader}>
          <BackButton onPress={navigation.goBack} />
        </View>

        <View style={styles.stateContent}>
          <MaterialIcon
            name="alert-circle-outline"
            size={48}
            color={theme.colors.primary}
          />

          <Text variant="headlineSmall" style={styles.stateTitle}>
            Something went wrong
          </Text>

          <Text variant="bodyMedium" style={styles.stateText}>
            We couldn't load this manga.
          </Text>
        </View>
      </View>
    );
  }

  /*
   * Not found
   */
  if (!manga) {
    return (
      <View
        style={[
          styles.stateContainer,
          {
            backgroundColor: theme.colors.background,
          },
        ]}
      >
        <View style={styles.stateHeader}>
          <BackButton onPress={navigation.goBack} />
        </View>

        <View style={styles.stateContent}>
          <MaterialIcon
            name="book-off-outline"
            size={48}
            color={theme.colors.primary}
          />

          <Text variant="headlineSmall" style={styles.stateTitle}>
            No Manga Found
          </Text>

          <Text variant="bodyMedium" style={styles.stateText}>
            This manga could not be found.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['top', 'left', 'right']}
    >
      <FlashList<MangaChapter>
        ref={listRef}
        data={filteredChapters}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ChapterRow chapter={item} onPress={handleChapterPress} />
        )}
        ListHeaderComponent={
          <>
            <MangaDetailsHeader
              manga={manga}
              onBack={navigation.goBack}
              onContinueReading={handleContinueReading}
            />

            <ChapterToolbar
              chapterCount={manga.chapters.length}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onJumpPress={handleJumpPress}
              ranges={chapterRanges}
              selectedRangeId={activeRange?.id ?? null}
              onRangeChange={handleRangeChange}
            />
          </>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <ChapterJumpModal
        visible={jumpModalVisible}
        chapterCount={manga.chapters.length}
        value={jumpChapter}
        onChangeText={setJumpChapter}
        onCancel={handleJumpCancel}
        onConfirm={handleJumpConfirm}
      />
    </SafeAreaView>
  );
}

function BackButton({ onPress }: { onPress: () => void }) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={12}
      accessibilityRole="button"
      accessibilityLabel="Go back"
      style={styles.backButton}
    >
      <MaterialIcon name="arrow-left" size={26} color={theme.colors.text} />
    </Pressable>
  );
}
