import { z } from 'zod';

export const INCIDENT_TYPES = ['ACCIDENT', 'QUEUE', 'ROADWORKS', 'OBSTRUCTION'] as const;

export type IncidentType = (typeof INCIDENT_TYPES)[number];

export const DESCRIPTION_MAX_LENGTH = 500;

/** What a person sends to report an incident. */
export const newIncidentSchema = z.object({
  type: z.enum(INCIDENT_TYPES, 'Select a type'),
  description: z
    .string('Write a description')
    .trim()
    .min(1, 'Write a description')
    .max(DESCRIPTION_MAX_LENGTH, `Use at most ${DESCRIPTION_MAX_LENGTH} characters`),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

export type NewIncident = z.infer<typeof newIncidentSchema>;

/** A saved incident. `reportedAt` is an ISO 8601 time in UTC. */
export type Incident = NewIncident & { id: string; reportedAt: string };

/** The answer to a report that is not valid: the messages for each field. */
export type ReportErrors = Partial<Record<keyof NewIncident, string[]>>;
