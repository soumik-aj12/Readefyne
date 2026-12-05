import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';

import { MangaCard } from '@components/composites/MangaCard';

import { Text } from '@components/primitives/Text';

import { continueReading, trending } from './Home.mock';
import type { Manga } from '@/domain/manga/manga.types';

import { useTheme } from '@/theme/ThemeProvider';
import { Screen } from '@/components/common/Screen/Screen';
import { SearchBar } from '@/components/composites/SearchBar/SearchBar';
import { SectionHeader } from '@/components/composites/SectionHeader/SectionHeader';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import type { RootStackParamList } from '@/navigation/types';
import { ContinueReadingItem } from './Home.types';
import { testDatabase } from '@/test/testDb';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const navigation = useNavigation<NavigationProp>();

  console.log("HomeScreen rendered");
  testDatabase();

  const renderContinueReading = ({ item }: { item: ContinueReadingItem }) => (
    <MangaCard
      title={item.manga.title}
      cover={item.manga.cover}
      chapter={item.progress.chapterNumber.toString()}
      rating={item.manga.rating ?? 0}
      progress={item.progress.progress}
      onPress={() =>
        navigation.navigate('MangaDetails', {
          mangaId: item.manga.id,
        })
      }
    />
  );

  const renderTrending = ({ item }: { item: Manga }) => {
    const latestChapter =
      item.chapters.length > 0
        ? item.chapters[item.chapters.length - 1]?.number.toString()
        : undefined;

    return (
      <MangaCard
        title={item.title}
        cover={item.cover}
        rating={item.rating ?? 0}
        {...(latestChapter !== undefined && {
          chapter: latestChapter,
        })}
        onPress={() =>
          navigation.navigate('MangaDetails', {
            mangaId: item.id,
          })
        }
      />
    );
  };

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingVertical: theme.spacing.lg,
          gap: theme.spacing.lg,
        }}
      >
        {/* Header */}
        <View style={{ gap: 4 }}>
          <Text variant="bodyMedium" color="secondary">
            Welcome back
          </Text>

          <Text variant="displayLarge">Soumik 👋</Text>
        </View>

        {/* Search */}
        <SearchBar value={search} onChange={setSearch} />

        {/* Continue Reading */}
        <View style={{ gap: theme.spacing.sm }}>
          <SectionHeader title="Continue Reading" />

          <FlashList<ContinueReadingItem>
            horizontal
            data={continueReading}
            renderItem={renderContinueReading}
            keyExtractor={item => item.manga.id}
            showsHorizontalScrollIndicator={false}
            ItemSeparatorComponent={() => (
              <View style={{ width: theme.spacing.sm }} />
            )}
          />
        </View>

        {/* Trending */}
        <View style={{ gap: theme.spacing.sm }}>
          <SectionHeader title="Trending" onPress={() => {}} />

          <FlashList<Manga>
            horizontal
            data={trending}
            renderItem={renderTrending}
            keyExtractor={item => item.id}
            ItemSeparatorComponent={() => (
              <View style={{ width: theme.spacing.sm }} />
            )}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}
