import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app.ts';
import { openDatabase } from '../db/client.ts';
import { exampleIncidents } from './examples.ts';
import { incidentRepository } from './repository.ts';

const report = { type: 'ACCIDENT', description: 'Two cars', latitude: 59.9, longitude: 10.7 };

describe('/api/incidents', () => {
  let app: ReturnType<typeof createApp>;

  beforeEach(async () => {
    app = createApp(incidentRepository(await openDatabase(':memory:')));
  });

  const post = (body: unknown) =>
    app.request('/api/incidents', { method: 'POST', body: JSON.stringify(body) });
  const list = async () => (await app.request('/api/incidents')).json();

  it('saves a report and gives it an id and a time', async () => {
    const response = await post({ ...report, description: '  Two cars  ' });

    expect(response.status).toBe(201);
    const saved = await response.json();
    expect(saved).toEqual({ ...report, id: expect.any(String), reportedAt: expect.any(String) });
    expect(await list()).toEqual([saved]);
  });

  it.each([
    ['type', { type: undefined }],
    ['type', { type: 'PARTY' }],
    ['description', { description: '   ' }],
    ['description', { description: 'x'.repeat(501) }],
    ['latitude', { latitude: 91 }],
    ['longitude', { longitude: -181 }],
  ])('refuses a report with a wrong %s: %j', async (field, change) => {
    const response = await post({ ...report, ...change });

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ errors: { [field]: [expect.any(String)] } });
    expect(await list()).toEqual([]);
  });

  it('refuses a body that is not JSON', async () => {
    const response = await app.request('/api/incidents', { method: 'POST', body: 'not json' });

    expect(response.status).toBe(400);
  });

  it('accepts all the example incidents', async () => {
    for (const example of exampleIncidents) expect((await post(example)).status).toBe(201);
  });
});
