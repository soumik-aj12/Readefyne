import { useCallback, useEffect, useRef } from 'react';
import { FlashList, FlashListRef } from '@shopify/flash-list';
import { Image, View, type ViewToken } from 'react-native';

import type { ReaderPage } from '../types/reader.types';

interface ReaderViewportProps {
  initialPage: number;
  pages: ReaderPage[];
  onPageChange: (pageNumber: number) => void;
}

const viewabilityConfig = {
  viewAreaCoveragePercentThreshold: 50,
};

export function ReaderViewport({
  initialPage,
  pages,
  onPageChange,
}: ReaderViewportProps) {
  const pendingRestorePage = useRef<number | null>(null);

  const handleViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken<ReaderPage>[] }) => {
      const visiblePages = viewableItems
        .filter(token => token.isViewable && token.index !== null)
        .sort((a, b) => a.index! - b.index!);

      if (visiblePages.length === 0) {
        return;
      }

      const pendingPage = pendingRestorePage.current;

      if (pendingPage !== null) {
        const restoredPageIsVisible = visiblePages.some(
          token => token.item.pageNumber === pendingPage,
        );

        if (!restoredPageIsVisible) {
          return;
        }

        pendingRestorePage.current = null;
        onPageChange(pendingPage);
        return;
      }
      const firstVisiblePage = visiblePages[0];

      if (!firstVisiblePage) {
        return;
      }

      onPageChange(firstVisiblePage.item.pageNumber);
      
    },
    [onPageChange],
  );

  const listRef = useRef<FlashListRef<ReaderPage>>(null);

  useEffect(() => {
    if (initialPage <= 1) {
      pendingRestorePage.current = null;
      return;
    }

    pendingRestorePage.current = initialPage;

    listRef.current?.scrollToIndex({
      index: initialPage - 1,
      animated: false,
    });
  }, [initialPage]);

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
      ItemSeparatorComponent={PageSeparator}
      ListFooterComponent={ReaderFooter}
      onViewableItemsChanged={handleViewableItemsChanged}
      viewabilityConfig={viewabilityConfig}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 8 }}
    />
  );
}
function PageSeparator() {
  return <View style={{ height: 6 }} />;
}

function ReaderFooter() {
  return <View style={{ height: 24 }} />;
}
