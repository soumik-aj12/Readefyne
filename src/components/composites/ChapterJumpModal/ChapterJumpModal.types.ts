export interface ChapterJumpModalProps {
  visible: boolean;
  chapterCount: number;
  value: string;
  onChangeText: (value: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}