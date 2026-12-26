import { randomUUID } from 'node:crypto';
import type { Incident, NewIncident } from 'contract';
import { desc, sql } from 'drizzle-orm';
import type { Db } from '../db/client.ts';
import { incidentsTable } from './table.ts';

/** The only place that reads and writes incidents in the database. */
export function incidentRepository(db: Db) {
  return {
    async list(): Promise<Incident[]> {
      return db.select().from(incidentsTable).orderBy(desc(incidentsTable.reportedAt), desc(sql`rowid`));
    },

    async add(incident: NewIncident): Promise<Incident> {
      const saved = { ...incident, id: randomUUID(), reportedAt: new Date().toISOString() };
      await db.insert(incidentsTable).values(saved);
      return saved;
    },

    async clear(): Promise<void> {
      await db.delete(incidentsTable);
    },
  };
}

export type IncidentRepository = ReturnType<typeof incidentRepository>;
