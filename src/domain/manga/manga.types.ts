export type MangaStatus =
  | 'ongoing'
  | 'completed'
  | 'hiatus';

export type MangaContentType =
  | 'manga'
  | 'manhwa'
  | 'manhua'
  | 'comic'
  | 'webtoon';

export interface MangaChapter {
  id: string;
  providerChapterId?: string;
  number: number;
  title?: string;
  publishedAt?: string;
  pages: number;
  isRead: boolean;
  isDownloaded: boolean;
}

export interface Manga {
  id: string;

  title: string;
  alternativeTitles?: string[];

  cover: string;

  author?: string;
  artist?: string;

  description?: string;

  rating?: number;

  genres: string[];

  status: MangaStatus;

  type: MangaContentType;

  chapters: MangaChapter[];

  sourceId: string;
}