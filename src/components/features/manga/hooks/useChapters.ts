
import { useCallback, useEffect, useRef, useState } from 'react';

import type { MangaSummary } from '@/domain/manga/content-provider.types';
import type { MangaChapter } from '@/domain/manga/manga.types';
import { chapterService } from '@/infrastructure/content/services/ChapterService';

interface UseChaptersResult {
  chapters: MangaChapter[];
  loading: boolean;
  loadingMore: boolean;
  error: Error | null;
  loadRange: (start: number, end: number) => Promise<MangaChapter[]>;
  findChapterByNumber: (number: number) => Promise<MangaChapter | null>;
  getAdjacentChapter: (
    chapter: MangaChapter,
    direction: 'previous' | 'next',
  ) => Promise<MangaChapter | null>;
  refresh: () => Promise<void>;
}

function mergeChapters(
  current: MangaChapter[],
  incoming: MangaChapter[],
): MangaChapter[] {
  const chaptersById = new Map<string, MangaChapter>();

  for (const chapter of [...current, ...incoming]) {
    chaptersById.set(chapter.id, chapter);
  }

  return [...chaptersById.values()].sort(
    (a, b) => a.number - b.number,
  );
}

export function useChapters(
  manga: MangaSummary | null,
): UseChaptersResult {
  const [chapters, setChapters] = useState<MangaChapter[]>([]);
  const [loading, setLoading] = useState(Boolean(manga));
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // Invalidates requests belonging to a previous manga or an unmounted hook.
  const requestIdRef = useRef(0);

  const syncCachedChapters = useCallback(
    async (requestId: number): Promise<MangaChapter[]> => {
      if (!manga) {
        return [];
      }

      const cached = await chapterService.getInitialChapters(manga);

      if (requestIdRef.current === requestId) {
        setChapters(current => mergeChapters(current, cached));
      }

      return cached;
    },
    [manga],
  );

  const loadInitial = useCallback(async (): Promise<void> => {
    if (!manga) {
      setChapters([]);
      setLoading(false);
      return;
    }

    const requestId = requestIdRef.current;

    try {
      setLoading(true);
      setError(null);

      const result = await chapterService.getInitialChapters(manga);

      if (requestIdRef.current === requestId) {
        setChapters(result);
      }
    } catch (err) {
      if (requestIdRef.current === requestId) {
        setError(
          err instanceof Error ? err : new Error('Failed to load chapters'),
        );
      }
    } finally {
      if (requestIdRef.current === requestId) {
        setLoading(false);
      }
    }
  }, [manga]);

  useEffect(() => {
    requestIdRef.current += 1;

    setChapters([]);
    setError(null);
    setLoading(Boolean(manga));
    setLoadingMore(false);

    if (manga) {
      void loadInitial();
    }

    return () => {
      requestIdRef.current += 1;
    };
  }, [manga, loadInitial]);

  const loadRange = useCallback(
    async (start: number, end: number): Promise<MangaChapter[]> => {
      if (!manga) {
        return [];
      }

      const requestId = requestIdRef.current;

      try {
        setLoadingMore(true);
        setError(null);

        const result = await chapterService.getRange(manga, start, end);

        if (requestIdRef.current !== requestId) {
          return [];
        }

        await syncCachedChapters(requestId);

        return result;
      } catch (err) {
        if (requestIdRef.current === requestId) {
          setError(
            err instanceof Error ? err : new Error('Failed to load chapter range'),
          );
        }

        return [];
      } finally {
        if (requestIdRef.current === requestId) {
          setLoadingMore(false);
        }
      }
    },
    [manga, syncCachedChapters],
  );

  const findChapterByNumber = useCallback(
    async (number: number): Promise<MangaChapter | null> => {
      if (!manga) {
        return null;
      }

      const requestId = requestIdRef.current;

      try {
        setLoadingMore(true);
        setError(null);

        const result = await chapterService.getChapterByNumber(manga, number);

        if (requestIdRef.current !== requestId) {
          return null;
        }

        await syncCachedChapters(requestId);

        return result;
      } catch (err) {
        if (requestIdRef.current === requestId) {
          setError(
            err instanceof Error ? err : new Error('Failed to find chapter'),
          );
        }

        return null;
      } finally {
        if (requestIdRef.current === requestId) {
          setLoadingMore(false);
        }
      }
    },
    [manga, syncCachedChapters],
  );

  const getAdjacentChapter = useCallback(
    async (
      chapter: MangaChapter,
      direction: 'previous' | 'next',
    ): Promise<MangaChapter | null> => {
      if (!manga) {
        return null;
      }

      const requestId = requestIdRef.current;

      try {
        setLoadingMore(true);
        setError(null);

        const result = await chapterService.getAdjacentChapter(
          manga,
          chapter,
          direction,
        );

        if (requestIdRef.current !== requestId) {
          return null;
        }

        await syncCachedChapters(requestId);

        return result;
      } catch (err) {
        if (requestIdRef.current === requestId) {
          setError(
            err instanceof Error
              ? err
              : new Error('Failed to load adjacent chapter'),
          );
        }

        return null;
      } finally {
        if (requestIdRef.current === requestId) {
          setLoadingMore(false);
        }
      }
    },
    [manga, syncCachedChapters],
  );

  const refresh = useCallback(async (): Promise<void> => {
    if (!manga) {
      return;
    }

    chapterService.clearCache(manga);
    setChapters([]);
    await loadInitial();
  }, [manga, loadInitial]);

  return {
    chapters,
    loading,
    loadingMore,
    error,
    loadRange,
    findChapterByNumber,
    getAdjacentChapter,
    refresh,
  };
}
