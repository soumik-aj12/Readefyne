export interface ReadingProgress {
  mangaId: string;

  chapterId: string;

  chapterNumber: number;

  progress: number;

  lastReadAt?: string;
}