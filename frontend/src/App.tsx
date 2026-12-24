import type { Incident } from 'contract';
import type { Map as LeafletMap } from 'leaflet';
import { useEffect, useRef, useState } from 'react';
import { IncidentMarker } from './incidents/IncidentMarker.tsx';
import { IncidentReport } from './incidents/IncidentReport.tsx';
import { ReportForm } from './incidents/ReportForm.tsx';
import { ReportList } from './incidents/ReportList.tsx';
import { useIncidents } from './incidents/useIncidents.ts';
import { PanelLink } from './map/PanelLink.tsx';
import { type Position, toPosition } from './map/position.ts';
import { TrafficMap } from './map/TrafficMap.tsx';
import { Menu } from './navigation/Menu.tsx';
import { showView, useView } from './navigation/useView.ts';
import { About } from './pages/About.tsx';
import { Home } from './pages/Home.tsx';

export function App() {
  const { incidents, loadFailed, addIncident } = useIncidents();
  const view = useView();
  // The panel shows one of these: the form for a selected place, or an open report.
  const [selected, setSelected] = useState<Position | null>(null);
  const [opened, setOpened] = useState<Incident | null>(null);
  const map = useRef<LeafletMap>(null);
  const panel = useRef<HTMLElement>(null);
  const panelPosition = view === 'map' ? (selected ?? opened) : null;

  function closePanel() {
    setSelected(null);
    setOpened(null);
  }

  function selectPlace(position: Position) {
    setOpened(null);
    setSelected(position);
    showView('map');
  }

  function openReport(incident: Incident) {
    setSelected(null);
    setOpened(incident);
    showView('map');
  }

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setSelected(null);
      setOpened(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <>
      <main>
        <TrafficMap ref={map} selected={selected} onSelect={selectPlace}>
          {incidents.map((incident) => (
            <IncidentMarker
              key={incident.id}
              incident={incident}
              open={incident.id === opened?.id}
              onOpen={openReport}
            />
          ))}
          {panelPosition && <PanelLink position={panelPosition} panel={panel} />}
        </TrafficMap>

        {view === 'home' && <Home incidentCount={incidents.length} />}
        {view === 'reports' && <ReportList incidents={incidents} onOpen={openReport} />}
        {view === 'about' && <About />}
        {panelPosition && (
          <aside ref={panel}>
            {selected && (
              <ReportForm
                position={selected}
                onSaved={(incident) => {
                  addIncident(incident);
                  openReport(incident);
                }}
                onCancel={closePanel}
              />
            )}
            {opened && <IncidentReport key={opened.id} incident={opened} onClose={closePanel} />}
          </aside>
        )}
        {loadFailed && (
          <p className="load-error" role="alert">
            Could not load the incidents. Is the backend running?
          </p>
        )}
      </main>

      <Menu
        view={view}
        reporting={view === 'map' && selected !== null}
        onNavigate={closePanel}
        onReport={() => map.current && selectPlace(toPosition(map.current.getCenter()))}
      />
    </>
  );
}
