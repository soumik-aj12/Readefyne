import { useEffect, useState } from 'react';

import type { MangaSummary } from '@/domain/manga/content-provider.types';

import { contentMangaRepository } from '@/infrastructure/content/repositories/ContentMangaRepository';
interface UseMangaResult {
  manga: MangaSummary | null;
  loading: boolean;
  error: Error | null;
}

export function useManga(mangaId: string): UseMangaResult {
  const [manga, setManga] = useState<MangaSummary | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadManga() {
      try {
        setLoading(true);
        setError(null);

        const result = await contentMangaRepository.getById(mangaId);

        if (!mounted) {
          return;
        }

        setManga(result);
      } catch (err) {
        if (!mounted) {
          return;
        }

        setError(
          err instanceof Error ? err : new Error('Failed to load manga'),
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