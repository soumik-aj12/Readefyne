import type { ImageSourcePropType } from 'react-native';

export interface ReaderPage {
  id: string;
  pageNumber: number;
  source: ImageSourcePropType;
  aspectRatio: number;
}