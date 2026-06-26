import { PRICING_MATRIX, type CurrencyCode } from '@/data/pricing';
import { setCurrency, usePricingSelection } from '@/lib/pricingStore';

// Explicit display order (USD, INR, EUR) rather than object-key order.
const CURRENCIES: CurrencyCode[] = ['USD', 'INR', 'EUR'];

/** Segmented control for currency. Subscribes only to the `currency` slice. */
export function CurrencySwitcher() {
  const currency = usePricingSelection((s) => s.currency);

  return (
    <div
      role="radiogroup"
      aria-label="Currency"
      className="inline-flex items-center gap-1 rounded-pill border border-white/15 bg-white/5 p-1"
    >
      {CURRENCIES.map((code) => {
        const active = code === currency;
        return (
          <button
            key={code}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setCurrency(code)}
            className={`min-h-9 rounded-pill px-3 py-1.5 font-mono text-xs font-medium transition-colors duration-150 ${
              active
                ? 'bg-deep-saffron text-oceanic-noir'
                : 'text-arctic-powder/70 hover:text-arctic-powder'
            }`}
          >
            {PRICING_MATRIX.currencies[code].symbol} {code}
          </button>
        );
      })}
    </div>
  );
}
