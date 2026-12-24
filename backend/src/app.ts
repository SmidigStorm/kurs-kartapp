import { Hono } from 'hono';
import type { IncidentRepository } from './incidents/repository.ts';
import { incidentRoutes } from './incidents/routes.ts';

export function createApp(incidents: IncidentRepository) {
  return new Hono().route('/api/incidents', incidentRoutes(incidents));
}
