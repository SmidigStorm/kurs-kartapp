import { expect, type Page } from '@playwright/test';
import type { Position } from '../frontend/src/map/TrafficMap.tsx';

const PLACES: Record<string, Position> = {
  'Carl Berners plass': { latitude: 59.9263, longitude: 10.7766 },
  Majorstuen: { latitude: 59.9294, longitude: 10.7149 },
  Sinsenkrysset: { latitude: 59.9384, longitude: 10.7807 },
};

export function place(name: string): Position {
  const position = PLACES[name];
  if (!position) throw new Error(`Add "${name}" to e2e/places.ts`);
  return position;
}

// The Web Mercator projection: the pixel of a position on a map of the whole world.
function worldPixel({ latitude, longitude }: Position, zoom: number) {
  const size = 256 * 2 ** zoom;
  const sin = Math.sin((latitude * Math.PI) / 180);
  return {
    x: ((longitude + 180) / 360) * size,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size,
  };
}

/** Where a position is in the window, while the map has its start position and start zoom. */
export async function windowPixel(page: Page, position: Position, start: { center: Position; zoom: number }) {
  const box = await page.locator('.leaflet-container').boundingBox();
  expect(box, 'the map is visible').not.toBeNull();
  const point = worldPixel(position, start.zoom);
  const center = worldPixel(start.center, start.zoom);
  return {
    x: box!.x + box!.width / 2 + point.x - center.x,
    y: box!.y + box!.height / 2 + point.y - center.y,
  };
}
