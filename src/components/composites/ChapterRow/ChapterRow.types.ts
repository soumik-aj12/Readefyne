import type { MangaChapter } from '@/domain/manga/manga.types';

export interface ChapterRowProps {
  chapter: MangaChapter;
  onPress?: (chapter: MangaChapter) => void;
}