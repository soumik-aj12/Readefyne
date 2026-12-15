import type { MangaSummary } from '@/domain/manga/content-provider.types';
import type { ReadingProgress } from '@/domain/reading/reading.types';

export interface ContinueReadingItem {
  manga: MangaSummary;
  progress: ReadingProgress;
}