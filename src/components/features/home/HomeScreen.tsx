import { useCallback, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';

import { MangaCard } from '@components/composites/MangaCard';

import { Text } from '@components/primitives/Text';

import { continueReading, trending } from './Home.mock';
import type { Manga } from './Home.types';
import { useTheme } from '@/theme/ThemeProvider';
import { Screen } from '@/components/common/Screen/Screen';
import { SearchBar } from '@/components/composites/SearchBar/SearchBar';
import { SectionHeader } from '@/components/composites/SectionHeader/SectionHeader';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import type { RootStackParamList } from '@/navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const navigation = useNavigation<NavigationProp>();

  const renderContinueReading = useCallback(
    ({ item }: { item: Manga }) => (
      <MangaCard
        title={item.title}
        cover={item.cover}
        chapter={item.chapter}
        rating={item.rating}
        {...(item.progress !== undefined && {
          progress: item.progress,
        })}
        onPress={() =>
          navigation.navigate('MangaDetails', {
            mangaId: item.id,
          })
        }
      />
    ),
    [],
  );

  const renderTrending = useCallback(
    ({ item }: { item: Manga }) => (
      <MangaCard
        title={item.title}
        cover={item.cover}
        chapter={item.chapter}
        rating={item.rating}
        onPress={() =>
          navigation.navigate('MangaDetails', {
            mangaId: item.id,
          })
        }
      />
    ),
    [],
  );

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

          <FlashList<Manga>
            horizontal
            data={continueReading}
            renderItem={renderContinueReading}
            keyExtractor={item => item.id}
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
