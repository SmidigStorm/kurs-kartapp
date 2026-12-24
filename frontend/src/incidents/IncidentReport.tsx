import type { Incident } from 'contract';
import { formatPosition } from '../map/position.ts';
import { TYPE_LABELS } from './incidentTypes.ts';
import { ReportedTime } from './ReportedTime.tsx';
import { TypeIcon } from './TypeIcon.tsx';

export function IncidentReport({ incident, onClose }: { incident: Incident; onClose: () => void }) {
  return (
    <article aria-label="Report">
      <h2>
        <TypeIcon type={incident.type} />
        {TYPE_LABELS[incident.type]}
      </h2>
      <p className="description">{incident.description}</p>
      <p>
        {formatPosition(incident)}
        <br />
        <ReportedTime at={incident.reportedAt} />
      </p>
      {/* biome-ignore lint/a11y/noAutofocus: the report opens because the person selected it */}
      <button type="button" onClick={onClose} autoFocus>
        Close
      </button>
    </article>
  );
}
