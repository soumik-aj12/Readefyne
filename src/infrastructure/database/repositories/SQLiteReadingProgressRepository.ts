import { ReadingProgressRepository } from '@/domain/reading/readingProgress.repository';
import { database } from '../database';
import { ReadingProgress } from '@/domain/reading/reading.types';

interface ReadingProgressRow {
  [key: string]: string | number | null;
  manga_id: string;
  chapter_id: string;
  chapter_number: number;
  page_number: number | null;
  total_pages: number | null;
  progress: number;
  last_read_at: string | null;
}

function ensureTable(): void {
  database.execute(`
    CREATE TABLE IF NOT EXISTS reading_progress (
      manga_id TEXT PRIMARY KEY NOT NULL,
      chapter_id TEXT NOT NULL,
      chapter_number INTEGER NOT NULL,
      page_number INTEGER,
      total_pages INTEGER,
      progress REAL NOT NULL DEFAULT 0,
      last_read_at TEXT
    )
  `);
}

function mapRowToProgress(row: ReadingProgressRow): ReadingProgress {
  return {
    mangaId: row.manga_id,
    chapterId: row.chapter_id,
    chapterNumber: row.chapter_number,
    progress: row.progress,

    ...(row.page_number !== null && {
      pageNumber: row.page_number,
    }),

    ...(row.total_pages !== null && {
      totalPages: row.total_pages,
    }),

    ...(row.last_read_at !== null && {
      lastReadAt: row.last_read_at,
    }),
  };
}

class SQLiteReadingProgressRepository implements ReadingProgressRepository {
  constructor() {
    ensureTable();
  }
  getAll(): ReadingProgress[] {
    const result = database.execute<ReadingProgressRow>(
      `SELECT *
     FROM reading_progress
     ORDER BY last_read_at DESC`,
    );

    return result.rows._array.map(mapRowToProgress);
  }

  getByMangaId(mangaId: string): ReadingProgress | null {
    const result = database.execute<ReadingProgressRow>(
      'SELECT * FROM reading_progress WHERE manga_id = ?',
      [mangaId],
    );
    const row = result.rows.item(0);

    return row ? mapRowToProgress(row) : null;
  }

  save(progress: ReadingProgress): void {
    database.execute(
      `INSERT INTO reading_progress (
        manga_id,
        chapter_id,
        chapter_number,
        page_number,
        total_pages,
        progress,
        last_read_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(manga_id)
      DO UPDATE SET
        chapter_id = excluded.chapter_id,
        chapter_number = excluded.chapter_number,
        page_number = excluded.page_number,
        total_pages = excluded.total_pages,
        progress = excluded.progress,
        last_read_at = excluded.last_read_at`,
      [
        progress.mangaId,
        progress.chapterId,
        progress.chapterNumber,
        progress.pageNumber ?? null,
        progress.totalPages ?? null,
        progress.progress,
        progress.lastReadAt ?? new Date().toISOString(),
      ],
    );
  }

  deleteByMangaId(mangaId: string): void {
    database.execute(
      `DELETE FROM reading_progress
       WHERE manga_id = ?`,
      [mangaId],
    );
  }
}

export const readingProgressRepository = new SQLiteReadingProgressRepository();
