export interface ReadingProgress {
  mangaId: string;
  chapterId: string;
  chapterNumber: number;

  pageNumber?: number;
  totalPages?: number;

  progress: number;
  lastReadAt?: string;
}