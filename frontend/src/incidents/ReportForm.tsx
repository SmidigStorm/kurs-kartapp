import {
  DESCRIPTION_MAX_LENGTH,
  INCIDENT_TYPES,
  type Incident,
  type IncidentType,
  type ReportErrors,
} from 'contract';
import { type FormEvent, useState } from 'react';
import type { Position } from '../map/TrafficMap.tsx';
import { reportIncident } from './api.ts';
import { TYPE_LABELS } from './incidentTypes.ts';

type Props = {
  position: Position;
  onSaved: (incident: Incident) => void;
  onCancel: () => void;
};

export function ReportForm({ position, onSaved, onCancel }: Props) {
  const [type, setType] = useState<IncidentType | ''>('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<ReportErrors>({});
  const [failed, setFailed] = useState(false);
  const [saving, setSaving] = useState(false);

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setFailed(false);
    try {
      const result = await reportIncident({ ...position, type: type || undefined, description });
      if ('incident' in result) onSaved(result.incident);
      else setErrors(result.errors);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form aria-label="Report an incident" onSubmit={save}>
      <label htmlFor="type">Type</label>
      <select
        id="type"
        // biome-ignore lint/a11y/noAutofocus: the form opens because the person selected a place
        autoFocus
        value={type}
        onChange={(event) => setType(event.target.value as IncidentType | '')}
        aria-describedby="type-error"
      >
        <option value="">Select a type</option>
        {INCIDENT_TYPES.map((value) => (
          <option key={value} value={value}>
            {TYPE_LABELS[value]}
          </option>
        ))}
      </select>
      <p id="type-error" className="error" role="alert">
        {errors.type?.[0]}
      </p>

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        rows={4}
        maxLength={DESCRIPTION_MAX_LENGTH}
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        aria-describedby="description-error"
      />
      <p id="description-error" className="error" role="alert">
        {errors.description?.[0]}
      </p>

      {failed && (
        <p className="error" role="alert">
          The report was not saved. Try again.
        </p>
      )}
      <button type="submit" disabled={saving}>
        Report
      </button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}
