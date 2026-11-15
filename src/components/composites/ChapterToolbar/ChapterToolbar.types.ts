import type { ChapterRange } from '@/components/features/manga/utils/chapterRange.utils';

export interface ChapterToolbarProps {
  chapterCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onJumpPress: () => void;
  ranges: ChapterRange[];
  selectedRangeId: string | null;
  onRangeChange: (range: ChapterRange) => void;
}