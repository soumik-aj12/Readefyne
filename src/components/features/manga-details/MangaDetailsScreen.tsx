import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import {
  NativeStackScreenProps,
} from '@react-navigation/native-stack';

import { Screen } from '@/components/common/Screen/Screen';
import { Text } from '@/components/primitives/Text';
import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';

import { useTheme } from '@/theme/ThemeProvider';

import type { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'MangaDetails'
>;

export function MangaDetailsScreen({
  route,
  navigation,
}: Props) {
  const { theme } = useTheme();

  const [bookmarked, setBookmarked] =
    useState(false);

  const [expanded, setExpanded] =
    useState(false);

  const mangaId = route.params.mangaId;

  console.log('Manga:', mangaId);

  const synopsis =
    'Sung Jin-Woo was once known as the weakest hunter of all mankind. After a mysterious event changes his life forever, he gains the ability to level up and grow stronger beyond ordinary limits.';

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={12}>
            <MaterialIcon
              name="arrow-left"
              size={28}
              color={theme.colors.text}
            />
          </Pressable>

          <Text variant="titleLarge">
            Details
          </Text>

          <Pressable
            onPress={() =>
              setBookmarked((value) => !value)
            }
            hitSlop={12}>
            <MaterialIcon
              name={
                bookmarked
                  ? 'bookmark'
                  : 'bookmark-outline'
              }
              size={26}
              color={theme.colors.primary}
            />
          </Pressable>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Image
            source={{
              uri:
                'https://i.imgur.com/tGbaZCY.jpeg',
            }}
            style={styles.cover}
            resizeMode="cover"
          />

          <View style={styles.heroInfo}>
            <Text variant="headlineLarge">
              Solo Leveling
            </Text>

            <Text
              variant="bodyMedium"
              color="secondary">
              Chugong
            </Text>

            <View style={styles.rating}>
              <MaterialIcon
                name="star"
                size={18}
                color="#F5C451"
              />

              <Text variant="bodyMedium">
                4.9
              </Text>
            </View>
          </View>
        </View>

        {/* Genres */}
        <View style={styles.genreRow}>
          {['Action', 'Fantasy', 'Adventure'].map(
            genre => (
              <View
                key={genre}
                style={[
                  styles.genre,
                  {
                    backgroundColor:
                      theme.colors.surfaceHigh,
                  },
                ]}>
                <Text variant="labelMedium">
                  {genre}
                </Text>
              </View>
            ),
          )}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            fullWidth
            onPress={() => {}}>
            Continue Reading
          </Button>

          <Button
            variant="outlined"
            onPress={() => {}}>
            Download
          </Button>
        </View>

        {/* Synopsis */}
        <View style={styles.section}>
          <Text variant="headlineMedium">
            Synopsis
          </Text>

          <Text
            variant="bodyLarge"
            color="secondary"
            numberOfLines={expanded ? undefined : 4}>
            {synopsis}
          </Text>

          <Pressable
            onPress={() =>
              setExpanded(value => !value)
            }>
            <Text
              variant="bodyMedium"
              style={{
                color: theme.colors.primary,
              }}>
              {expanded ? 'Show less' : 'Read more'}
            </Text>
          </Pressable>
        </View>

        {/* Chapters */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="headlineMedium">
              Chapters
            </Text>

            <Text
              variant="bodyMedium"
              color="secondary">
              182 chapters
            </Text>
          </View>

          {Array.from(
            { length: 10 },
            (_, index) => {
              const chapter = 182 - index;

              return (
                <Card
                  key={chapter}
                  variant="filled"
                  padding="md"
                  pressable
                  onPress={() => {}}>
                  <View
                    style={styles.chapterRow}>
                    <View>
                      <Text variant="titleMedium">
                        Chapter {chapter}
                      </Text>

                      <Text
                        variant="bodySmall"
                        color="secondary">
                        August {20 - index}, 2026
                      </Text>
                    </View>

                    <MaterialIcon
                      name="chevron-right"
                      size={24}
                      color={
                        theme.colors.textSecondary
                      }
                    />
                  </View>
                </Card>
              );
            },
          )}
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