import { useSyncExternalStore } from 'react';

/**
 * Theme store. Persists the choice in localStorage, falls back to the OS
 * `prefers-color-scheme`, and toggles the `dark` class on <html> (which flips
 * the semantic CSS tokens in global.css). The initial class is also applied by
 * an inline script in index.html to avoid a flash of the wrong theme.
 */

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';

function readInitial(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}

let current: Theme = readInitial();
const listeners = new Set<() => void>();

function apply(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

apply(current);

export function setTheme(theme: Theme) {
  if (theme === current) return;
  current = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* ignore persistence errors (private mode, etc.) */
  }
  apply(theme);
  for (const listener of listeners) listener();
}

export function toggleTheme() {
  setTheme(current === 'dark' ? 'light' : 'dark');
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => 'light',
  );
}
