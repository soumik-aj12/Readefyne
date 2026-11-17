import { useCallback } from 'react';
import { FlashList } from '@shopify/flash-list';
import { Image, View, type ViewToken } from 'react-native';

import type { ReaderPage } from '../types/reader.types';

interface ReaderViewportProps {
  pages: ReaderPage[];
  onPageChange: (pageNumber: number) => void;
}

const viewabilityConfig = {
  viewAreaCoveragePercentThreshold: 50,
};

export function ReaderViewport({ pages, onPageChange }: ReaderViewportProps) {
  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken<ReaderPage>[] }) => {
      const visiblePages = viewableItems
        .filter(token => token.isViewable && token.index !== null)
        .sort((a, b) => a.index! - b.index!);

      const firstVisiblePage = visiblePages[0];

      if (firstVisiblePage) {
        onPageChange(firstVisiblePage.item.pageNumber);
      }
    },
    [onPageChange],
  );

  return (
    <FlashList<ReaderPage>
      style={{ flex: 1 }}
      data={pages}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <Image
          source={item.source}
          resizeMode="contain"
          accessibilityLabel={`Page ${item.pageNumber}`}
          style={{
            width: '100%',
            aspectRatio: item.aspectRatio,
            backgroundColor: '#050A14',
          }}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: 6 }} />}
      ListFooterComponent={() => <View style={{ height: 24 }} />}
      onViewableItemsChanged={handleViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 8 }}
    />
  );
}
