import { useCallback, useMemo, useState } from 'react';

import type { ReadingProgress } from '@/domain/reading/reading.types';

interface UseReaderProgressProps {
  mangaId: string;
  chapterId: string;
  chapterNumber: number;
  totalPages: number;
}

export function useReaderProgress({ mangaId, chapterId, chapterNumber, totalPages }: UseReaderProgressProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const progress = useMemo<ReadingProgress>(
    () => ({
      mangaId,
      chapterId,
      chapterNumber,
      pageNumber: currentPage,
      totalPages,
      progress: totalPages > 0 ? currentPage / totalPages : 0,
      lastReadAt: new Date().toISOString(),
    }),
    [mangaId, chapterId, chapterNumber, currentPage, totalPages],
  );

  const handlePageChange = useCallback(
    (pageNumber: number) => {
      setCurrentPage(Math.max(1, Math.min(pageNumber, totalPages)));
    },
    [totalPages],
  );

  return {
    currentPage,
    progress,
    progressPercentage: Math.round(progress.progress * 100),
    handlePageChange,
  };
}
