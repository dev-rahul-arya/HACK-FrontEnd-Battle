import { useSyncExternalStore } from 'react';

/**
 * Minimal client-side router (no dependency).
 *
 * The landing page lives at "/". Footer links that don't map to a real
 * in-page section navigate to a path with no content, which renders the
 * custom 404 view. `navigate` uses the History API so there's no full reload.
 */

const NAVIGATE_EVENT = 'app:navigate';

function subscribe(callback: () => void) {
  window.addEventListener('popstate', callback);
  window.addEventListener(NAVIGATE_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(NAVIGATE_EVENT, callback);
  };
}

export function usePathname(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => '/',
  );
}

export function navigate(to: string) {
  if (to === window.location.pathname) return;
  window.history.pushState({}, '', to);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
  window.scrollTo({ top: 0, behavior: 'auto' });
}
