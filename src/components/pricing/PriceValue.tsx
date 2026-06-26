import type { TierId } from '@/data/pricing';
import { computePrice, formatAmount } from '@/lib/pricing';
import { usePricingSelection } from '@/lib/pricingStore';

/**
 * The single live "price node" for a tier. This is the ONLY part of a pricing
 * card that subscribes to the selection store, so changing currency or billing
 * cycle re-renders just these numbers — never the card, features, or CTA.
 */
export function PriceValue({ tier }: { tier: TierId }) {
  const { currency, cycle } = usePricingSelection((s) => s);
  const price = computePrice({ tier, currency, cycle });

  return (
    <p className="flex items-baseline gap-1" aria-live="polite">
      <span className="font-mono text-4xl font-semibold tabular-nums">
        {price.symbol}
        {formatAmount(price.perMonth, price.currency)}
      </span>
      <span className="text-sm text-arctic-powder/60">/mo</span>
      {cycle === 'annual' && (
        <span className="ml-1 text-xs text-arctic-powder/50">
          billed {price.symbol}
          {formatAmount(price.total, price.currency)}/yr
        </span>
      )}
    </p>
  );
}
