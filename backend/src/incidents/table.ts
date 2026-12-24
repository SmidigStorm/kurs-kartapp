import { INCIDENT_TYPES } from 'contract';
import { real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const incidentsTable = sqliteTable('incidents', {
  id: text().primaryKey(),
  type: text({ enum: INCIDENT_TYPES }).notNull(),
  description: text().notNull(),
  latitude: real().notNull(),
  longitude: real().notNull(),
  reportedAt: text('reported_at').notNull(),
});
