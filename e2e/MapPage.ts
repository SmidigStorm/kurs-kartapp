import { expect, type Locator, type Page } from '@playwright/test';
import { START_CENTER, START_ZOOM } from '../frontend/src/map/start.ts';
import { place, windowPixel } from './places.ts';

/** What a road user can do and see on the page. */
export class MapPage {
  readonly dots: Locator;
  readonly report: Locator;
  readonly form: Locator;
  readonly list: Locator;

  constructor(private readonly page: Page) {
    this.dots = page.locator('.dot:not(.dot-selected)');
    this.report = page.getByRole('article', { name: 'Report' });
    this.form = page.getByRole('form', { name: 'Report an incident' });
    this.list = page.getByRole('region', { name: 'Reports' }).getByRole('listitem');
  }

  async open() {
    await this.openFrontPage();
    await this.openFromMenu('Map');
  }

  async openList() {
    await this.openFrontPage();
    await this.openFromMenu('Reports');
  }

  async openFrontPage() {
    const loaded = this.page.waitForResponse('**/api/incidents');
    await this.page.goto('/');
    await loaded;
  }

  private async openFromMenu(name: string) {
    await this.page.getByRole('navigation').getByRole('link', { name, exact: true }).click();
  }

  async selectPlace(name: string) {
    const { x, y } = await this.pixelOf(name);
    await this.page.mouse.click(x, y);
  }

  async sendReport({ type, description }: { type?: string; description?: string }) {
    if (type) await this.form.getByRole('radio', { name: type }).check();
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
