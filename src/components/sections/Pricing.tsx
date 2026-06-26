import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { TIER_CONTENT } from '@/data/pricing';
import { CurrencySwitcher } from '@/components/pricing/CurrencySwitcher';
import { BillingToggle } from '@/components/pricing/BillingToggle';
import { PriceValue } from '@/components/pricing/PriceValue';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Pricing section. Currency + billing controls live in their own components
 * and mutate an external store; only the `PriceValue` nodes subscribe, so
 * switching currency/cycle never re-renders the cards. Every number is derived
 * from the pricing matrix — nothing is hardcoded.
 */
export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="bg-oceanic-noir text-arctic-powder"
    >
      <div className="container-page py-20 md:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm text-deep-saffron">Pricing</p>
          <h2
            id="pricing-heading"
            className="mt-3 font-mono text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Simple pricing that scales with you.
          </h2>
          <p className="mt-4 text-lg text-arctic-powder/70">
            Start free. Upgrade when your pipelines do.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col items-center gap-4">
          <BillingToggle />
          <CurrencySwitcher />
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TIER_CONTENT.map((tier) => {
            return (
              <article
                key={tier.id}
                className={`relative flex flex-col rounded-card border p-8 ${
                  tier.featured
                    ? 'border-deep-saffron bg-noir-700 shadow-lift'
                    : 'border-white/10 bg-white/5'
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-8 rounded-pill bg-deep-saffron px-3 py-1 font-mono text-xs font-semibold text-oceanic-noir">
                    Most popular
                  </span>
                )}
                <h3 className="font-mono text-lg font-semibold">{tier.name}</h3>
                <p className="mt-2 min-h-12 text-sm text-arctic-powder/70">
                  {tier.tagline}
                </p>

                <div className="mt-6">
                  <PriceValue tier={tier.id} />
                </div>

                <ul className="mt-8 flex flex-col gap-3 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Icon
                        name="cube-16-solid"
                        size={16}
                        className="mt-0.5 shrink-0 text-deep-saffron"
                      />
                      <span className="text-arctic-powder/85">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  as="a"
                  href="#"
                  variant={tier.featured ? 'primary' : 'secondary'}
                  size="md"
                  className="mt-8 w-full"
                >
                  {tier.cta}
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
