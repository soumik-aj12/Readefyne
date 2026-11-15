export interface ChapterRange {
  id: string;
  start: number;
  end: number;
  label: string;
}

export const DEFAULT_CHAPTER_RANGE_SIZE = 20;

export const createChapterRanges = (chapterNumbers: number[],rangeSize = DEFAULT_CHAPTER_RANGE_SIZE): ChapterRange[] => {
  if (chapterNumbers.length === 0 || rangeSize <= 0) {
    return [];
  }

  const maxChapter = Math.max(...chapterNumbers);
  const ranges: ChapterRange[] = [];

  for (let start = 1; start <= maxChapter; start += rangeSize) {
    const end = Math.min(start + rangeSize - 1, maxChapter);

    // Don't create a range if it contains no chapters.
    const hasChapters = chapterNumbers.some(
      number => number >= start && number <= end,
    );

    if (!hasChapters) continue;

    ranges.push({
      id: `${start}-${end}`,
      start,
      end,
      label: `${start}–${end}`,
    });
  }

  return ranges;
};

export const getChapterRange = (
  chapterNumber: number,
  ranges: ChapterRange[],
): ChapterRange | undefined => {
  return ranges.find(
    range =>
      chapterNumber >= range.start &&
      chapterNumber <= range.end,
  );
};