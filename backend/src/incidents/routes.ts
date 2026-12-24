import { newIncidentSchema } from 'contract';
import { Hono } from 'hono';
import { z } from 'zod';
import type { IncidentRepository } from './repository.ts';

export function incidentRoutes(incidents: IncidentRepository) {
  return new Hono()
    .get('/', (c) => c.json(incidents.list()))
    .post('/', async (c) => {
      const report = newIncidentSchema.safeParse(await c.req.json().catch(() => ({})));
      if (!report.success) return c.json({ errors: z.flattenError(report.error).fieldErrors }, 400);
      return c.json(incidents.add(report.data), 201);
    });
}
