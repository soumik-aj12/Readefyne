/* eslint-disable @typescript-eslint/no-unused-vars */

import type {
  ContentProvider,
  MangaSearchParams,
  MangaSummary,
  PaginatedResult,
  PaginationParams,
  ChapterPage,
} from '@/domain/manga/content-provider.types';

import type { Manga } from '@/domain/manga/manga.types';

import { naruto, soloLeveling } from '@/domain/manga/manga.mock';
import { getMockChapterPages } from '../mocks/mockChapterPages';

const mockManga: Manga[] = [soloLeveling, naruto];

function paginate<T>(
  items: T[],
  pagination: PaginationParams,
): PaginatedResult<T> {
  const startIndex = (pagination.page - 1) * pagination.pageSize;
  const paginatedItems = items.slice(
    startIndex,
    startIndex + pagination.pageSize,
  );

  return {
    items: paginatedItems,
    page: pagination.page,
    pageSize: pagination.pageSize,
    hasNextPage: startIndex + pagination.pageSize < items.length,
  };
}

function toSummary(manga: Manga): MangaSummary {
  const { chapters: _chapters, ...summary } = manga;

  return {
    ...summary,
    providerMangaId: manga.id,
  };
}

export const mockContentProvider: ContentProvider = {
  id: 'mock',
  name: 'Mock Provider',

  async searchManga(params: MangaSearchParams) {
    const query = params.query.trim().toLowerCase();

    const filtered = mockManga.filter(manga => {
      const matchesQuery =
        query.length === 0 ||
        manga.title.toLowerCase().includes(query) ||
        manga.alternativeTitles?.some(title =>
          title.toLowerCase().includes(query),
        );

      const matchesType = !params.type || manga.type === params.type;

      const matchesGenres =
        !params.genres?.length ||
        params.genres.every(genre => manga.genres.includes(genre));

      return matchesQuery && matchesType && matchesGenres;
    });

    return paginate(filtered.map(toSummary), params);
  },

  async getMangaDetails(providerMangaId: string) {
    const manga = mockManga.find(item => item.id === providerMangaId);

    return manga ? toSummary(manga) : null;
  },

  async getChapters(providerMangaId: string, pagination: PaginationParams) {
    const manga = mockManga.find(item => item.id === providerMangaId);

    if (!manga) {
      return paginate([], pagination);
    }

    return paginate(manga.chapters, pagination);
  },

  async getChapterPages(
    providerMangaId: string,
    providerChapterId: string,
  ): Promise<ChapterPage[]> {
    const manga = mockManga.find(item => item.id === providerMangaId);

    if (!manga) {
      return [];
    }

    const chapterExists = manga.chapters.some(
      chapter => chapter.id === providerChapterId,
    );

    if (!chapterExists) {
      return [];
    }

    return getMockChapterPages(providerChapterId);
  },
};
