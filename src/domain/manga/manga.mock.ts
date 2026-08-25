import type { Manga } from './manga.types';

export const soloLeveling: Manga = {
  id: 'solo-leveling',

  title: 'Solo Leveling',

  alternativeTitles: [
    '나 혼자만 레벨업',
    'I Alone Level Up',
  ],

  cover: 'https://i.imgur.com/tGbaZCY.jpeg',

  author: 'Chugong',

  artist: 'Jang Sung-rak',

  description:
    'Sung Jin-Woo was once known as the weakest hunter of all mankind. After a mysterious event changes his life forever, he gains the ability to level up and grow stronger beyond ordinary limits.',

  rating: 4.9,

  genres: [
    'Action',
    'Adventure',
    'Fantasy',
    'Shounen',
  ],

  status: 'completed',

  type: 'manhwa',

  sourceId: 'mock',

  chapters: Array.from(
    { length: 182 },
    (_, index) => {
      const number = index + 1;

      return {
        id: `solo-leveling-${number}`,

        number,

        title: `Chapter ${number}`,

        pages: 30,

        isRead: number < 180,

        isDownloaded: false,
      };
    },
  ),
};