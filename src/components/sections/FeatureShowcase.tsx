import { useState } from 'react';
import { FEATURES } from '@/data/features';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { BentoGrid } from '@/components/features/BentoGrid';
import { Accordion } from '@/components/features/Accordion';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Feature showcase. The active-feature id is owned here and shared by both the
 * desktop Bento Grid and the mobile Accordion, so it survives the layout swap:
 * hover card #4 on desktop → resize to mobile → Accordion item #4 is open.
 */
export function FeatureShowcase() {
  const isMobile = useIsMobile();
  const [activeId, setActiveId] = useState<string | null>(FEATURES[0].id);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="container-page py-20 md:py-28"
    >
      <Reveal className="max-w-2xl">
        <p className="font-mono text-sm text-deep-saffron">Platform</p>
        <h2
          id="features-heading"
          className="mt-3 font-mono text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Everything you need to ship data products.
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          One platform for pipelines, automation, insight, and governance —
          built for engineers, trusted by security teams.
        </p>
      </Reveal>

      <div className="mt-12">
        {isMobile ? (
          <Accordion activeId={activeId} onToggle={setActiveId} />
        ) : (
          <BentoGrid activeId={activeId} onActivate={setActiveId} />
        )}
      </div>
    </section>
  );
}
