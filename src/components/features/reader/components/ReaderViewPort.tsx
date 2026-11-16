import { FlashList } from '@shopify/flash-list';
import { Image, View } from 'react-native';

import type { ReaderPage } from '../types/reader.types';

interface ReaderViewportProps {
  pages: ReaderPage[];
}

export function ReaderViewport({ pages }: ReaderViewportProps) {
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
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 8,
      }}
    />
  );
}
