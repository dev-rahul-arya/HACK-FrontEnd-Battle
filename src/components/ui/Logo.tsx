import { Icon } from './Icon';

/** Brand wordmark — built from the provided cube glyph + JetBrains Mono. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-lg font-semibold tracking-tight ${className}`}
    >
      <span className="grid size-8 place-items-center rounded-lg bg-oceanic-noir text-deep-saffron">
        <Icon name="cube-16-solid" size={18} />
      </span>
      Arctic
    </span>
  );
}
