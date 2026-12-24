import type { LatLng } from 'leaflet';

export type Position = { latitude: number; longitude: number };

export function toPosition({ lat, lng }: LatLng): Position {
  return { latitude: lat, longitude: lng };
}

export function formatPosition({ latitude, longitude }: Position): string {
  return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
}
