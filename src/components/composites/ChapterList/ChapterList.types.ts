import type { MangaChapter } from '@/domain/manga/manga.types';

export interface ChapterListProps {
  chapters: MangaChapter[];
  onChapterPress?: (chapter: MangaChapter) => void;
}