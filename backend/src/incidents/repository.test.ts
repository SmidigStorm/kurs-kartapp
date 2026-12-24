import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { openDatabase } from '../db/client.ts';
import { incidentRepository } from './repository.ts';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

it('lists the newest incident first', () => {
  const incidents = incidentRepository(openDatabase(':memory:'));
  const report = { type: 'QUEUE', latitude: 59.9, longitude: 10.7 } as const;

  vi.setSystemTime('2027-01-01T10:00:00Z');
  incidents.add({ ...report, description: 'first' });
  vi.setSystemTime('2027-01-01T11:00:00Z');
  incidents.add({ ...report, description: 'second' });

  expect(incidents.list().map((incident) => incident.description)).toEqual(['second', 'first']);
});
