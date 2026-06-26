import { useSyncExternalStore } from 'react';

/**
 * Subscribe to a CSS media query without triggering renders on unrelated
 * state. Uses `useSyncExternalStore` so it stays correct across concurrent
 * renders and SSR/hydration.
 */
export function useMediaQuery(query: string): boolean {
  function subscribe(callback: () => void) {
    const mql = window.matchMedia(query);
    mql.addEventListener('change', callback);
    return () => mql.removeEventListener('change', callback);
  }

  function getSnapshot() {
    return window.matchMedia(query).matches;
  }

  // Server snapshot: assume the desktop layout (progressive enhancement).
  function getServerSnapshot() {
    return false;
  }

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Tailwind `md` breakpoint — the Bento ⇄ Accordion crossover point. */
export const useIsMobile = () => useMediaQuery('(max-width: 767px)');
