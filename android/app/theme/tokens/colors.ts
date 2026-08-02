export const colors = {
  background: '#0b1326',
  surface: '#171f33',
  surfaceHigh: '#222a3d',

  primary: '#38a3a5',
  secondary: '#144d70',
  tertiary: '#2ba878',

  text: '#dae2fd',
  textSecondary: '#bdc9c9',

  border: '#3d4949',

  error: '#ffb4ab',

  white: '#ffffff',
  black: '#000000',

  transparent: 'transparent',
} as const;

export type Colors = typeof colors;