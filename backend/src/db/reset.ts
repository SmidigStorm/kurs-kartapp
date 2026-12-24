import { rmSync } from 'node:fs';
import { exampleIncidents } from '../incidents/examples.ts';
import { incidentRepository } from '../incidents/repository.ts';
import { DATABASE_FILE, openDatabase } from './client.ts';

rmSync(DATABASE_FILE, { force: true });

const incidents = incidentRepository(await openDatabase(DATABASE_FILE));
for (const incident of exampleIncidents) await incidents.add(incident);

console.log(`Made ${DATABASE_FILE} with ${exampleIncidents.length} example incidents.`);
