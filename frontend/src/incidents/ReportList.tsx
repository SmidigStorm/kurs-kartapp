import type { Incident } from 'contract';
import { TYPE_LABELS } from './incidentTypes.ts';
import { ReportedTime } from './ReportedTime.tsx';
import { TypeIcon } from './TypeIcon.tsx';

type Props = { incidents: Incident[]; onOpen: (incident: Incident) => void };

export function ReportList({ incidents, onOpen }: Props) {
  return (
    <section className="sheet" aria-labelledby="reports">
      <h1 id="reports">Reports</h1>
      <ul>
        {incidents.map((incident) => (
          <li key={incident.id}>
            <button type="button" onClick={() => onOpen(incident)}>
              <TypeIcon type={incident.type} />
              <strong>{TYPE_LABELS[incident.type]}</strong>
              <span>{incident.description}</span>
              <ReportedTime at={incident.reportedAt} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
