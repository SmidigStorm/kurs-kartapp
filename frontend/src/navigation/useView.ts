import { useSyncExternalStore } from 'react';

const VIEWS = ['map', 'reports', 'about'] as const;

export type View = 'home' | (typeof VIEWS)[number];

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function currentView(): View {
  return VIEWS.find((view) => location.hash === `#${view}`) ?? 'home';
}

/** The page that the address shows. */
export function useView(): View {
  return useSyncExternalStore(subscribe, currentView);
}

export function showView(view: View) {
  location.hash = view;
}
