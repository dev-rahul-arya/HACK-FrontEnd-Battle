import { setTheme, useTheme, type Theme } from '@/lib/theme';

const OPTIONS: { id: Theme; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

/**
 * Segmented Light/Dark switch. Uses text labels rather than sun/moon glyphs
 * because the brief restricts icons to the supplied SVG set.
 */
export function ThemeToggle() {
  const theme = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="inline-flex items-center gap-1 rounded-pill border border-line bg-surface p-1"
    >
      {OPTIONS.map((option) => {
        const active = option.id === theme;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setTheme(option.id)}
            className={`min-h-9 rounded-pill px-3 py-1 text-xs font-medium transition-colors duration-150 ${
              active
                ? 'bg-deep-saffron text-oceanic-noir'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
