import { useState } from 'react';
import { IncidentMarker } from './incidents/IncidentMarker.tsx';
import { ReportForm } from './incidents/ReportForm.tsx';
import { useIncidents } from './incidents/useIncidents.ts';
import { type Position, TrafficMap } from './map/TrafficMap.tsx';

export function App() {
  const { incidents, loadFailed, addIncident } = useIncidents();
  const [selected, setSelected] = useState<Position | null>(null);

  return (
    <main>
      <TrafficMap selected={selected} onSelect={setSelected}>
        {incidents.map((incident) => (
          <IncidentMarker key={incident.id} incident={incident} />
        ))}
      </TrafficMap>

      <aside>
        <h1>Traffic incidents</h1>
        {loadFailed && <p role="alert">Could not load the incidents. Is the backend running?</p>}
        {selected ? (
          <ReportForm
            position={selected}
            onSaved={(incident) => {
              addIncident(incident);
              setSelected(null);
            }}
            onCancel={() => setSelected(null)}
          />
        ) : (
          <p>Select a place on the map to report an incident.</p>
        )}
      </aside>
    </main>
  );
}
