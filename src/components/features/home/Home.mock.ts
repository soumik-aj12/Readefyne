import { Manga } from '@/domain/manga/manga.types';
import type { ContinueReadingItem } from './Home.types';
import { soloLeveling,naruto } from '@/domain/manga/manga.mock';

export const continueReading: ContinueReadingItem[] = [
  {
    manga: soloLeveling,
    progress: {
      mangaId: soloLeveling.id,
      chapterId: 'solo-leveling-182',
      chapterNumber: 182,
      progress: 0.76,
    },
  },

  {
    manga: naruto,
    progress: {
      mangaId: naruto.id,
      chapterId: 'naruto-650',
      chapterNumber: 650,
      progress: 0.42,
    },
  },
];

export const trending: Manga[] = [
  {
    id: 'naruto',

    title: 'Naruto',

    cover:
      'https://i.imgur.com/k9vxTgt.jpeg',

    author: 'Masashi Kishimoto',

    artist: 'Masashi Kishimoto',

    description:
      'Naruto Uzumaki, a young ninja with an enormous amount of potential, dreams of becoming the strongest ninja and earning the respect of his village.',

    rating: 5.0,

    genres: [
      'Action',
      'Adventure',
      'Martial Arts',
      'Shounen',
    ],

    status: 'completed',

    type: 'manga',

    sourceId: 'mock',

    chapters: Array.from(
      { length: 700 },
      (_, index) => {
        const number = index + 1;

        return {
          id: `naruto-${number}`,
          number,
          title: `Chapter ${number}`,
          pages: 20,
          isRead: false,
          isDownloaded: false,
        };
      },
    ),
  },

  {
    id: 're-zero',

    title: 'Re:Zero',

    cover:
      'https://i.imgur.com/9hy7yxq.jpeg',

    author: 'Tappei Nagatsuki',

    artist: 'Shinichirou Otsuka',

    description:
      'Subaru Natsuki finds himself transported to another world where he discovers that he has the mysterious ability to return to a previous point in time after dying.',

    rating: 4.7,

    genres: [
      'Fantasy',
      'Adventure',
      'Drama',
      'Isekai',
    ],

    status: 'ongoing',

    type: 'manga',

    sourceId: 'mock',

    chapters: Array.from(
      { length: 225 },
      (_, index) => {
        const number = index + 1;

        return {
          id: `re-zero-${number}`,
          number,
          title: `Chapter ${number}`,
          pages: 25,
          isRead: false,
          isDownloaded: false,
        };
      },
    ),
  },

  {
    id: 'chainsaw-man',

    title: 'Chainsaw Man',

    cover:
      'https://i.imgur.com/VxZ5PCv.jpeg',

    author: 'Tatsuki Fujimoto',

    artist: 'Tatsuki Fujimoto',

    description:
      'Denji, a young man burdened by debt, becomes the Chainsaw Man after merging with his devil companion Pochita.',

    rating: 4.8,

    genres: [
      'Action',
      'Horror',
      'Dark Fantasy',
      'Shounen',
    ],

    status: 'ongoing',

    type: 'manga',

    sourceId: 'mock',

    chapters: Array.from(
      { length: 211 },
      (_, index) => {
        const number = index + 1;

        return {
          id: `chainsaw-man-${number}`,
          number,
          title: `Chapter ${number}`,
          pages: 20,
          isRead: false,
          isDownloaded: false,
        };
      },
    ),
  },
];