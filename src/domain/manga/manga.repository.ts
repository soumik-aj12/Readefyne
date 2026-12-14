import type { Manga, MangaChapter } from './manga.types';

import { naruto, soloLeveling } from './manga.mock';
import { ChapterPage, MangaSearchParams, MangaSummary, PaginatedResult, PaginationParams } from './content-provider.types';
export const mangaList: Manga[] = [
  soloLeveling,
  naruto,
];
export interface MangaRepository {
  search(
    params: MangaSearchParams,
    providerId?: string,
  ): Promise<PaginatedResult<MangaSummary>>;

  getById(id: string): Promise<Manga | null>;

  getDetails(
    manga: MangaSummary,
  ): Promise<MangaSummary | null>;

  getChapters(
    manga: MangaSummary,
    pagination: PaginationParams,
  ): Promise<PaginatedResult<MangaChapter>>;

  getChapterPages(
    manga: MangaSummary,
    chapter: MangaChapter,
  ): Promise<ChapterPage[]>;

  getAll(): Promise<Manga[]>;
}

export const mangaRepository: MangaRepository = {
  async getById(id) {
    return mangaList.find((manga) => manga.id === id) ?? null;
  },

  async getAll() {
    return mangaList;
  },
  search: function (params: MangaSearchParams, providerId?: string): Promise<PaginatedResult<MangaSummary>> {
    throw new Error('Function not implemented.');
  },
  getDetails: function (manga: MangaSummary): Promise<MangaSummary | null> {
    throw new Error('Function not implemented.');
  },
  getChapters: function (manga: MangaSummary, pagination: PaginationParams): Promise<PaginatedResult<MangaChapter>> {
    throw new Error('Function not implemented.');
  },
  getChapterPages: function (manga: MangaSummary, chapter: MangaChapter): Promise<ChapterPage[]> {
    throw new Error('Function not implemented.');
  }
};