import type { Manga } from './manga.types';

import { soloLeveling } from './manga.mock';

export interface MangaRepository {
  getById(id: string): Promise<Manga | null>;

  getAll(): Promise<Manga[]>;
}

export const mangaRepository: MangaRepository = {
  async getById(id) {
    if (id === soloLeveling.id) {
      return soloLeveling;
    }

    return null;
  },

  async getAll() {
    return [soloLeveling];
  },
};