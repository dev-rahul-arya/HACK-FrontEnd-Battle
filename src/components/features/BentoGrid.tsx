import { Icon } from '@/components/ui/Icon';
import { useInView } from '@/hooks/useInView';
import { FEATURES } from '@/data/features';

interface BentoGridProps {
  activeId: string | null;
  onActivate: (id: string) => void;
}

/**
 * Desktop Bento Grid. Hover OR keyboard-focus activates a card, which reveals
 * its detail and elevates it. `activeId` is owned by the parent, so the same
 * value drives the mobile Accordion after a resize (state persistence).
 */
export function BentoGrid({ activeId, onActivate }: BentoGridProps) {
  const { ref, inView } = useInView<HTMLUListElement>({ threshold: 0.1 });

  return (
    <ul
      ref={ref}
      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 ${
        inView ? 'reveal-on' : ''
      }`}
    >
      {FEATURES.map((feature, i) => {
        const active = feature.id === activeId;
        return (
          <li
            key={feature.id}
            className="reveal-item"
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <button
              type="button"
              aria-pressed={active}
              onMouseEnter={() => onActivate(feature.id)}
              onFocus={() => onActivate(feature.id)}
              className={`card-interactive flex h-full min-h-[11.5rem] w-full flex-col items-start rounded-card border p-6 text-left ${
                active
                  ? 'border-deep-saffron bg-surface shadow-card'
                  : 'border-line bg-surface/60 shadow-soft'
              }`}
            >
              <span
                className={`grid size-11 place-items-center rounded-xl transition-colors duration-150 ${
                  active
                    ? 'bg-deep-saffron text-oceanic-noir'
                    : 'bg-line text-ink'
                }`}
              >
                <Icon name={feature.icon} size={22} />
              </span>

              <h3 className="mt-5 font-mono text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-muted">
                {feature.summary}
              </p>

              {/* Detail reveal — animates grid rows 0fr → 1fr (no reflow jank). */}
              <div
                className="grid transition-[grid-template-rows] duration-350 ease-[var(--ease-out-soft)]"
                style={{ gridTemplateRows: active ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p className="max-w-prose pt-3 text-sm leading-relaxed text-ink/80">
                    {feature.detail}
                  </p>
                </div>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
