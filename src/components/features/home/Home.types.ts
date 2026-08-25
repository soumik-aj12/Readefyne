import type { Manga } from '@/domain/manga/manga.types';
import type { ReadingProgress } from '@/domain/reading/reading.types';

export interface ContinueReadingItem {
  manga: Manga;
  progress: ReadingProgress;
}