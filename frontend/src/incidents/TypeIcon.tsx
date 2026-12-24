import type { IncidentType } from 'contract';

/** The drawing is a file in icons/, shown by index.css. */
export const iconClass = (type: IncidentType) => `icon icon-${type.toLowerCase()}`;

export function TypeIcon({ type }: { type: IncidentType }) {
  return <span className={iconClass(type)} aria-hidden="true" />;
}
