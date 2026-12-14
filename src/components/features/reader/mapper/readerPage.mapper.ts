import type { ImageSourcePropType } from 'react-native';

import type { ChapterPage } from '@/domain/manga/content-provider.types';

import type { ReaderPage } from '../types/reader.types';

const localAssets: Record<string, ImageSourcePropType> = {
  'page-01-portal': require('@assets/manga/page-01-portal.webp'),
  'page-02-guardian': require('@assets/manga/page-02-guardian.webp'),
  'page-03-awakening': require('@assets/manga/page-03-awakening.webp'),
};

export function mapChapterPagesToReaderPages(
  pages: ChapterPage[],
): ReaderPage[] {
  return pages.map((page) => {
    let source: ImageSourcePropType;

    if (page.source.type === 'remote') {
      source = { uri: page.source.uri };
    } else {
      const asset = localAssets[page.source.assetKey];

      if (!asset) {
        throw new Error(
          `Unknown local manga asset: ${page.source.assetKey}`,
        );
      }

      source = asset;
    }

    return {
      id: page.id,
      pageNumber: page.pageNumber,
      source,
      aspectRatio: page.aspectRatio ?? 0.7,
    };
  });
}