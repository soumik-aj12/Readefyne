import type { Manga } from './manga.types';

import { naruto, soloLeveling } from './manga.mock';
export const mangaList: Manga[] = [
  soloLeveling,
  naruto,
];
export interface MangaRepository {
  getById(id: string): Promise<Manga | null>;

  getAll(): Promise<Manga[]>;
}

export const mangaRepository: MangaRepository = {
  async getById(id) {
    return mangaList.find((manga) => manga.id === id) ?? null;
    return null;
  },

  async getAll() {
    return mangaList;
  },
};