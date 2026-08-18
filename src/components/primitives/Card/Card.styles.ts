import { StyleSheet } from 'react-native';

import { Theme } from '@/theme';

import {
  CardPadding,
  CardVariant,
} from './Card.types';

export const createCardStyles = (theme: Theme) => {
  const variants: Record<CardVariant, object> = {
    filled: {
      backgroundColor: theme.colors.surface,
    },

    outlined: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },

    elevated: {
      backgroundColor: theme.colors.surface,
      ...theme.shadows.card,
    },
  };

  const paddings: Record<CardPadding, object> = {
    none: {
      padding: 0,
    },

    sm: {
      padding: theme.spacing.sm,
    },

    md: {
      padding: theme.spacing.md,
    },

    lg: {
      padding: theme.spacing.lg,
    },
  };

  const styles = StyleSheet.create({
    base: {
      borderRadius: theme.radius.lg,
      overflow: 'hidden',
    },

    fullWidth: {
      width: '100%',
    },

    pressed: {
      opacity: 0.9,
    },
  });

  return {
    styles,
    variants,
    paddings,
  };
};