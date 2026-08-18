import { StyleSheet } from 'react-native';

import { Theme } from '@/theme';

import { ButtonSize, ButtonVariant } from './Button.types';

export const createButtonStyles = (theme: Theme) => {
  const variantStyles: Record<ButtonVariant, object> = {
    filled: {
      backgroundColor: theme.colors.primary,
      borderWidth: 0,
    },

    outlined: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },

    tonal: {
      backgroundColor: theme.colors.surfaceHigh,
      borderWidth: 0,
    },

    text: {
      backgroundColor: 'transparent',
      borderWidth: 0,
    },
  };

  const sizeStyles: Record<ButtonSize, object> = {
    sm: {
      paddingVertical: 8,
      paddingHorizontal: 12,
    },

    md: {
      paddingVertical: 12,
      paddingHorizontal: 20,
    },

    lg: {
      paddingVertical: 16,
      paddingHorizontal: 24,
    },
  };

  return StyleSheet.create({
    base: {
      borderRadius: theme.radius.lg,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },

    content: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },

    fullWidth: {
      width: '100%',
    },

    disabled: {
      opacity: 0.5,
    },

    filledText: {
      color: theme.colors.white,
    },

    outlinedText: {
      color: theme.colors.text,
    },

    tonalText: {
      color: theme.colors.text,
    },

    textText: {
      color: theme.colors.primary,
    },
  });
};

export const buttonVariantStyles = (theme: Theme) => {
  return {
    filled: {
      backgroundColor: theme.colors.primary,
      borderWidth: 0,
    },

    outlined: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },

    tonal: {
      backgroundColor: theme.colors.surfaceHigh,
      borderWidth: 0,
    },

    text: {
      backgroundColor: 'transparent',
      borderWidth: 0,
    },
  };
};

export const buttonSizeStyles = (theme: Theme) => {
  return {
    sm: {
      paddingVertical: 8,
      paddingHorizontal: 12,
    },

    md: {
      paddingVertical: 12,
      paddingHorizontal: 20,
    },

    lg: {
      paddingVertical: 16,
      paddingHorizontal: 24,
    },
  };
};