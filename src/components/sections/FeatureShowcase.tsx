import { Icon } from '@/components/ui/Icon';
import { FEATURES } from '@/data/features';

/**
 * SCAFFOLD — renders the shared feature dataset as a simple grid.
 *
 * Post-resume "actual work" replaces this with the real responsive
 * Bento Grid (desktop) ⇄ Accordion (mobile) that share active-item state
 * across the breakpoint. The data contract (`FEATURES`) is already final, so
 * that work is purely presentational.
 */
export function FeatureShowcase() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="container-page py-20 md:py-28"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-sm text-deep-saffron">Platform</p>
        <h2
          id="features-heading"
          className="mt-3 font-mono text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Everything you need to ship data products.
        </h2>
        <p className="mt-4 text-lg text-noir-500">
          One platform for pipelines, automation, insight, and governance —
          built for engineers, trusted by security teams.
        </p>
      </div>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <li
            key={feature.id}
            className="card-interactive group rounded-card border border-mystic-mint bg-white/60 p-6 shadow-soft"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-mystic-mint text-oceanic-noir transition-colors duration-150 group-hover:bg-deep-saffron">
              <Icon name={feature.icon} size={22} />
            </span>
            <h3 className="mt-5 font-mono text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-noir-500">
              {feature.summary}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
