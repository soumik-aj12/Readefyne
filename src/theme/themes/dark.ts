import { colors } from '../tokens/colors';
import { radius } from '../tokens/radius';
import { shadows } from '../tokens/shadows';
import { spacing } from '../tokens/spacing';
import { typography } from '../tokens/typography';

export const darkTheme = {
  colors: {
    background: colors.navy900,
    surface: colors.navy700,
    surfaceHigh: colors.navy600,
    surfaceVariant: colors.surfaceVariant,
    primary: colors.teal,
    secondary: colors.blue,
    tertiary: colors.emerald,

    text: colors.textPrimary,
    textSecondary: colors.textSecondary,

    border: colors.border,

    error: colors.error,

    white: colors.white,
    black: colors.black,
  },

  spacing,
  radius,
  typography,
  shadows,
} as const;