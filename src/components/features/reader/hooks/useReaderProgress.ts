import { useCallback, useEffect, useMemo, useState } from 'react';

import type { ReadingProgress } from '@/domain/reading/reading.types';
import { readingProgressRepository } from '@/infrastructure/database/repositories/SQLiteReadingProgressRepository';

interface UseReaderProgressProps {
  mangaId: string;
  chapterId: string;
  chapterNumber: number;
  totalPages: number;
  enabled: boolean;
}

export function useReaderProgress({
  mangaId,
  chapterId,
  chapterNumber,
  totalPages,
  enabled,
}: UseReaderProgressProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  const progressKey = `${mangaId}:${chapterId}`;
  const isLoaded = enabled && loadedKey === progressKey;

  // Load the saved position when this manga/chapter opens.
  useEffect(() => {
    if (!enabled) {
      return;
    }

    try {
      const saved = readingProgressRepository.getByMangaAndChapterId(mangaId, chapterId);

      //const savedPage = saved?.chapterId === chapterId ? saved.pageNumber ?? 1 : 1;
      const savedPage = saved?.pageNumber ?? 1;
      
      setCurrentPage(Math.max(1, Math.min(savedPage, totalPages)));

      setLoadedKey(progressKey);
    } catch (error) {
      console.error('Failed to load reading progress:', error);
      setCurrentPage(1);
      setLoadedKey(progressKey);
    }
  }, [mangaId, chapterId, totalPages, enabled, progressKey]);

  const handlePageChange = useCallback(
    (pageNumber: number) => {
      setCurrentPage(Math.max(1, Math.min(pageNumber, totalPages)));
    },
    [totalPages],
  );

  const progress = useMemo<ReadingProgress>(
    () => ({
      mangaId,
      chapterId,
      chapterNumber,
      pageNumber: currentPage,
      totalPages,
      progress: totalPages > 0 ? currentPage / totalPages : 0,
    }),
    [mangaId, chapterId, chapterNumber, currentPage, totalPages],
  );

  // Persist only after the initial database read has completed.
  useEffect(() => {
    if (!enabled || !isLoaded || totalPages <= 0) {
      return;
    }

    try {
      readingProgressRepository.save({
        ...progress,
        lastReadAt: new Date().toISOString(),
      });
    } catch (error) {
      console.error('Failed to save reading progress:', error);
    }
  }, [isLoaded, progress, totalPages, enabled]);

  return {
    currentPage,
    progress,
    progressPercentage: Math.round(progress.progress * 100),
    handlePageChange,
    isLoaded,
  };
}
