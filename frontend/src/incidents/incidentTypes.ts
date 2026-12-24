import type { IncidentType } from 'contract';

export const TYPE_LABELS: Record<IncidentType, string> = {
  ACCIDENT: 'Accident',
  QUEUE: 'Queue',
  ROADWORKS: 'Roadworks',
  OBSTRUCTION: 'Obstruction',
};
