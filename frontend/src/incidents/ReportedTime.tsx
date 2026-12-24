export function ReportedTime({ at }: { at: string }) {
  return (
    <time dateTime={at}>{new Date(at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</time>
  );
}
