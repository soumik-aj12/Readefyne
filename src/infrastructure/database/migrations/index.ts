
import { database } from '../database';

const CURRENT_SCHEMA_VERSION = 2;

function createInitialSchema(tx: Parameters<
  Parameters<typeof database.transaction>[0]
>[0]): void {
  tx.execute(`
    CREATE TABLE reading_progress (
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

function migrateToVersion2(tx: Parameters<
  Parameters<typeof database.transaction>[0]
>[0]): void {
  tx.execute(`
    ALTER TABLE reading_progress
    RENAME TO reading_progress_old
  `);

  tx.execute(`
    CREATE TABLE reading_progress (
      manga_id TEXT NOT NULL,
      chapter_id TEXT NOT NULL,
      chapter_number INTEGER NOT NULL,
      page_number INTEGER,
      total_pages INTEGER,
      progress REAL NOT NULL DEFAULT 0,
      last_read_at TEXT,
      PRIMARY KEY (manga_id, chapter_id)
    )
  `);

  tx.execute(`
    INSERT INTO reading_progress (
      manga_id,
      chapter_id,
      chapter_number,
      page_number,
      total_pages,
      progress,
      last_read_at
    )
    SELECT
      manga_id,
      chapter_id,
      chapter_number,
      page_number,
      total_pages,
      progress,
      last_read_at
    FROM reading_progress_old
  `);

  tx.execute('DROP TABLE reading_progress_old');
}

export async function initializeDatabase(): Promise<void> {
  await database.transaction(async tx => {
    const versionResult = tx.execute<{ user_version: number }>(
      'PRAGMA user_version',
    );

    const versionRow = versionResult.rows.item(0);
    let version = versionRow?.user_version ?? 0;

    if (version > CURRENT_SCHEMA_VERSION) {
      throw new Error(
        `Database version ${version} is newer than supported version ${CURRENT_SCHEMA_VERSION}`,
      );
    }

    // Version 0: fresh database or an existing unversioned database.
    if (version === 0) {
      const tableResult = tx.execute<{ name: string }>(
        `SELECT name
         FROM sqlite_master
         WHERE type = 'table'
         AND name = 'reading_progress'`,
      );

      const tableExists = tableResult.rows.length > 0;

      if (!tableExists) {
        createInitialSchema(tx);
      }

      // Existing unversioned databases are treated as version 1.
      version = 1;
      tx.execute('PRAGMA user_version = 1');
    }

    // Version 1 -> Version 2.
    if (version < 2) {
      migrateToVersion2(tx);
      tx.execute('PRAGMA user_version = 2');
    }
  });

  console.log(`Database initialized. Schema version: ${CURRENT_SCHEMA_VERSION}`);
}
