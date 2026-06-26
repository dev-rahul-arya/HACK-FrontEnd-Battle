import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { CountUp } from '@/components/ui/CountUp';
import { useInView } from '@/hooks/useInView';
import { STATS } from '@/data/testimonials';

/**
 * Hero — first meaningful paint target. Copy + structure are final; richer
 * entrance motion / product visual arrive in the post-resume polish pass.
 */
export function Hero() {
  const stats = useInView<HTMLDListElement>({ threshold: 0.4 });
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      <div className="container-page grid gap-16 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="animate-fade-rise">
          <span className="inline-flex items-center gap-2 rounded-pill border border-mystic-mint bg-mystic-mint/50 px-3 py-1 font-mono text-xs text-noir-500">
            <Icon name="arrow-trending-up" size={14} className="text-deep-saffron" />
            Now with AI forecasting
          </span>

          <h1
            id="hero-heading"
            className="mt-6 font-mono text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Turn raw data into automated workflows.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-noir-500">
            Arctic is the AI-native platform that builds, runs, and monitors
            production-grade data pipelines — so your team ships insight in
            minutes, not weeks.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button as="a" href="#pricing" variant="primary" size="lg">
              Start free trial
            </Button>
            <Button as="a" href="#features" variant="ghost" size="lg">
              Explore the platform
              <Icon name="chevron-right" size={16} />
            </Button>
          </div>
        </div>

        {/* Product visual placeholder — replaced with a real mock in polish pass. */}
        <div
          aria-hidden
          className="animate-fade-rise rounded-card border border-mystic-mint bg-white/60 p-2 shadow-card"
        >
          <div className="grid aspect-[4/3] place-items-center rounded-[1.1rem] bg-gradient-to-br from-mystic-mint/60 to-arctic-powder">
            <Icon name="chart-pie" size={88} className="text-oceanic-noir/30" />
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="border-y border-mystic-mint/60 bg-white/40">
        <dl
          ref={stats.ref}
          className="container-page grid grid-cols-2 gap-6 py-8 sm:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.id} className="text-center sm:text-left">
              <dt className="font-mono text-2xl font-semibold text-oceanic-noir sm:text-3xl">
                <CountUp value={stat.value} start={stats.inView} />
              </dt>
              <dd className="mt-1 text-sm text-noir-500">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
