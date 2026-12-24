import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { drizzle } from 'drizzle-orm/libsql';
import { migrate } from 'drizzle-orm/libsql/migrator';

const migrationsFolder = fileURLToPath(new URL('../../drizzle', import.meta.url));

// Relative to this file, because npm runs each workspace script in its own folder.
export const DATABASE_FILE = fileURLToPath(
  new URL(`../../../data/${process.env.DATABASE_NAME ?? 'incidents'}.sqlite`, import.meta.url),
);

/** Opens a database file and applies the migrations. Use ':memory:' for a private database in a test. */
export async function openDatabase(file: string) {
  const inMemory = file === ':memory:';
  if (!inMemory) mkdirSync(dirname(file), { recursive: true });
  const db = drizzle(inMemory ? file : pathToFileURL(file).href);
  await migrate(db, { migrationsFolder });
  return db;
}

export type Db = Awaited<ReturnType<typeof openDatabase>>;
