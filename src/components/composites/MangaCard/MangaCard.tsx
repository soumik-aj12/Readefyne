import React, { memo } from 'react';
import { Image, View } from 'react-native';

import { Card } from '@components/primitives/Card';
import { Text } from '@components/primitives/Text';
import { useTheme } from '@/theme/ThemeProvider';

import { createMangaCardStyles } from './MangaCard.styles';
import { MangaCardProps } from './MangaCard.types';

export const MangaCard = memo(function MangaCard({
  title,
  cover,
  chapter,
  rating,
  progress,
  width = 150,
  onPress,
  ...props
}: MangaCardProps) {
  const { theme } = useTheme();

  const styles = createMangaCardStyles(theme);

  return (
    <Card
      pressable
      onPress={onPress}
      padding="none"
      style={{ width }}
      {...props}>
      <View>
        <Image
          source={{ uri: cover }}
          style={styles.cover}
          resizeMode="cover"
        />

        {rating && (
          <View style={styles.ratingContainer}>
            <Text variant="labelSmall" style={{ color: '#fff' }}>
              ★ {rating.toFixed(1)}
            </Text>
          </View>
        )}
      </View>

      <View
        style={[
          styles.content,
          { padding: theme.spacing.sm },
        ]}>
        <Text
          variant="titleLarge"
          numberOfLines={2}>
          {title}
        </Text>

        {chapter && (
          <Text
            variant="bodyMedium"
            color="secondary">
            Chapter {chapter}
          </Text>
        )}

        {progress !== undefined && (
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${progress * 100}%`,
                },
              ]}
            />
          </View>
        )}
      </View>
    </Card>
  );
});