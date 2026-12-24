import type { View } from './useView.ts';

type Props = {
  view: View;
  reporting: boolean;
  onNavigate: () => void;
  onReport: () => void;
};

export function Menu({ view, reporting, onNavigate, onReport }: Props) {
  const link = (target: View, label: string, className?: string) => (
    <a
      className={className}
      href={`#${target}`}
      onClick={onNavigate}
      aria-current={view === target && !reporting ? 'page' : undefined}
    >
      {label}
    </a>
  );

  return (
    <>
      {view !== 'home' && link('home', 'Vektor', 'brand')}
      <nav aria-label="Main">
        {link('map', 'Map')}
        {link('reports', 'Reports')}
        {/* Reports at the centre of the map, so that it also works without a mouse. */}
        <button type="button" onClick={onReport} aria-pressed={reporting}>
          Report
        </button>
        {link('about', 'About')}
      </nav>
    </>
  );
}
