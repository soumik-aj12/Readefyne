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

export const naruto: Manga = {
  id: 'naruto',
  title: 'Naruto',
  cover: 'https://i.imgur.com/k9vxTgt.jpeg',

  author: 'Masashi Kishimoto',
  artist: 'Masashi Kishimoto',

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

  description:
    'Naruto Uzumaki, a young ninja with an enormous amount of potential, dreams of becoming the strongest ninja and earning the respect of his village.',

  chapters: Array.from(
    { length: 700 },
    (_, index) => ({
      id: `naruto-${index + 1}`,
      number: index + 1,
      title: `Chapter ${index + 1}`,
      pages: 20,
      isRead: false,
      isDownloaded: false,
    }),
  ),
};