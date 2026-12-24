import type { Incident } from 'contract';
import { divIcon } from 'leaflet';
import { useMemo } from 'react';
import { Marker, Popup } from 'react-leaflet';
import { TYPE_LABELS } from './incidentTypes.ts';

export function IncidentMarker({ incident }: { incident: Incident }) {
  const label = TYPE_LABELS[incident.type];
  const icon = useMemo(
    () =>
      divIcon({
        className: `dot dot-${incident.type.toLowerCase()}`,
        // The letter shows the type without colour. It is hidden so that a screen reader reads the title.
        html: `<span aria-hidden="true">${label.charAt(0)}</span>`,
        iconSize: [26, 26],
      }),
    [incident.type, label],
  );

  return (
    <Marker position={[incident.latitude, incident.longitude]} icon={icon} title={label}>
      <Popup>
        <article aria-label="Report">
          <h2>{label}</h2>
          <p>{incident.description}</p>
          <p>
            Reported{' '}
            <time dateTime={incident.reportedAt}>{new Date(incident.reportedAt).toLocaleString()}</time>
          </p>
        </article>
      </Popup>
    </Marker>
  );
}
