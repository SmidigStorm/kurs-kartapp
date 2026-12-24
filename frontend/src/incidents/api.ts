import type { Incident, NewIncident, ReportErrors } from 'contract';

const URL = '/api/incidents';

export async function fetchIncidents(): Promise<Incident[]> {
  const response = await fetch(URL);
  if (!response.ok) throw new Error(`GET ${URL} gave ${response.status}`);
  return response.json();
}

/** The form can send a report with fields that are missing. The backend says what is wrong. */
export async function reportIncident(
  report: Partial<NewIncident>,
): Promise<{ incident: Incident } | { errors: ReportErrors }> {
  const response = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(report),
  });
  if (response.status === 400) return response.json();
  if (!response.ok) throw new Error(`POST ${URL} gave ${response.status}`);
  return { incident: await response.json() };
}
