import { useEffect, useState } from 'react';

import type { Manga } from '@/domain/manga/manga.types';

import { mangaRepository } from '@/domain/manga/manga.repository';

interface UseMangaResult {
  manga: Manga | null;
  loading: boolean;
  error: Error | null;
}

export function useManga(
  mangaId: string,
): UseMangaResult {
  const [manga, setManga] =
    useState<Manga | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadManga() {
      try {
        setLoading(true);

        const result =
          await mangaRepository.getById(
            mangaId,
          );

        if (!mounted) {
          return;
        }

        setManga(result);
      } catch (err) {
        if (!mounted) {
          return;
        }

        setError(
          err instanceof Error
            ? err
            : new Error(
                'Failed to load manga',
              ),
        );
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadManga();

    return () => {
      mounted = false;
    };
  }, [mangaId]);

  return {
    manga,
    loading,
    error,
  };
}