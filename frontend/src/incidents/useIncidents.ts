import type { Incident } from 'contract';
import { useEffect, useState } from 'react';
import { fetchIncidents } from './api.ts';

export function useIncidents() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    fetchIncidents().then(setIncidents, () => setLoadFailed(true));
  }, []);

  const addIncident = (incident: Incident) => setIncidents((current) => [incident, ...current]);

  return { incidents, loadFailed, addIncident };
}
