export interface ChapterToolbarProps {
  chapterCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onJumpPress: () => void;
}