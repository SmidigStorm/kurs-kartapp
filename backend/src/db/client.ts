import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { migrate } from 'drizzle-orm/better-sqlite3/migrator';

const migrationsFolder = fileURLToPath(new URL('../../drizzle', import.meta.url));

// Relative to this file, because npm runs each workspace script in its own folder.
export const DATABASE_FILE = fileURLToPath(
  new URL(`../../../data/${process.env.DATABASE_NAME ?? 'incidents'}.sqlite`, import.meta.url),
);

/** Opens a database and applies the migrations. Use ':memory:' for a private one in a test. */
export function openDatabase(file: string) {
  mkdirSync(dirname(file), { recursive: true });
  const db = drizzle(new Database(file));
  migrate(db, { migrationsFolder });
  return db;
}

export type Db = ReturnType<typeof openDatabase>;
