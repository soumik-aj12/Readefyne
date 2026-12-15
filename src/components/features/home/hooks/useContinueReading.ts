import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import type { ContinueReadingItem } from '../Home.types';

import { contentMangaRepository } from '@/infrastructure/content/repositories/ContentMangaRepository';
import { readingProgressRepository } from '@/infrastructure/database/repositories/SQLiteReadingProgressRepository';

export function useContinueReading() {
  const [items, setItems] = useState<ContinueReadingItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadContinueReading = useCallback(async () => {
    setLoading(true);

    try {
      const savedProgress = readingProgressRepository.getAll();

      const seenManga = new Set<string>();

      const latestProgress = savedProgress.filter(progress => {
        if (seenManga.has(progress.mangaId)) {
          return false;
        }

        seenManga.add(progress.mangaId);
        return true;
      });

      const mangaIds = latestProgress.map(progress => progress.mangaId);

      const mangaList = await contentMangaRepository.getByIds(mangaIds);

      const mangaMap = new Map(
        mangaList.map(manga => [manga.id, manga]),
      );

      const continueItems = latestProgress.flatMap(progress => {
        const manga = mangaMap.get(progress.mangaId);

        if (!manga) {
          return [];
        }

        return [{ manga, progress }];
      });

      setItems(continueItems);
    } catch (error) {
      console.error('Failed to load continue reading:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadContinueReading();
    }, [loadContinueReading]),
  );

  return {
    items,
    loading,
    refresh: loadContinueReading,
  };
}