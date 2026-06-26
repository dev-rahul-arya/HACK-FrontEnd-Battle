import type { BillingCycle } from '@/data/pricing';
import { ANNUAL_SAVINGS_PERCENT } from '@/lib/pricing';
import { setCycle, usePricingSelection } from '@/lib/pricingStore';

const OPTIONS: { id: BillingCycle; label: string }[] = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'annual', label: 'Annual' },
];

/** Monthly / Annual switch. Subscribes only to the `cycle` slice. */
export function BillingToggle() {
  const cycle = usePricingSelection((s) => s.cycle);

  return (
    <div
      role="radiogroup"
      aria-label="Billing cycle"
      className="inline-flex items-center gap-1 rounded-pill border border-white/15 bg-white/5 p-1"
    >
      {OPTIONS.map((option) => {
        const active = option.id === cycle;
        const isAnnual = option.id === 'annual';
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setCycle(option.id)}
            className={`inline-flex min-h-9 items-center gap-2 rounded-pill px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
              active
                ? 'bg-arctic-powder text-oceanic-noir'
                : 'text-arctic-powder/70 hover:text-arctic-powder'
            }`}
          >
            {option.label}
            {isAnnual && (
              <span
                className={`rounded-pill px-1.5 py-0.5 font-mono text-[0.65rem] leading-none ${
                  active
                    ? 'bg-deep-saffron text-oceanic-noir'
                    : 'bg-deep-saffron/20 text-deep-saffron'
                }`}
              >
                −{ANNUAL_SAVINGS_PERCENT}%
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
