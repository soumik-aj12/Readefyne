import type { MangaSummary } from '@/domain/manga/content-provider.types';
import type { MangaChapter } from '@/domain/manga/manga.types';
import { contentMangaRepository } from '@/infrastructure/content/repositories/ContentMangaRepository';

export const CHAPTER_PAGE_SIZE = 100;

type ChapterDirection = 'previous' | 'next';

interface ChapterCache {
  chapters: MangaChapter[];
  nextPage: number;
  hasNextPage: boolean;
  loading: Promise<void> | null;
}

export class ChapterService {
  private readonly cache = new Map<string, ChapterCache>();

  constructor(private readonly repository = contentMangaRepository) {}

  async getInitialChapters(manga: MangaSummary): Promise<MangaChapter[]> {
    const cache = this.getCache(manga);

    if (cache.chapters.length === 0 && cache.hasNextPage) {
      await this.fetchNextPage(manga, cache);
    }

    return [...cache.chapters];
  }

  async getRange(
    manga: MangaSummary,
    start: number,
    end: number,
  ): Promise<MangaChapter[]> {
    if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) {
      return [];
    }

    const cache = this.getCache(manga);

    await this.loadThroughNumber(manga, cache, end);

    return cache.chapters.filter(
      chapter => chapter.number >= start && chapter.number <= end,
    );
  }

  async getChapterByNumber(
    manga: MangaSummary,
    chapterNumber: number,
  ): Promise<MangaChapter | null> {
    if (!Number.isFinite(chapterNumber)) {
      return null;
    }

    const cache = this.getCache(manga);

    await this.loadThroughNumber(manga, cache, chapterNumber);

    return (
      cache.chapters.find(chapter => chapter.number === chapterNumber) ?? null
    );
  }

  async getAdjacentChapter(
    manga: MangaSummary,
    chapter: MangaChapter,
    direction: ChapterDirection,
  ): Promise<MangaChapter | null> {
    const cache = this.getCache(manga);

    while (
      !cache.chapters.some(item => item.id === chapter.id) &&
      cache.hasNextPage
    ) {
      await this.fetchNextPage(manga, cache);
    }

    const currentIndex = cache.chapters.findIndex(
      item => item.id === chapter.id,
    );

    if (currentIndex === -1) {
      return null;
    }

    if (direction === 'previous') {
      return cache.chapters[currentIndex - 1] ?? null;
    }

    if (currentIndex + 1 < cache.chapters.length) {
      return cache.chapters[currentIndex + 1] ?? null;
    }

    if (cache.hasNextPage) {
      await this.fetchNextPage(manga, cache);
      return cache.chapters[currentIndex + 1] ?? null;
    }

    return null;
  }

  clearCache(manga?: MangaSummary): void {
    if (manga) {
      this.cache.delete(this.getCacheKey(manga));
      return;
    }

    this.cache.clear();
  }

  private getCache(manga: MangaSummary): ChapterCache {
    const key = this.getCacheKey(manga);
    const existing = this.cache.get(key);

    if (existing) {
      return existing;
    }

    const created: ChapterCache = {
      chapters: [],
      nextPage: 1,
      hasNextPage: true,
      loading: null,
    };

    this.cache.set(key, created);
    return created;
  }

  private getCacheKey(manga: MangaSummary): string {
    return JSON.stringify([manga.sourceId, manga.providerMangaId]);
  }

  private async loadThroughNumber(
    manga: MangaSummary,
    cache: ChapterCache,
    targetNumber: number,
  ): Promise<void> {
    while (
      cache.hasNextPage &&
      (cache.chapters.length === 0 ||
        (cache.chapters[cache.chapters.length - 1]?.number ?? -Infinity) <
          targetNumber)
    ) {
      await this.fetchNextPage(manga, cache);
    }
  }

  private async fetchNextPage(
    manga: MangaSummary,
    cache: ChapterCache,
  ): Promise<void> {
    if (cache.loading) {
      await cache.loading;
      return;
    }

    if (!cache.hasNextPage) {
      return;
    }

    cache.loading = (async () => {
      const result = await this.repository.getChapters(manga, {
        page: cache.nextPage,
        pageSize: CHAPTER_PAGE_SIZE,
      });

      const previousLast = cache.chapters[cache.chapters.length - 1]?.number;

      let previousNumber = previousLast;

      for (const chapter of result.items) {
        if (previousNumber !== undefined && chapter.number < previousNumber) {
          throw new Error(
            `Provider returned chapters out of ascending order for manga "${manga.id}".`,
          );
        }

        previousNumber = chapter.number;
      }

      cache.chapters.push(...result.items);
      cache.nextPage = result.page + 1;
      cache.hasNextPage = result.hasNextPage;
    })();

    try {
      await cache.loading;
    } finally {
      cache.loading = null;
    }
  }
}

export const chapterService = new ChapterService();
