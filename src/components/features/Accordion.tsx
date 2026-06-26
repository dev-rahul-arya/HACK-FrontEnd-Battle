import { Icon } from '@/components/ui/Icon';
import { FEATURES } from '@/data/features';

interface AccordionProps {
  activeId: string | null;
  /** Pass an id to open it, or null to collapse. Enforces one open panel. */
  onToggle: (id: string | null) => void;
}

/**
 * Mobile Accordion. Renders the SAME `FEATURES` data as the Bento Grid and
 * reads the SAME `activeId`, so an item hovered on desktop is already expanded
 * here after a resize. Only one panel is open at a time; headers are full-width
 * 44px+ touch targets; the panel animates via grid-rows (smooth, no measuring).
 */
export function Accordion({ activeId, onToggle }: AccordionProps) {
  return (
    <ul className="flex flex-col gap-3">
      {FEATURES.map((feature) => {
        const open = feature.id === activeId;
        const headerId = `acc-h-${feature.id}`;
        const panelId = `acc-p-${feature.id}`;
        return (
          <li
            key={feature.id}
            className={`overflow-hidden rounded-card border bg-surface/60 transition-colors duration-250 ${
              open ? 'border-deep-saffron' : 'border-line'
            }`}
          >
            <h3>
              <button
                type="button"
                id={headerId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => onToggle(open ? null : feature.id)}
                className="flex min-h-14 w-full items-center gap-4 px-5 py-4 text-left"
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-150 ${
                    open
                      ? 'bg-deep-saffron text-oceanic-noir'
                      : 'bg-line text-ink'
                  }`}
                >
                  <Icon name={feature.icon} size={20} />
                </span>
                <span className="flex-1 font-mono text-base font-semibold">
                  {feature.title}
                </span>
                <Icon
                  name="chevron-down"
                  size={20}
                  className={`shrink-0 text-ink-muted transition-transform duration-250 ease-[var(--ease-out-soft)] ${
                    open ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              className="grid transition-[grid-template-rows] duration-350 ease-[var(--ease-out-soft)]"
              style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-ink-muted">
                  {feature.detail}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
