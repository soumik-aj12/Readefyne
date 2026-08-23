import { PressableProps } from 'react-native';

export interface MangaCardProps
  extends Omit<PressableProps, 'children'> {
  title: string;
  cover: string;

  chapter?: string;
  rating?: number;

  progress?: number;

  width?: number;
}