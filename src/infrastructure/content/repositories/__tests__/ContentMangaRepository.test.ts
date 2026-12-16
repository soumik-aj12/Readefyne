import type {
  ChapterPage,
  ContentProvider,
  MangaSearchParams,
  MangaSummary,
  PaginatedResult,
  PaginationParams,
} from '@/domain/manga/content-provider.types';
import type { MangaChapter } from '@/domain/manga/manga.types';

import { mockContentProvider } from '@/infrastructure/content/providers/MockContentProvider';
import { ContentMangaRepository } from '@/infrastructure/content/repositories/ContentMangaRepository';
import { ContentProviderRegistry } from '../../registry/ContentProviderRegistry';

function createSummary(providerMangaId: string): MangaSummary {
  return {
    id: providerMangaId,
    providerMangaId,
    title: 'External Manga',
    cover: 'https://example.com/cover.jpg',
    genres: ['Action'],
    status: 'ongoing',
    type: 'manga',
    sourceId: 'external',
  };
}

function createChapter(id: string, number: number): MangaChapter {
  return {
    id,
    number,
    pages: 20,
    isRead: false,
    isDownloaded: false,
  };
}

function createProvider(
  id: string,
  summary: MangaSummary,
  chapters: MangaChapter[] = [],
): ContentProvider {
  return {
    id,
    name: 'Test Provider',

    searchManga: jest.fn(
      async (
        params: MangaSearchParams,
      ): Promise<PaginatedResult<MangaSummary>> => ({
        items: [summary],
        page: params.page,
        pageSize: params.pageSize,
        hasNextPage: false,
      }),
    ),

    getMangaDetails: jest.fn(async () => summary),

    getChapters: jest.fn(
      async (
        _providerMangaId: string,
        pagination: PaginationParams,
      ): Promise<PaginatedResult<MangaChapter>> => {
        const startIndex = (pagination.page - 1) * pagination.pageSize;

        const items = chapters.slice(
          startIndex,
          startIndex + pagination.pageSize,
        );

        return {
          items,
          page: pagination.page,
          pageSize: pagination.pageSize,
          hasNextPage: startIndex + pagination.pageSize < chapters.length,
        };
      },
    ),

    getChapterPages: jest.fn(
      async (): Promise<ChapterPage[]> => [
        {
          id: 'page-1',
          pageNumber: 1,
          source: {
            type: 'remote',
            uri: 'https://example.com/page-1.jpg',
          },
        },
      ],
    ),
  };
}

describe('ContentMangaRepository', () => {
  describe('Mock Provider', () => {
    let registry: ContentProviderRegistry;
    let repository: ContentMangaRepository;

    beforeEach(() => {
      registry = new ContentProviderRegistry();
      repository = new ContentMangaRepository(registry);

      registry.register(mockContentProvider, {
        enabled: true,
        isDefault: true,
      });
    });

    it('returns Naruto and Solo Leveling in mock search', async () => {
      const result = await repository.search({
        query: '',
        page: 1,
        pageSize: 20,
      });

      const titles = result.items.map(item => item.title);

      expect(titles).toContain('Naruto');
      expect(titles).toContain('Solo Leveling');
    });

    it('preserves existing mock manga IDs', async () => {
      const result = await repository.search({
        query: '',
        page: 1,
        pageSize: 20,
      });

      const ids = result.items.map(item => item.id);

      expect(ids).toContain('naruto');
      expect(ids).toContain('solo-leveling');

      expect(ids).not.toContain('mock:naruto');
      expect(ids).not.toContain('mock:solo-leveling');
    });

    it('preserves existing mock chapter IDs', async () => {
      const manga = {
        id: 'naruto',
        providerMangaId: 'naruto',
        sourceId: 'mock',
        title: 'Naruto',
        cover: '',
        genres: [],
        status: 'ongoing' as const,
        type: 'manga' as const,
      };

      const result = await repository.getChapters(manga, {
        page: 1,
        pageSize: 5,
      });

      expect(result.items[0]?.id).toBe('naruto-1');
    });

    it('returns manga details without loading chapters', async () => {
      const manga = await repository.getById('naruto');

      expect(manga).not.toBeNull();
      expect(manga?.id).toBe('naruto');
      expect(manga?.providerMangaId).toBe('naruto');
      expect(manga).not.toHaveProperty('chapters');
    });
  });

  describe('External Provider', () => {
    let registry: ContentProviderRegistry;
    let repository: ContentMangaRepository;
    let provider: ContentProvider;
    let summary: MangaSummary;
    let chapters: MangaChapter[];

    beforeEach(() => {
      registry = new ContentProviderRegistry();
      repository = new ContentMangaRepository(registry);

      summary = createSummary('manga-42');

      chapters = [
        createChapter('chapter-1', 1),
        createChapter('chapter-2', 2),
        createChapter('chapter-3', 3),
      ];

      provider = createProvider('external', summary, chapters);

      registry.register(mockContentProvider, {
        enabled: true,
        isDefault: true,
      });

      registry.register(provider, {
        enabled: true,
      });
    });

    it('namespaces external manga IDs', async () => {
      const result = await repository.search({
        query: '',
        page: 1,
        pageSize: 10,
      });

      const externalManga = result.items.find(
        item => item.sourceId === 'external',
      );

      expect(externalManga?.id).toBe('external:manga-42');
      expect(externalManga?.providerMangaId).toBe('manga-42');
    });

    it('namespaces external chapter IDs', async () => {
      const manga = await repository.getById('external:manga-42');

      expect(manga).not.toBeNull();

      if (!manga) {
        throw new Error('Expected manga details');
      }

      const result = await repository.getChapters(manga, {
        page: 1,
        pageSize: 10,
      });

      expect(result.items.map(chapter => chapter.id)).toEqual([
        'external:chapter-1',
        'external:chapter-2',
        'external:chapter-3',
      ]);

      expect(result.items[0]?.providerChapterId).toBe('chapter-1');
    });

    it('routes manga detail requests using provider-native IDs', async () => {
      await repository.getById('external:manga-42');

      expect(provider.getMangaDetails).toHaveBeenCalledWith('manga-42');
    });

    it('routes chapter requests using provider-native manga IDs', async () => {
      const manga = await repository.getById('external:manga-42');

      if (!manga) {
        throw new Error('Expected manga details');
      }

      await repository.getChapters(manga, {
        page: 2,
        pageSize: 10,
      });

      expect(provider.getChapters).toHaveBeenCalledWith('manga-42', {
        page: 2,
        pageSize: 10,
      });
    });

    it('preserves pagination metadata', async () => {
      const manga = await repository.getById('external:manga-42');

      if (!manga) {
        throw new Error('Expected manga details');
      }

      const result = await repository.getChapters(manga, {
        page: 1,
        pageSize: 2,
      });

      expect(result.page).toBe(1);
      expect(result.pageSize).toBe(2);
      expect(result.items).toHaveLength(2);
      expect(result.hasNextPage).toBe(true);
    });

    it('routes chapter page requests using provider-native IDs', async () => {
      const manga = await repository.getById('external:manga-42');

      if (!manga) {
        throw new Error('Expected manga details');
      }

      const result = await repository.getChapters(manga, {
        page: 1,
        pageSize: 1,
      });

      const chapter = result.items[0];

      if (!chapter) {
        throw new Error('Expected chapter');
      }

      const pages = await repository.getChapterPages(manga, chapter);

      expect(provider.getChapterPages).toHaveBeenCalledWith(
        'manga-42',
        'chapter-1',
      );

      expect(pages).toHaveLength(1);
    });

    it('returns null when manga details are not found', async () => {
      jest.mocked(provider.getMangaDetails).mockResolvedValueOnce(null);

      const result = await repository.getById('external:missing');

      expect(result).toBeNull();
    });

    it('does not call a disabled provider', async () => {
      registry.setEnabled('external', false);

      const result = await repository.getById('external:manga-42');

      expect(result).toBeNull();
      expect(provider.getMangaDetails).not.toHaveBeenCalled();
    });

    it('returns an empty page when searching a disabled provider', async () => {
      registry.setEnabled('external', false);

      const result = await repository.search(
        {
          query: '',
          page: 1,
          pageSize: 10,
        },
        'external',
      );

      expect(result.items).toEqual([]);
      expect(provider.searchManga).not.toHaveBeenCalled();
    });

    it('propagates detail request failures', async () => {
      jest
        .mocked(provider.getMangaDetails)
        .mockRejectedValueOnce(new Error('Provider unavailable'));

      await expect(repository.getById('external:manga-42')).rejects.toThrow(
        'Provider unavailable',
      );
    });

    it('keeps search usable when a provider fails', async () => {
      jest
        .mocked(provider.searchManga)
        .mockRejectedValueOnce(new Error('Provider unavailable'));

      const result = await repository.search({
        query: '',
        page: 1,
        pageSize: 10,
      });

      expect(result.items.length).toBeGreaterThan(0);

      expect(result.items.every(item => item.sourceId === 'mock')).toBe(true);

      expect(result.items.some(item => item.sourceId === 'external')).toBe(
        false,
      );
    });
  });
});
