import { useManga } from '../hooks/useManga';

import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen } from '@/components/common/Screen/Screen';
import { Text } from '@/components/primitives/Text';
import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';

import { useTheme } from '@/theme/ThemeProvider';

import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'MangaDetails'>;

function DetailsHeader({ onBack }: { onBack: () => void }) {
  const { theme } = useTheme();

  return (
    <View style={styles.header}>
      <Pressable
        onPress={onBack}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <MaterialIcon name="arrow-left" size={28} color={theme.colors.text} />
      </Pressable>

      <Text variant="titleLarge">Details</Text>

      <View style={styles.headerSpacer} />
    </View>
  );
}

export function MangaDetailsScreen({ route, navigation }: Props) {
  const { manga, loading, error } = useManga(route.params.mangaId);
  const { theme } = useTheme();

  const [bookmarked, setBookmarked] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const mangaId = route.params.mangaId;

  console.log('Manga:', mangaId);

  const synopsis =
    'Sung Jin-Woo was once known as the weakest hunter of all mankind. After a mysterious event changes his life forever, he gains the ability to level up and grow stronger beyond ordinary limits.';

  if (loading) {
    return (
      <Screen>
        <DetailsHeader onBack={() => navigation.goBack()} />

        <View style={styles.stateContainer}>
          <Text variant="headlineMedium">Loading manga...</Text>
        </View>
      </Screen>
    );
  }

  if (error) {
    return (
      <Screen>
        <DetailsHeader onBack={() => navigation.goBack()} />

        <View style={styles.stateContainer}>
          <MaterialIcon
            name="alert-circle-outline"
            size={48}
            color={theme.colors.error}
          />

          <Text variant="headlineMedium">Something went wrong</Text>

          <Text variant="bodyMedium" color="secondary">
            {error.message}
          </Text>
        </View>
      </Screen>
    );
  }

  if (!manga) {
    return (
      <Screen>
        <DetailsHeader onBack={() => navigation.goBack()} />

        <View style={styles.stateContainer}>
          <MaterialIcon
            name="book-off-outline"
            size={48}
            color={theme.colors.textSecondary}
          />

          <Text variant="headlineMedium">Manga not found</Text>

          <Text variant="bodyMedium" color="secondary">
            This manga may have been removed or is no longer available.
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={12}>
            <MaterialIcon
              name="arrow-left"
              size={28}
              color={theme.colors.text}
            />
          </Pressable>

          <Text variant="titleLarge">Details</Text>

          <Pressable
            onPress={() => setBookmarked(value => !value)}
            hitSlop={12}
          >
            <MaterialIcon
              name={bookmarked ? 'bookmark' : 'bookmark-outline'}
              size={26}
              color={theme.colors.primary}
            />
          </Pressable>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Image
            source={{
              uri: manga.cover,
            }}
            style={styles.cover}
            resizeMode="cover"
          />

          <View style={styles.heroInfo}>
            <Text variant="headlineLarge">{manga.title}</Text>

            <Text variant="bodyMedium" color="secondary">
              {manga.author}
            </Text>

            <View style={styles.rating}>
              <MaterialIcon name="star" size={18} color="#F5C451" />

              <Text variant="bodyMedium">
                {manga.rating?.toFixed(1) ?? 'N/A'}
              </Text>
            </View>
          </View>
        </View>

        {/* Genres */}
        <View style={styles.genreRow}>
          {manga.genres.map(genre => (
            <View
              key={genre}
              style={[
                styles.genre,
                {
                  backgroundColor: theme.colors.surfaceHigh,
                },
              ]}
            >
              <Text variant="labelMedium">{genre}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button fullWidth onPress={() => {}}>
            Continue Reading
          </Button>

          <Button variant="outlined" onPress={() => {}}>
            Download
          </Button>
        </View>

        {/* Synopsis */}
        <View style={styles.section}>
          <Text variant="headlineMedium">Synopsis</Text>

          <Text
            variant="bodyLarge"
            color="secondary"
            numberOfLines={expanded ? undefined : 4}
          >
            {synopsis}
          </Text>

          <Pressable onPress={() => setExpanded(value => !value)}>
            <Text
              variant="bodyMedium"
              style={{
                color: theme.colors.primary,
              }}
            >
              {expanded ? 'Show less' : 'Read more'}
            </Text>
          </Pressable>
        </View>

        {/* Chapters */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="headlineMedium">Chapters</Text>

            <Text variant="bodyMedium" color="secondary">
              182 chapters
            </Text>
          </View>

          {manga.chapters.map(chapter => (
            <Card
              key={chapter.id}
              pressable
              padding="md"
              onPress={() => {
                // Reader later
              }}
            >
              <View style={styles.chapterRow}>
                <View>
                  <Text variant="titleMedium">Chapter {chapter.number}</Text>

                  {chapter.title && (
                    <Text variant="bodySmall" color="secondary">
                      {chapter.title}
                    </Text>
                  )}
                </View>

                {chapter.isRead && (
                  <MaterialIcon
                    name="check-circle"
                    size={22}
                    color={theme.colors.primary}
                  />
                )}
              </View>
            </Card>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingVertical: 16,
    gap: 24,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSpacer: {
    width: 28,
  },
  hero: {
    flexDirection: 'row',
    gap: 20,
  },

  cover: {
    width: 140,
    aspectRatio: 5 / 7,
    borderRadius: 16,
  },

  heroInfo: {
    flex: 1,
    justifyContent: 'center',
    gap: 8,
  },
  stateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 24,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  genreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  genre: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },

  actions: {
    gap: 12,
  },

  section: {
    gap: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  chapterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
