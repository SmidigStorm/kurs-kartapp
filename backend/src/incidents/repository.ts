import { randomUUID } from 'node:crypto';
import type { Incident, NewIncident } from 'contract';
import { desc } from 'drizzle-orm';
import type { Db } from '../db/client.ts';
import { incidentsTable } from './table.ts';

/** The only place that reads and writes incidents in the database. */
export function incidentRepository(db: Db) {
  return {
    list(): Incident[] {
      return db.select().from(incidentsTable).orderBy(desc(incidentsTable.reportedAt)).all();
    },

    add(incident: NewIncident): Incident {
      const saved = { ...incident, id: randomUUID(), reportedAt: new Date().toISOString() };
      db.insert(incidentsTable).values(saved).run();
      return saved;
    },

    clear(): void {
      db.delete(incidentsTable).run();
    },
  };
}

export type IncidentRepository = ReturnType<typeof incidentRepository>;
