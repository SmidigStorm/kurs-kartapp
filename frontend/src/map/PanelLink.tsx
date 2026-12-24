import { type RefObject, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMap, useMapEvents } from 'react-leaflet';
import type { Position } from './position.ts';

const DOT_RADIUS = 32;
const MARGIN = 40;

type Props = { position: Position; panel: RefObject<HTMLElement | null> };

/** Keeps a position clear of the panel, and draws a line between the two when they are side by side. */
export function PanelLink({ position: { latitude, longitude }, panel }: Props) {
  const map = useMap();
  const [path, setPath] = useState('');

  const draw = useCallback(() => {
    const box = panel.current?.getBoundingClientRect();
    if (!box) return;
    const { x, y } = map.latLngToContainerPoint([latitude, longitude]);
    const start = x + DOT_RADIUS;
    const bend = box.left - Math.min(60, (box.left - x) / 3);
    const end = Math.max(box.top + 20, Math.min(box.bottom - 20, y));
    setPath(start < box.left ? `M${start} ${y}H${bend}L${box.left} ${end}` : '');
  }, [map, panel, latitude, longitude]);

  useMapEvents({ move: draw, resize: draw, zoomend: draw, zoomstart: () => setPath('') });

  useEffect(() => {
    const box = panel.current?.getBoundingClientRect();
    if (!box) return;
    const size = map.getSize();
    const panelIsBelow = box.width > size.x * 0.6;
    map.panInside([latitude, longitude], {
      paddingTopLeft: [MARGIN, 2 * MARGIN],
      paddingBottomRight: panelIsBelow
        ? [MARGIN, size.y - box.top + MARGIN]
        : [size.x - box.left + MARGIN, 2 * MARGIN],
    });
    draw();
  }, [map, panel, latitude, longitude, draw]);

  return createPortal(
    <svg className="panel-link" aria-hidden="true">
      <path d={path} />
    </svg>,
    map.getContainer(),
  );
}
