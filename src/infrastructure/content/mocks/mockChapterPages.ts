import type { ChapterPage } from '@/domain/manga/content-provider.types';

export const mockChapterPages: ChapterPage[] = [
  {
    id: 'mock-page-1',
    pageNumber: 1,
    source: {
      type: 'local',
      assetKey: 'page-01-portal',
    },
    aspectRatio: 568 / 887,
  },
  {
    id: 'mock-page-2',
    pageNumber: 2,
    source: {
      type: 'local',
      assetKey: 'page-02-guardian',
    },
    aspectRatio: 563 / 887,
  },
  {
    id: 'mock-page-3',
    pageNumber: 3,
    source: {
      type: 'local',
      assetKey: 'page-03-awakening',
    },
    aspectRatio: 611 / 887,
  },
];

export function getMockChapterPages(
  _chapterId: string,
): ChapterPage[] {
  return mockChapterPages;
}