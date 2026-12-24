import { serve } from '@hono/node-server';
import { createApp } from './app.ts';
import { DATABASE_FILE, openDatabase } from './db/client.ts';
import { incidentRepository } from './incidents/repository.ts';

const app = createApp(incidentRepository(await openDatabase(DATABASE_FILE)));
const port = Number(process.env.API_PORT ?? 3001);

serve({ fetch: app.fetch, port, hostname: '127.0.0.1' }, () => {
  console.log(`Backend: http://127.0.0.1:${port}/api/incidents`);
});
