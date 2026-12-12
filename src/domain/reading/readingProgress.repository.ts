import type { ReadingProgress } from './reading.types';

export interface ReadingProgressRepository {
  getAll(): ReadingProgress[];

  getByMangaId(mangaId: string): ReadingProgress | null;

  getByMangaAndChapterId(
    mangaId: string,
    chapterId: string,
  ): ReadingProgress | null;

  save(progress: ReadingProgress): void;

  deleteByMangaId(mangaId: string): void;
}
