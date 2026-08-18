
import React, { memo } from 'react';
import {
  Text as RNText,
  TextProps,
  StyleSheet,
} from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

import type {
  TextAlign,
  TextColor,
  TypographyVariant,
} from './Text.types';

interface Props extends TextProps {
  variant?: TypographyVariant;
  color?: TextColor;
  align?: TextAlign;
}

export const Text = memo(function Text({
  variant = 'bodyLarge',
  color = 'primary',
  align = 'left',
  style,
  children,
  ...props
}: Props) {
  const { theme } = useTheme();

  const textColor = {
    primary: theme.colors.text,
    secondary: theme.colors.textSecondary,
    tertiary: theme.colors.tertiary,
    error: theme.colors.error,
  };

  return (
    <RNText
      {...props}
      style={[
        styles.base,
        theme.typography[variant],
        {
          color: textColor[color],
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
});

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});