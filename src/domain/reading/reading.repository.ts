import type { ReadingProgress } from './reading.types';

export interface ReadingProgressRepository {
  getByMangaId(mangaId: string): ReadingProgress | null;

  save(progress: ReadingProgress): void;

  deleteByMangaId(mangaId: string): void;
}