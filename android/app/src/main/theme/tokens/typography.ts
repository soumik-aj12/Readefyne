import { TextStyle } from 'react-native';

export const typography = {
  displayLarge: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: '700',
  },

  headlineLarge: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '600',
  },

  titleLarge: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
  },

  bodyLarge: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
  },

  bodyMedium: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },

  labelSmall: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
} satisfies Record<string, TextStyle>;