import type { ReaderPage } from '../types/reader.types';

export const mockChapterPages: ReaderPage[] = [
  {
    id: 'mock-page-1',
    pageNumber: 1,
    source: require('@assets/manga/page-01-portal.webp'),
    aspectRatio: 568 / 887,
  },
  {
    id: 'mock-page-2',
    pageNumber: 2,
    source: require('@assets/manga/page-02-guardian.webp'),
    aspectRatio: 563 / 887,
  },
  {
    id: 'mock-page-3',
    pageNumber: 3,
    source: require('@assets/manga/page-03-awakening.webp'),
    aspectRatio: 611 / 887,
  },
];

export function getMockChapterPages(
  _chapterId: string,
): ReaderPage[] {
  return mockChapterPages;
}