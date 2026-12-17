
import { act, renderHook, waitFor } from '@testing-library/react-native';

import type { MangaSummary } from '@/domain/manga/content-provider.types';
import type { MangaChapter } from '@/domain/manga/manga.types';
import { chapterService } from '@/infrastructure/content/services/ChapterService';
import { useChapters } from '../useChapters';

jest.mock('@/infrastructure/content/services/ChapterService', () => ({
  chapterService: {
    getInitialChapters: jest.fn(),
    getRange: jest.fn(),
    getChapterByNumber: jest.fn(),
    getAdjacentChapter: jest.fn(),
    clearCache: jest.fn(),
  },
}));

const mockedService = jest.mocked(chapterService);

const manga = {
  id: 'naruto',
  sourceId: 'mock',
  providerMangaId: 'naruto',
} as MangaSummary;

function createChapter(number: number): MangaChapter {
  return {
    id: `naruto-${number}`,
    providerChapterId: `naruto-${number}`,
    number,
    pages: 20,
    isRead: false,
    isDownloaded: false,
  };
}

describe('useChapters', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('loads initial chapters', async () => {
    const chapters = [createChapter(1), createChapter(2)];

    mockedService.getInitialChapters.mockResolvedValue(chapters);

    const { result } = await renderHook(() => useChapters(manga));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.chapters).toEqual(chapters);
    expect(result.current.error).toBeNull();
  });

  it('loads a range and updates the loaded chapter state', async () => {
    const initial = [createChapter(1)];
    const range = [createChapter(10), createChapter(11)];

    mockedService.getInitialChapters.mockResolvedValue(initial);
    mockedService.getRange.mockResolvedValue(range);
    mockedService.getInitialChapters
      .mockResolvedValueOnce(initial)
      .mockResolvedValueOnce([...initial, ...range]);

    const { result } = await renderHook(() => useChapters(manga));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    let loadedRange: MangaChapter[] = [];

    await act(async () => {
      loadedRange = await result.current.loadRange(10, 11);
    });

    expect(loadedRange).toEqual(range);
    expect(result.current.chapters.map(chapter => chapter.number)).toEqual([
      1, 10, 11,
    ]);
  });

  it('finds a chapter by number', async () => {
    const target = createChapter(50);

    mockedService.getInitialChapters.mockResolvedValue([]);
    mockedService.getChapterByNumber.mockResolvedValue(target);

    const { result } = await renderHook(() => useChapters(manga));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    let found: MangaChapter | null = null;

    await act(async () => {
      found = await result.current.findChapterByNumber(50);
    });

    expect(found).toEqual(target);
  });

  it('gets the adjacent chapter', async () => {
    const next = createChapter(1.5);

    mockedService.getInitialChapters.mockResolvedValue([createChapter(1)]);
    mockedService.getAdjacentChapter.mockResolvedValue(next);

    const { result } = await renderHook(() => useChapters(manga));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    let adjacent: MangaChapter | null = null;

    await act(async () => {
      adjacent = await result.current.getAdjacentChapter(
        createChapter(1),
        'next',
      );
    });

    expect(adjacent).toEqual(next);
  });

  it('exposes initial loading errors', async () => {
    mockedService.getInitialChapters.mockRejectedValue(
      new Error('Network unavailable'),
    );

    const { result } = await renderHook(() => useChapters(manga));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error?.message).toBe('Network unavailable');
  });

  it('does not load chapters when manga is null', async () => {
    const { result } = await renderHook(() => useChapters(null));

    expect(result.current.chapters).toEqual([]);
    expect(result.current.loading).toBe(false);
    expect(mockedService.getInitialChapters).not.toHaveBeenCalled();
  });
});
