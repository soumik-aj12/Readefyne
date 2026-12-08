/* eslint-disable react-native/no-inline-styles */
import { useCallback, useEffect, useRef, useState } from 'react';
import { FlashList, FlashListRef } from '@shopify/flash-list';
import { Image, Pressable, View, type ViewToken } from 'react-native';

import type { ReaderPage } from '../types/reader.types';

interface ReaderViewportProps {
  initialPage: number;
  pages: ReaderPage[];
  onPageChange: (pageNumber: number) => void;
  onToggleControls: () => void;
}

const viewabilityConfig = {
  itemVisiblePercentThreshold: 20,
  minimumViewTime: 100
};

export function ReaderViewport({
  initialPage,
  pages,
  onPageChange,
  onToggleControls,
}: ReaderViewportProps) {
  const pendingRestorePage = useRef<number | null>(null);
  const listRef = useRef<FlashListRef<ReaderPage>>(null);
  const [hasListLoaded, setHasListLoaded] = useState(false);

  useEffect(() => {
    if (!hasListLoaded) {
      return;
    }

    if (initialPage <= 1) {
      pendingRestorePage.current = null;
      return;
    }

    pendingRestorePage.current = initialPage;

    listRef.current?.scrollToIndex({
      index: initialPage - 1,
      animated: false,
    });
  }, [initialPage, hasListLoaded]);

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

  return (
    <FlashList<ReaderPage>
      ref={listRef}
      style={{ flex: 1 }}
      data={pages}
      onLoad={() => setHasListLoaded(true)}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={onToggleControls}>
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
        </Pressable>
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
