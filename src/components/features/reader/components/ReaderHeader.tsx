/* eslint-disable react-native/no-inline-styles */

import { Pressable, View } from 'react-native';
import MaterialIcon from '@react-native-vector-icons/material-design-icons';

import { Text } from '@/components/primitives/Text';

interface ReaderHeaderProps {
  mangaTitle: string;
  chapterNumber: number;
  chapterTitle?: string;
  onClose: () => void;
  textColor: string;
  secondaryTextColor: string;
  borderColor: string;
}

export function ReaderHeader({
  mangaTitle,
  chapterNumber,
  chapterTitle,
  onClose,
  textColor,
  secondaryTextColor,
  borderColor,
}: ReaderHeaderProps) {
  return (
    <View
      style={{
        height: 58,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: borderColor,
      }}
    >
      <Pressable
        onPress={onClose}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Close reader"
      >
        <MaterialIcon name="arrow-left" size={26} color={textColor} />
      </Pressable>

      <View style={{ flex: 1, marginLeft: 16 }}>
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
    </View>
  );
}
