import type { NewIncident } from 'contract';

/** Invented incidents that `npm run reset` puts on the map. */
export const exampleIncidents: NewIncident[] = [
  { type: 'ACCIDENT', description: 'Two cars, left lane closed', latitude: 59.9263, longitude: 10.7766 },
  {
    type: 'ACCIDENT',
    description: 'Cyclist fell, ambulance has arrived',
    latitude: 59.9139,
    longitude: 10.7345,
  },
  {
    type: 'QUEUE',
    description: 'Slow traffic towards the city centre',
    latitude: 59.9384,
    longitude: 10.7807,
  },
  { type: 'QUEUE', description: 'Long queue in front of the tunnel', latitude: 59.9085, longitude: 10.7202 },
  { type: 'ROADWORKS', description: 'One lane open, manual control', latitude: 59.9294, longitude: 10.7149 },
  {
    type: 'ROADWORKS',
    description: 'New tram rails, follow the signs',
    latitude: 59.9201,
    longitude: 10.7582,
  },
  { type: 'OBSTRUCTION', description: 'Tree across the pavement', latitude: 59.9353, longitude: 10.7472 },
  { type: 'OBSTRUCTION', description: 'Lost load in the right lane', latitude: 59.9068, longitude: 10.7851 },
];
