/* eslint-disable react-native/no-inline-styles */

import { Pressable, View } from 'react-native';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import { Text } from '@/components/primitives/Text';

interface ReaderHeaderProps {
  mangaTitle: string;
  chapterNumber: number;
  chapterTitle?: string;
  onClose: () => void;

  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;

  textColor: string;
  secondaryTextColor: string;
  borderColor: string;
}

export function ReaderHeader({
  mangaTitle,
  chapterNumber,
  chapterTitle,
  onClose,
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
  textColor,
  secondaryTextColor,
  borderColor,
}: ReaderHeaderProps) {
  return (
    <View
      style={{
        minHeight: 58,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: borderColor,
      }}
    >
      {/* Close reader */}
      <Pressable
        onPress={onClose}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Close reader"
      >
        <MaterialIcon name="arrow-left" size={26} color={textColor} />
      </Pressable>

      {/* Manga and chapter information */}
      <View style={{ flex: 1, marginLeft: 12, marginRight: 8 }}>
        <Text variant="titleMedium" numberOfLines={1}>
          {mangaTitle}
        </Text>

        <Text
          variant="bodySmall"
          style={{ color: secondaryTextColor }}
          numberOfLines={1}
        >
          Chapter {chapterNumber}
          {chapterTitle ? ` · ${chapterTitle}` : ''}
        </Text>
      </View>

      {/* Previous chapter */}
      <Pressable
        onPress={onPrevious}
        disabled={!canGoPrevious}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Previous chapter"
        accessibilityState={{ disabled: !canGoPrevious }}
        style={{ padding: 6, opacity: canGoPrevious ? 1 : 0.3 }}
      >
        <MaterialIcon
          name="chevron-left"
          size={28}
          color={textColor}
        />
      </Pressable>

      {/* Next chapter */}
      <Pressable
        onPress={onNext}
        disabled={!canGoNext}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Next chapter"
        accessibilityState={{ disabled: !canGoNext }}
        style={{ padding: 6, opacity: canGoNext ? 1 : 0.3 }}
      >
        <MaterialIcon
          name="chevron-right"
          size={28}
          color={textColor}
        />
      </Pressable>
    </View>
  );
}