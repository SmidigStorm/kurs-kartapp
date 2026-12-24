import { divIcon, type LatLng, type Map as LeafletMap } from 'leaflet';
import { type ReactNode, useState } from 'react';
import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet';
import { START_CENTER, START_ZOOM } from './start.ts';
import { TILE_ATTRIBUTION, TILE_URL } from './tiles.ts';

export type Position = { latitude: number; longitude: number };

const selectedIcon = divIcon({ className: 'dot dot-selected', iconSize: [26, 26] });

// The map repeats to the east and the west, so wrap() brings the longitude back to -180 to 180.
function toPosition(point: LatLng): Position {
  const { lat, lng } = point.wrap();
  return { latitude: lat, longitude: lng };
}

function ClickListener({ onSelect }: { onSelect: (position: Position) => void }) {
  useMapEvents({ click: (event) => onSelect(toPosition(event.latlng)) });
  return null;
}

type Props = {
  selected: Position | null;
  onSelect: (position: Position) => void;
  children: ReactNode;
};

export function TrafficMap({ selected, onSelect, children }: Props) {
  const [map, setMap] = useState<LeafletMap | null>(null);

  return (
    <section aria-label="Map">
      <MapContainer ref={setMap} center={[START_CENTER.latitude, START_CENTER.longitude]} zoom={START_ZOOM}>
        <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
        <ClickListener onSelect={onSelect} />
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
      {/* A person who uses only the keyboard moves the map with the arrow keys and selects here. */}
      <button
        type="button"
        className="select-centre"
        onClick={() => map && onSelect(toPosition(map.closePopup().getCenter()))}
      >
        Report at the centre of the map
      </button>
    </section>
  );
}
