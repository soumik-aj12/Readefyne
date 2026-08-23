import { StyleSheet } from 'react-native';
import { Theme } from '@/theme';

export const createMangaCardStyles = (theme: Theme) =>
  StyleSheet.create({
    cover: {
      width: '100%',
      aspectRatio: 5 / 7,
    },

    content: {
      gap: theme.spacing.xs,
    },

    ratingContainer: {
      position: 'absolute',
      top: theme.spacing.sm,
      right: theme.spacing.sm,

      backgroundColor: '#000000AA',

      borderRadius: theme.radius.full,

      paddingHorizontal: 8,
      paddingVertical: 4,

      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },

    progressTrack: {
      height: 4,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.border,
      overflow: 'hidden',
      marginTop: theme.spacing.xs,
    },

    progressFill: {
      height: '100%',
      backgroundColor: theme.colors.primary,
    },
  });