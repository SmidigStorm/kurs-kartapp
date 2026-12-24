import type { LeafletMouseEvent } from 'leaflet';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { useMap, useMapEvents } from 'react-leaflet';
import { formatPosition, toPosition } from './position.ts';

/** Two lines that follow the mouse, with the position under it. */
export function Crosshair() {
  const map = useMap();
  const [mouse, setMouse] = useState<LeafletMouseEvent | null>(null);
  useMapEvents({ mousemove: setMouse, mouseout: () => setMouse(null) });
  if (!mouse) return null;

  const { x, y } = mouse.containerPoint;
  return createPortal(
    <div className="crosshair" aria-hidden="true">
      <i className="crosshair-x" style={{ left: x }} />
      <i className="crosshair-y" style={{ top: y }} />
      <span style={{ left: x + 12, top: y + 10 }}>{formatPosition(toPosition(mouse.latlng))}</span>
    </div>,
    map.getContainer(),
  );
}
