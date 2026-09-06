import { FlashList, type FlashListRef } from '@shopify/flash-list';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActivityIndicator, Pressable, View } from 'react-native';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import { ChapterRow } from '@/components/composites/ChapterRow';
import { MangaDetailsHeader } from '@/components/features/manga/details/MangaDetailsHeader';
import { Text } from '@/components/primitives/Text';
import { useTheme } from '@/theme/ThemeProvider';

import type { MangaChapter } from '@/domain/manga/manga.types';

import type { RootStackParamList } from '@/navigation/types';

import { styles } from './MangaDetailsScreen.styles';
import { useManga } from '../hooks/useManga';
import { ChapterToolbar } from '@/components/composites/ChapterToolbar/ChapterToolbar';
import { useRef, useState } from 'react';
import { ChapterJumpModal } from '@/components/composites/ChapterJumpModal/ChapterJumpModal';

type Props = NativeStackScreenProps<RootStackParamList, 'MangaDetails'>;

export function MangaDetailsScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const { manga, loading, error } = useManga(route.params.mangaId);

  const listRef = useRef<FlashListRef<MangaChapter>>(null);

  const [jumpModalVisible, setJumpModalVisible] = useState(false);

  const [jumpChapter, setJumpChapter] = useState('');

  const filteredChapters = manga?.chapters.filter(chapter => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return true;
    }

    return (
      String(chapter.number).includes(query) ||
      chapter.title?.toLowerCase().includes(query)
    );
  });

  const handleJumpPress = () => {
    console.log('Jump to chapter');
    setJumpChapter('');
    setJumpModalVisible(true);
  };

  const handleJumpConfirm = () => {
    if (!manga) {
      return;
    }

    const chapterNumber = Number(jumpChapter);

    console.log('Jump requested:', chapterNumber);

    if (
      !Number.isInteger(chapterNumber) ||
      chapterNumber < 1 ||
      chapterNumber > manga.chapters.length
    ) {
      console.log('Invalid chapter number');
      return;
    }

    const index = manga.chapters.findIndex(
      chapter => chapter.number === chapterNumber,
    );

    console.log('Found chapter:', manga.chapters[index]);
    console.log('Array index:', index);
    console.log('Total chapters:', manga.chapters.length);

    if (index < 0) {
      console.log('Chapter not found');
      return;
    }

    setSearchQuery('');
    setJumpModalVisible(false);

    requestAnimationFrame(() => {
      console.log('🚀 Attempting scroll:', index);

      console.log('📋 FlashList ref:', listRef.current !== null);

      listRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.3,
      });
    });
  };

  const handleChapterPress = (chapter: MangaChapter) => {
    console.log(`Opening ${manga?.title} - Chapter ${chapter.number}`);

    // Reader navigation will go here later.
  };

  const handleContinueReading = () => {
    console.log(`Continue reading ${manga?.title}`);

    // Reader navigation will go here later.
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
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
        },
      ]}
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
        onCancel={() => {
          setJumpModalVisible(false);
          setJumpChapter('');
        }}
        onConfirm={handleJumpConfirm}
      />
    </View>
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
