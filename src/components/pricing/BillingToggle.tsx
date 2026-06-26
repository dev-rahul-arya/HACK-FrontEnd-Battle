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
    <div className="inline-flex items-center gap-3">
      <div
        role="radiogroup"
        aria-label="Billing cycle"
        className="inline-flex items-center gap-1 rounded-pill border border-white/15 bg-white/5 p-1"
      >
        {OPTIONS.map((option) => {
          const active = option.id === cycle;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setCycle(option.id)}
              className={`min-h-9 rounded-pill px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                active
                  ? 'bg-arctic-powder text-oceanic-noir'
                  : 'text-arctic-powder/70 hover:text-arctic-powder'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <span className="rounded-pill bg-deep-saffron/15 px-2.5 py-1 font-mono text-xs text-deep-saffron">
        Save {ANNUAL_SAVINGS_PERCENT}%
      </span>
    </div>
  );
}
