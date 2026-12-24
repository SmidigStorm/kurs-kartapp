import { divIcon, type Map as LeafletMap } from 'leaflet';
import type { ReactNode, Ref } from 'react';
import { ImageOverlay, MapContainer, Marker, useMapEvents, ZoomControl } from 'react-leaflet';
import { Crosshair } from './Crosshair.tsx';
import osloUrl from './oslo.svg?no-inline';
import { type Position, toPosition } from './position.ts';
import { MAP_BOUNDS, START_CENTER, START_ZOOM } from './start.ts';

const selectedIcon = divIcon({ className: 'dot dot-selected', iconSize: [60, 60] });

const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';

function ClickListener({ onSelect }: { onSelect: (position: Position) => void }) {
  useMapEvents({ click: (event) => onSelect(toPosition(event.latlng)) });
  return null;
}

type Props = {
  ref: Ref<LeafletMap>;
  /** The place that a person selected for a new report. */
  selected: Position | null;
  onSelect: (position: Position) => void;
  children: ReactNode;
};

export function TrafficMap({ ref, selected, onSelect, children }: Props) {
  return (
    <section className="map" aria-label="Map">
      <MapContainer
        ref={ref}
        center={[START_CENTER.latitude, START_CENTER.longitude]}
        zoom={START_ZOOM}
        minZoom={START_ZOOM}
        maxZoom={START_ZOOM + 3}
        maxBounds={MAP_BOUNDS}
        maxBoundsViscosity={1}
        zoomControl={false}
      >
        <ImageOverlay url={osloUrl} bounds={MAP_BOUNDS} attribution={ATTRIBUTION} />
        <ZoomControl position="bottomright" />
        <ClickListener onSelect={onSelect} />
        <Crosshair />
        {children}
        {selected && (
          <Marker
            position={[selected.latitude, selected.longitude]}
            icon={selectedIcon}
            title="Selected place"
            interactive={false}
          />
        )}
      </MapContainer>
    </section>
  );
}
