import { PressableProps, ViewProps } from 'react-native';

export type CardVariant =
  | 'filled'
  | 'outlined'
  | 'elevated';

export type CardPadding =
  | 'none'
  | 'sm'
  | 'md'
  | 'lg';

type BaseCardProps = {
  variant?: CardVariant;
  padding?: CardPadding;
  fullWidth?: boolean;
  children: React.ReactNode;
};

export type StaticCardProps = BaseCardProps &
  ViewProps & {
    pressable?: false;
  };

export type PressableCardProps = BaseCardProps &
  PressableProps & {
    pressable: true;
  };

export type CardProps =
  | StaticCardProps
  | PressableCardProps;