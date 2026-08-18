
import { typography } from '@/theme';

export type TypographyVariant =
  keyof typeof typography;

export type TextColor =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'error';

export type TextAlign =
  | 'left'
  | 'center'
  | 'right';