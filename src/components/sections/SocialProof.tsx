import type { Testimonial } from '@/data/testimonials';
import { TESTIMONIALS } from '@/data/testimonials';
import { Reveal } from '@/components/ui/Reveal';

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="mx-3 flex w-[20rem] shrink-0 flex-col rounded-card border border-line bg-surface/70 p-7 shadow-soft transition-transform duration-350 ease-[var(--ease-out-soft)] hover:scale-[1.04] hover:shadow-card sm:w-[24rem]">
      <blockquote className="text-base leading-relaxed text-ink/90">
        “{t.quote}”
      </blockquote>
      <figcaption className="mt-6 border-t border-line pt-4">
        <span className="block font-mono text-sm font-semibold">{t.author}</span>
        <span className="block text-sm text-ink-muted">
          {t.role}, {t.company}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Social proof — a continuously scrolling testimonial marquee (feedback #6).
 * The track is rendered twice for a seamless loop; hovering pauses the scroll
 * and enlarges the focused card. Reduced-motion users get a static,
 * swipeable rail instead.
 */
export function SocialProof() {
  return (
    <section
      id="customers"
      aria-labelledby="customers-heading"
      className="overflow-hidden py-20 md:py-28"
    >
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-sm text-deep-saffron">Customers</p>
          <h2
            id="customers-heading"
            className="mt-3 font-mono text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Trusted by teams that ship.
          </h2>
        </Reveal>
      </div>

      <div className="marquee mt-12 py-4">
        <ul
          className="marquee__track"
          // Duplicated content is decorative; the first set is the real list.
          aria-label="Customer testimonials"
        >
          {TESTIMONIALS.map((t) => (
            <li key={t.id}>
              <TestimonialCard t={t} />
            </li>
          ))}
          {TESTIMONIALS.map((t) => (
            <li key={`${t.id}-dup`} aria-hidden>
              <TestimonialCard t={t} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
