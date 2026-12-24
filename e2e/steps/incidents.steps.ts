import { expect } from '@playwright/test';
import { INCIDENT_TYPES, type IncidentType } from 'contract';
import { TYPE_LABELS } from '../../frontend/src/incidents/incidentTypes.ts';
import { Given, Then, When } from '../fixtures.ts';
import { place } from '../places.ts';

function typeOf(label: string): IncidentType {
  const type = INCIDENT_TYPES.find((value) => TYPE_LABELS[value] === label);
  if (!type) throw new Error(`"${label}" is not an incident type`);
  return type;
}

Given('no incidents are reported', async ({ incidents }) => {
  expect(await incidents.list()).toEqual([]);
});

Given(
  /^(?:an )?"(.+)" (?:is|are) reported at "([^"]+)"$/,
  async ({ incidents }, type: string, placeName: string) => {
    await incidents.add({ type: typeOf(type), description: 'Invented incident', ...place(placeName) });
  },
);

Given(
  'an {string} is reported at {string} with the description {string}',
  async ({ incidents }, type: string, placeName: string, description: string) => {
    await incidents.add({ type: typeOf(type), description, ...place(placeName) });
  },
);

Given('{word} has the map open', async ({ mapPage }, _name: string) => mapPage.open());

Given('{word} has selected {string} on the map', async ({ mapPage }, _name: string, placeName: string) => {
  await mapPage.open();
  await mapPage.selectPlace(placeName);
});

Given(
  '{word} has reported an {string} at {string}',
  async ({ mapPage }, _name: string, type: string, placeName: string) => {
    await mapPage.open();
    await mapPage.selectPlace(placeName);
    await mapPage.sendReport({ type, description: 'Invented incident' });
    await expect(mapPage.form).toBeHidden();
  },
);

When(/^\w+ opens the map(?: again)?$/, async ({ mapPage }) => mapPage.open());

Given('{word} has the list of reports open', async ({ mapPage }, _name: string) => mapPage.openList());

When('{word} opens the list of reports', async ({ mapPage }, _name: string) => mapPage.openList());

When('{word} opens the front page', async ({ mapPage }, _name: string) => mapPage.openFrontPage());

When('she selects {string} in the list', async ({ mapPage }, description: string) =>
  mapPage.list.filter({ hasText: description }).getByRole('button').click(),
);

When('she selects the dot at {string}', async ({ mapPage }, placeName: string) =>
  mapPage.selectPlace(placeName),
);

When('he selects {string} on the map', async ({ mapPage }, placeName: string) =>
  mapPage.selectPlace(placeName),
);

When(
  'he reports an {string} with the description {string}',
  async ({ mapPage }, type: string, description: string) => mapPage.sendReport({ type, description }),
);

When('he tries to report an {string} with no description', async ({ mapPage }, type: string) =>
  mapPage.sendReport({ type }),
);

When('he tries to report {string} with no type', async ({ mapPage }, description: string) =>
  mapPage.sendReport({ description }),
);

When('he cancels the report', async ({ mapPage }) => {
  await mapPage.cancelReport();
  await expect(mapPage.form).toBeHidden();
});

Then(/^s?he sees a dot for "(.+)" at "(.+)"$/, async ({ mapPage }, type: string, placeName: string) =>
  mapPage.expectDot(type, placeName),
);

Then('she sees the map with no dots', async ({ mapPage, page }) => {
  await expect(page.getByRole('region', { name: 'Map' })).toBeVisible();
  await expect(mapPage.dots).toHaveCount(0);
});

Then('there is no dot at {string}', async ({ mapPage }, placeName: string) => mapPage.expectNoDot(placeName));

Then('she sees {string} above {string} in the list', async ({ mapPage }, first: string, second: string) => {
  await expect(mapPage.list).toHaveText([new RegExp(first), new RegExp(second)]);
});

Then('she sees the map', async ({ mapPage, page }) => {
  await expect(page).toHaveURL(/#map$/);
  await expect(mapPage.list).toHaveCount(0);
});

Then('she sees {string}', async ({ page }, text: string) => {
  await expect(page.getByText(text)).toBeVisible();
});

Then('she sees the type {string}', async ({ mapPage }, type: string) => {
  await expect(mapPage.report.getByRole('heading')).toHaveText(type);
});

Then('she sees the description {string}', async ({ mapPage }, description: string) => {
  await expect(mapPage.report.getByText(description)).toBeVisible();
});

Then('she sees when it was reported', async ({ mapPage, incidents }) => {
  const [incident] = await incidents.list();
  await expect(mapPage.report.locator('time')).toHaveAttribute('datetime', incident?.reportedAt ?? '');
});

Then('he is told that the description is missing', async ({ mapPage }) => {
  await expect(mapPage.form.getByText('Write a description')).toBeVisible();
});

Then('he is told that the type is missing', async ({ mapPage }) => {
  await expect(mapPage.form.getByRole('alert').getByText('Select a type')).toBeVisible();
});

Then('no incident is saved', async ({ incidents }) => {
  expect(await incidents.list()).toEqual([]);
});
