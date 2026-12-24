import { newIncidentSchema } from 'contract';
import { Hono } from 'hono';
import { validator } from 'hono/validator';
import { z } from 'zod';
import type { IncidentRepository } from './repository.ts';

// Reads only a body with the content type JSON. A browser does not let another website send that type.
const validReport = validator('json', (body, c) => {
  const report = newIncidentSchema.safeParse(body);
  return report.success ? report.data : c.json({ errors: z.flattenError(report.error).fieldErrors }, 400);
});

export function incidentRoutes(incidents: IncidentRepository) {
  return new Hono()
    .get('/', async (c) => c.json(await incidents.list()))
    .post('/', validReport, async (c) => c.json(await incidents.add(c.req.valid('json')), 201));
}
