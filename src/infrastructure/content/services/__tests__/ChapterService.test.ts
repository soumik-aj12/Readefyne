
import type { MangaSummary } from '@/domain/manga/content-provider.types';
import type { MangaChapter } from '@/domain/manga/manga.types';
import type { ContentMangaRepository } from '@/infrastructure/content/repositories/ContentMangaRepository';
import { ChapterService, CHAPTER_PAGE_SIZE } from '../ChapterService';

const manga = {
  id: 'naruto',
  sourceId: 'mock',
  providerMangaId: 'naruto',
} as MangaSummary;

function createChapter(number: number): MangaChapter {
  return {
    id: `naruto-${number}`,
    providerChapterId: `naruto-${number}`,
    number,
    pages: 20,
    isRead: false,
    isDownloaded: false,
  };
}

describe('ChapterService', () => {
  let repository: jest.Mocked<Pick<ContentMangaRepository, 'getChapters'>>;
  let service: ChapterService;

  beforeEach(() => {
    repository = {
      getChapters: jest.fn(),
    };

    service = new ChapterService(
      repository as unknown as ContentMangaRepository,
    );
  });

  it('loads the initial chapter page', async () => {
    const chapters = [createChapter(1), createChapter(2)];

    repository.getChapters.mockResolvedValue({
      items: chapters,
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
      hasNextPage: true,
    });

    const result = await service.getInitialChapters(manga);

    expect(result).toEqual(chapters);
    expect(repository.getChapters).toHaveBeenCalledWith(manga, {
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
    });
  });

  it('caches fetched chapters', async () => {
    repository.getChapters.mockResolvedValue({
      items: [createChapter(1)],
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
      hasNextPage: true,
    });

    await service.getInitialChapters(manga);
    await service.getInitialChapters(manga);

    expect(repository.getChapters).toHaveBeenCalledTimes(1);
  });

  it('loads the required pages for a chapter range', async () => {
    repository.getChapters
      .mockResolvedValueOnce({
        items: Array.from({ length: 100 }, (_, i) => createChapter(i + 1)),
        page: 1,
        pageSize: CHAPTER_PAGE_SIZE,
        hasNextPage: true,
      })
      .mockResolvedValueOnce({
        items: Array.from({ length: 100 }, (_, i) => createChapter(i + 101)),
        page: 2,
        pageSize: CHAPTER_PAGE_SIZE,
        hasNextPage: true,
      });

    const result = await service.getRange(manga, 120, 130);

    expect(result.map(chapter => chapter.number)).toEqual([
      120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130,
    ]);
    expect(repository.getChapters).toHaveBeenCalledTimes(2);
  });

  it('finds a chapter by its actual number', async () => {
    repository.getChapters.mockResolvedValue({
      items: [createChapter(1), createChapter(1.5), createChapter(3)],
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
      hasNextPage: false,
    });

    const result = await service.getChapterByNumber(manga, 1.5);

    expect(result?.id).toBe('naruto-1.5');
  });

  it('returns null when a chapter number does not exist', async () => {
    repository.getChapters.mockResolvedValue({
      items: [createChapter(1), createChapter(3)],
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
      hasNextPage: false,
    });

    const result = await service.getChapterByNumber(manga, 2);

    expect(result).toBeNull();
  });

  it('gets the next chapter using sequence, not number arithmetic', async () => {
    repository.getChapters.mockResolvedValue({
      items: [createChapter(1), createChapter(1.5), createChapter(3)],
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
      hasNextPage: false,
    });

    const next = await service.getAdjacentChapter(
      manga,
      createChapter(1),
      'next',
    );

    expect(next?.number).toBe(1.5);
  });

  it('returns null when there is no previous chapter', async () => {
    repository.getChapters.mockResolvedValue({
      items: [createChapter(1), createChapter(2)],
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
      hasNextPage: false,
    });

    const previous = await service.getAdjacentChapter(
      manga,
      createChapter(1),
      'previous',
    );

    expect(previous).toBeNull();
  });

  it('rejects chapters returned out of ascending order', async () => {
    repository.getChapters.mockResolvedValue({
      items: [createChapter(2), createChapter(1)],
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
      hasNextPage: false,
    });

    await expect(service.getInitialChapters(manga)).rejects.toThrow(
      'Provider returned chapters out of ascending order',
    );
  });

  it('clears the cache for a manga', async () => {
    repository.getChapters.mockResolvedValue({
      items: [createChapter(1)],
      page: 1,
      pageSize: CHAPTER_PAGE_SIZE,
      hasNextPage: true,
    });

    await service.getInitialChapters(manga);
    service.clearCache(manga);
    await service.getInitialChapters(manga);

    expect(repository.getChapters).toHaveBeenCalledTimes(2);
  });
});
