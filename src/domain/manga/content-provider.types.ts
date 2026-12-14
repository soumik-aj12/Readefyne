
import type {
  Manga,
  MangaChapter,
  MangaContentType,
} from './manga.types';

/**
 * Common pagination parameters for provider requests.
 */
export interface PaginationParams {
  page: number;
  pageSize: number;
}

/**
 * Standard paginated response across all providers.
 */
export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  hasNextPage: boolean;
}

/**
 * Lightweight manga information used in search results
 * and catalogue listings.
 *
 * Does not include the complete chapter list.
 */
export type MangaSummary = Omit<Manga, 'chapters'> & {
  providerMangaId: string;
};

/**
 * Parameters used when searching across providers.
 */
export interface MangaSearchParams extends PaginationParams {
  query: string;
  genres?: string[];
  type?: MangaContentType;
}

/**
 * A page belonging to a chapter.
 *
 * The provider supplies the remote image URL.
 * The presentation layer converts it into a reader image.
 */
export type ContentImageSource =
  | {
      type: 'remote';
      uri: string;
    }
  | {
      type: 'local';
      assetKey: string;
    };

export interface ChapterPage {
  id: string;
  pageNumber: number;
  source: ContentImageSource;
  aspectRatio?: number;
}

/**
 * Contract every content provider must implement.
 */
export interface ContentProvider {
  readonly id: string;
  readonly name: string;

  searchManga(
    params: MangaSearchParams,
  ): Promise<PaginatedResult<MangaSummary>>;

  getMangaDetails(
    providerMangaId: string,
  ): Promise<MangaSummary | null>;

  getChapters(
    providerMangaId: string,
    pagination: PaginationParams,
  ): Promise<PaginatedResult<MangaChapter>>;

  getChapterPages(
    providerMangaId: string,
    providerChapterId: string,
  ): Promise<ChapterPage[]>;
}
