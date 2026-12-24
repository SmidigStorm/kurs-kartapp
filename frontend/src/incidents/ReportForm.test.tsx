// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ReportForm } from './ReportForm.tsx';

const position = { latitude: 59.9, longitude: 10.7 };
const saved = {
  ...position,
  type: 'QUEUE',
  description: 'Long queue',
  id: '1',
  reportedAt: '2027-01-01T10:00:00Z',
};

describe('ReportForm', () => {
  const fetchMock = vi.fn<typeof fetch>();
  const onSaved = vi.fn();
  const onCancel = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
    render(<ReportForm position={position} onSaved={onSaved} onCancel={onCancel} />);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.resetAllMocks();
  });

  const fillIn = async () => {
    await userEvent.selectOptions(screen.getByLabelText('Type'), 'Queue');
    await userEvent.type(screen.getByLabelText('Description'), 'Long queue');
  };
  const send = () => userEvent.click(screen.getByRole('button', { name: 'Report' }));

  it('sends the report with the position and gives back the saved incident', async () => {
    fetchMock.mockResolvedValue(Response.json(saved, { status: 201 }));
    await fillIn();
    await send();

    const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    expect(body).toEqual({ ...position, type: 'QUEUE', description: 'Long queue' });
    expect(onSaved).toHaveBeenCalledWith(saved);
  });

  it('shows the message of the backend for a field that is wrong', async () => {
    fetchMock.mockResolvedValue(Response.json({ errors: { type: ['Wrong type'] } }, { status: 400 }));
    await send();

    expect(await screen.findByText('Wrong type')).toBeDefined();
    expect(onSaved).not.toHaveBeenCalled();
  });

  it('keeps the text when the backend does not answer', async () => {
    fetchMock.mockRejectedValue(new Error('no connection'));
    await fillIn();
    await send();

    expect(await screen.findByText('The report was not saved. Try again.')).toBeDefined();
    expect(screen.getByLabelText<HTMLTextAreaElement>('Description').value).toBe('Long queue');
  });
});
