import type { Incident } from 'contract';
import { divIcon } from 'leaflet';
import { useMemo } from 'react';
import { Marker } from 'react-leaflet';
import { TYPE_LABELS } from './incidentTypes.ts';
import { iconClass } from './TypeIcon.tsx';

type Props = { incident: Incident; open: boolean; onOpen: (incident: Incident) => void };

export function IncidentMarker({ incident, open, onOpen }: Props) {
  const icon = useMemo(
    () =>
      divIcon({
        className: open ? 'dot dot-open' : 'dot',
        // The icon is hidden so that a screen reader reads the title.
        html: `<span class="${iconClass(incident.type)}" aria-hidden="true"></span>`,
        iconSize: [46, 46],
      }),
    [incident.type, open],
  );

  return (
    <Marker
      position={[incident.latitude, incident.longitude]}
      icon={icon}
      title={TYPE_LABELS[incident.type]}
      eventHandlers={{ click: () => onOpen(incident) }}
    />
  );
}
