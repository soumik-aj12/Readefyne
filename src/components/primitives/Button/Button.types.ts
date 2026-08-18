import { PressableProps } from 'react-native';

export type ButtonVariant =
  | 'filled'
  | 'outlined'
  | 'tonal'
  | 'text';

export type ButtonSize =
  | 'sm'
  | 'md'
  | 'lg';

export interface ButtonProps extends PressableProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}