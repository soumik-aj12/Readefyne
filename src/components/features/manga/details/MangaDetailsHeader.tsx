import { Text } from '@/components/primitives/Text';
import { Manga } from '@/domain/manga/manga.types';
import { useTheme } from '@/theme/ThemeProvider';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';


import { Button } from '@/components/primitives/Button';

interface MangaDetailsHeaderProps {
  manga: Manga;
  onBack: () => void;
  onContinueReading?: () => void;
}

export function MangaDetailsHeader({
  manga,
  onBack,
  onContinueReading,
}: MangaDetailsHeaderProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Pressable
          onPress={onBack}
          hitSlop={12}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back">
          <MaterialIcon
            name="arrow-left"
            size={26}
            color={theme.colors.text}
          />
        </Pressable>

        <Text
          variant="titleLarge"
          style={styles.headerTitle}>
          Details
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      {/* Manga information */}
      <View style={styles.mangaInfo}>
        <Image
          source={{ uri: manga.cover }}
          style={styles.cover}
          accessibilityLabel={`${manga.title} cover`}
        />

        <View style={styles.info}>
          <Text
            variant="headlineMedium"
            style={styles.title}
            numberOfLines={3}>
            {manga.title}
          </Text>

          <Text
            variant="bodyMedium"
            style={styles.author}
            numberOfLines={2}>
            {manga.author ?? 'Unknown author'}
          </Text>

          {manga.rating !== undefined && (
            <View style={styles.ratingRow}>
              <MaterialIcon
                name="star"
                size={18}
                color={theme.colors.primary}
              />

              <Text
                variant="labelLarge"
                style={styles.ratingText}>
                {manga.rating.toFixed(1)}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Genres */}
      {manga.genres.length > 0 && (
        <View style={styles.genres}>
          {manga.genres.map((genre) => (
            <View
              key={genre}
              style={[
                styles.genreChip,
                {
                  backgroundColor: theme.colors.surfaceVariant,
                },
              ]}>
              <Text variant="labelMedium">
                {genre}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* Actions */}
      <View style={styles.actions}>
        {onContinueReading && (
          <View style={styles.continueButton}>
            <Button
              variant="filled"
              size="md"
              onPress={onContinueReading}>
              Continue Reading
            </Button>
          </View>
        )}

        <View style={styles.libraryButton}>
          <Button
            variant="tonal"
            size="md"
            accessibilityLabel="Add to library"
            onPress={() => {
              console.log('Add to library:', manga.id);
            }}>
            <MaterialIcon
              name="bookmark-outline"
              size={22}
              color={theme.colors.text}
            />
          </Button>
        </View>
      </View>

      {/* Synopsis */}
      {manga.description && (
        <>
          <Text
            variant="titleLarge"
            style={styles.sectionTitle}>
            Synopsis
          </Text>

          <Text
            variant="bodyMedium"
            style={styles.synopsis}>
            {manga.description}
          </Text>
        </>
      )}

      {/* Chapters heading */}
      {/* <View style={styles.chaptersHeader}>
        <Text variant="titleLarge">
          Chapters
        </Text>

        <Text variant="bodySmall">
          {manga.chapters.length} chapters
        </Text>
      </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    marginBottom: 20,
  },

  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },

  headerTitle: {
    flex: 1,
  },

  headerSpacer: {
    width: 40,
  },

  mangaInfo: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  cover: {
    width: 120,
    aspectRatio: 5 / 7,
    borderRadius: 14,
  },

  info: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },

  title: {
    marginBottom: 6,
  },

  author: {
    marginBottom: 10,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  ratingText: {
    marginLeft: 6,
  },

  genres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },

  genreChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    marginRight: 8,
    marginBottom: 8,
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },

  continueButton: {
    flex: 1,
  },

  libraryButton: {
    width: 52,
  },

  sectionTitle: {
    marginBottom: 10,
  },

  synopsis: {
    marginBottom: 24,
  },

  chaptersHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
});
