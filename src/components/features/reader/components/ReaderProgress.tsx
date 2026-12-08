/* eslint-disable react-native/no-inline-styles */

import { View } from 'react-native';

import { Text } from '@/components/primitives/Text';

interface ReaderProgressProps {
  currentPage: number;
  totalPages: number;
  progressPercentage: number;
  primaryColor: string;
  surfaceColor: string;
  secondaryTextColor: string;
}

export function ReaderProgress({
  currentPage,
  totalPages,
  progressPercentage,
  primaryColor,
  surfaceColor,
  secondaryTextColor,
}: ReaderProgressProps) {
  return (
    <View
      style={{
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: surfaceColor,
        gap: 8,
      }}
    >
      <View
        style={{
          height: 4,
          backgroundColor: surfaceColor,
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            width: `${progressPercentage}%`,
            height: '100%',
            backgroundColor: primaryColor,
            borderRadius: 4,
          }}
        />
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text variant="labelSmall">
          Page {currentPage} / {totalPages}
        </Text>

        <Text
          variant="labelSmall"
          style={{ color: secondaryTextColor }}
        >
          {progressPercentage}% completed
        </Text>
      </View>
    </View>
  );
}
