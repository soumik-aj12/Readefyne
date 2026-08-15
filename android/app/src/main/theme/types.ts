import { palette } from './tokens/colors';
import { spacing } from './tokens/spacing';
import { typography } from './tokens/typography';
import { radius } from './tokens/radius';
import { shadows } from './tokens/shadows';

export interface Theme {
  colors: typeof palette;
  spacing: typeof spacing;
  typography: typeof typography;
  radius: typeof radius;
  shadows: typeof shadows;
}