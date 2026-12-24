import { expect, type Locator, type Page } from '@playwright/test';
import { START_CENTER, START_ZOOM } from '../frontend/src/map/start.ts';
import { place, windowPixel } from './places.ts';

const TILE = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  'base64',
);

/** What a road user can do and see on the page. */
export class MapPage {
  readonly dots: Locator;
  readonly report: Locator;
  readonly form: Locator;

  constructor(private readonly page: Page) {
    this.dots = page.locator('.dot:not(.dot-selected)');
    this.report = page.getByRole('article', { name: 'Report' });
    this.form = page.getByRole('form', { name: 'Report an incident' });
  }

  async open() {
    // The tests never load tiles from OpenStreetMap: its policy does not allow automated loading.
    await this.page.route('https://tile.openstreetmap.org/**', (route) =>
      route.fulfill({ contentType: 'image/png', body: TILE }),
    );
    const loaded = this.page.waitForResponse('**/api/incidents');
    await this.page.goto('/');
    await loaded;
  }

  async selectPlace(name: string) {
    const { x, y } = await this.pixelOf(name);
    await this.page.mouse.click(x, y);
  }

  async sendReport({ type, description }: { type?: string; description?: string }) {
    if (type) await this.form.getByLabel('Type').selectOption(type);
    if (description) await this.form.getByLabel('Description').fill(description);
    await this.form.getByRole('button', { name: 'Report' }).click();
  }

  async cancelReport() {
    await this.form.getByRole('button', { name: 'Cancel' }).click();
  }

  async expectDot(type: string, placeName: string) {
    await expect.poll(() => this.dotsAt(placeName)).toEqual([type]);
  }

  async expectNoDot(placeName: string) {
    await expect.poll(() => this.dotsAt(placeName)).toEqual([]);
  }

  /** The types of the dots that have their centre at a place. */
  private async dotsAt(placeName: string): Promise<(string | null)[]> {
    const { x, y } = await this.pixelOf(placeName);
    return this.dots.evaluateAll(
      (dots, place) =>
        dots
          .filter((dot) => {
            const box = dot.getBoundingClientRect();
            const distance = Math.hypot(box.x + box.width / 2 - place.x, box.y + box.height / 2 - place.y);
            return distance < 3;
          })
          .map((dot) => dot.getAttribute('title')),
      { x, y },
    );
  }

  private pixelOf(name: string) {
    return windowPixel(this.page, place(name), { center: START_CENTER, zoom: START_ZOOM });
  }
}
