import { test as base, createBdd } from 'playwright-bdd';
import { DATABASE_FILE, openDatabase } from '../backend/src/db/client.ts';
import { type IncidentRepository, incidentRepository } from '../backend/src/incidents/repository.ts';
import { MapPage } from './MapPage.ts';

/** `incidents` is the database of the test backend, empty at the start of each example. */
export const test = base.extend<{ incidents: IncidentRepository; mapPage: MapPage }>({
  incidents: [
    // biome-ignore lint/correctness/noEmptyPattern: Playwright needs an object pattern here
    async ({}, use) => {
      const db = await openDatabase(DATABASE_FILE);
      const incidents = incidentRepository(db);
      await incidents.clear();
      await use(incidents);
      db.$client.close();
    },
    { auto: true },
  ],
  mapPage: async ({ page }, use) => use(new MapPage(page)),
});

export const { Given, When, Then } = createBdd(test);
