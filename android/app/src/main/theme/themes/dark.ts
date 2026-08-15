import { palette } from '../tokens/colors';
import { radius } from '../tokens/radius';
import { shadows } from '../tokens/shadows';
import { spacing } from '../tokens/spacing';
import { typography } from '../tokens/typography';

export const darkTheme = {
  colors: {
    background: palette.navy900,
    surface: palette.navy700,
    surfaceHigh: palette.navy600,

    primary: palette.teal,
    secondary: palette.blue,
    tertiary: palette.emerald,

    text: palette.textPrimary,
    textSecondary: palette.textSecondary,

    border: palette.border,

    error: palette.error,

    white: palette.white,
    black: palette.black,
  },

  spacing,
  radius,
  typography,
  shadows,
} as const;