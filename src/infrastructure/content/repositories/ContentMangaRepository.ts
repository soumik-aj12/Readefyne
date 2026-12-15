import type {
  ChapterPage,
  ContentProvider,
  MangaSearchParams,
  MangaSummary,
  PaginatedResult,
  PaginationParams,
} from '@/domain/manga/content-provider.types';

import type { Manga, MangaChapter } from '@/domain/manga/manga.types';
import {
  ContentProviderRegistry,
  contentProviderRegistry,
} from '../registry/ContentProviderRegistry';

// Existing mock IDs are deliberately preserved.
// External IDs are namespaced to prevent collisions.
function createMangaId(providerId: string, providerMangaId: string): string {
  return providerId === 'mock'
    ? providerMangaId
    : `${providerId}:${providerMangaId}`;
}

function createChapterId(
  providerId: string,
  providerChapterId: string,
): string {
  return providerId === 'mock'
    ? providerChapterId
    : `${providerId}:${providerChapterId}`;
}

function resolveProviderReference(
  id: string,
): { providerId: string; providerMangaId: string } | null {
  const separatorIndex = id.indexOf(':');

  if (separatorIndex === -1) {
    // Legacy IDs belong to the original mock catalogue.
    return {
      providerId: 'mock',
      providerMangaId: id,
    };
  }

  return {
    providerId: id.slice(0, separatorIndex),
    providerMangaId: id.slice(separatorIndex + 1),
  };
}

function normalizeSummary(
  provider: ContentProvider,
  summary: MangaSummary,
): MangaSummary {
  return {
    ...summary,
    id: createMangaId(provider.id, summary.providerMangaId),
    sourceId: provider.id,
  };
}

function normalizeChapters(
  provider: ContentProvider,
  chapters: MangaChapter[],
): MangaChapter[] {
  return chapters.map(chapter => {
    const providerChapterId = chapter.providerChapterId ?? chapter.id;

    return {
      ...chapter,
      id: createChapterId(provider.id, providerChapterId),
      providerChapterId,
    };
  });
}

function emptyPage<T>(pagination: PaginationParams): PaginatedResult<T> {
  return {
    items: [],
    page: pagination.page,
    pageSize: pagination.pageSize,
    hasNextPage: false,
  };
}

export class ContentMangaRepository {
  constructor(
    private readonly registry: ContentProviderRegistry = contentProviderRegistry,
  ) {}
  async search(
    params: MangaSearchParams,
    providerId?: string,
  ): Promise<PaginatedResult<MangaSummary>> {
    const providers: ContentProvider[] = providerId
      ? [this.getEnabledProvider(providerId)].filter(
          (provider): provider is ContentProvider => provider !== null,
        )
      : this.registry.getEnabled();

    if (providers.length === 0) {
      return emptyPage<MangaSummary>(params);
    }

    type ProviderSearchResult = {
      provider: ContentProvider;
      result: PaginatedResult<MangaSummary>;
    };

    const results: PromiseSettledResult<ProviderSearchResult>[] =
      await Promise.allSettled(
        providers.map(async (provider): Promise<ProviderSearchResult> => {
          const result = await provider.searchManga(params);

          return {
            provider,
            result,
          };
        }),
      );

    const successful: ProviderSearchResult[] = [];

    for (const outcome of results) {
      if (outcome.status === 'fulfilled') {
        successful.push(outcome.value);
      }
    }

    return {
      items: successful.flatMap(({ provider, result }): MangaSummary[] =>
        result.items.map(
          (item): MangaSummary => normalizeSummary(provider, item),
        ),
      ),
      page: params.page,
      pageSize: params.pageSize,
      hasNextPage: successful.some(({ result }) => result.hasNextPage),
    };
  }

  async getById(id: string): Promise<Manga | null> {
    const reference = resolveProviderReference(id);

    if (!reference) {
      return null;
    }

    const provider = this.getEnabledProvider(reference.providerId);

    if (!provider) {
      return null;
    }

    const summary = await provider.getMangaDetails(reference.providerMangaId);

    if (!summary) {
      return null;
    }

    // Compatibility bridge for the existing Manga model.
    // The full chapter list is loaded here because existing
    // consumers currently expect Manga.chapters.
    const chapters: MangaChapter[] = [];
    const pageSize = 100;
    let page = 1;
    let hasNextPage = true;

    while (hasNextPage) {
      const result = await provider.getChapters(reference.providerMangaId, {
        page,
        pageSize,
      });

      chapters.push(...normalizeChapters(provider, result.items));
      hasNextPage = result.hasNextPage;
      page += 1;
    }

    return {
      ...normalizeSummary(provider, summary),
      chapters,
    };
  }

  async getDetails(manga: MangaSummary): Promise<MangaSummary | null> {
    const provider = this.getEnabledProvider(manga.sourceId);

    if (!provider) {
      return null;
    }

    const result = await provider.getMangaDetails(manga.providerMangaId);

    return result ? normalizeSummary(provider, result) : null;
  }

  async getChapters(
    manga: MangaSummary,
    pagination: PaginationParams,
  ): Promise<PaginatedResult<MangaChapter>> {
    const provider = this.getEnabledProvider(manga.sourceId);

    if (!provider) {
      return emptyPage(pagination);
    }

    const result = await provider.getChapters(
      manga.providerMangaId,
      pagination,
    );

    return {
      ...result,
      items: normalizeChapters(provider, result.items),
    };
  }

  async getChapterPages(
    manga: MangaSummary,
    chapter: MangaChapter,
  ): Promise<ChapterPage[]> {
    const provider = this.getEnabledProvider(manga.sourceId);

    if (!provider) {
      return [];
    }

    const providerChapterId = chapter.providerChapterId ?? chapter.id;

    return provider.getChapterPages(manga.providerMangaId, providerChapterId);
  }

  async getAll(): Promise<Manga[]> {
    const result = await this.search({
      query: '',
      page: 1,
      pageSize: 1000,
    });

    // Temporary compatibility for existing catalogue consumers.
    // Chapter lists are loaded separately through getChapters().
    return result.items.map(summary => ({
      ...summary,
      chapters: [],
    }));
  }

  private getEnabledProvider(providerId: string): ContentProvider | null {
    if (!this.registry.isEnabled(providerId)) {
      return null;
    }

    return this.registry.getById(providerId);
  }

  async getByIds(ids: string[]): Promise<MangaSummary[]> {
  const uniqueIds = [...new Set(ids)];

  const results = await Promise.all(
    uniqueIds.map(async id => {
      try {
        const reference = resolveProviderReference(id);

        if (!reference) {
          return null;
        }

        const provider = this.getEnabledProvider(reference.providerId);

        if (!provider) {
          return null;
        }

        const summary = await provider.getMangaDetails(
          reference.providerMangaId,
        );

        return summary
          ? normalizeSummary(provider, summary)
          : null;
      } catch {
        return null;
      }
    }),
  );

  return results.filter(
    (item): item is MangaSummary => item !== null,
  );
}
}

export const contentMangaRepository = new ContentMangaRepository();
