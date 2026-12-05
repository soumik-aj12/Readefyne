import { database } from "@/infrastructure/database/database";

export function testDatabase() {
  try {
    database.execute(`
      CREATE TABLE IF NOT EXISTS test_table (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        message TEXT NOT NULL
      )
    `);

    database.execute(
      'INSERT INTO test_table (message) VALUES (?)',
      ['Readefyne SQLite works!'],
    );

    const result = database.execute<{ message: string }>(
      'SELECT message FROM test_table',
    );

    console.log('SQLite test:', result.rows._array);
  } catch (error) {
    console.error('SQLite error:', error);
  }
}