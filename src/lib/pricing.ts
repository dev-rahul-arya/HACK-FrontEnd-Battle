import {
  PRICING_MATRIX,
  type BillingCycle,
  type CurrencyCode,
  type TierId,
} from '@/data/pricing';

/**
 * Pure pricing engine. Stateless and side-effect free so results can be
 * safely memoised by callers and unit-tested in isolation.
 *
 *   price = baseRate × tierMultiplier × exchangeRate × tariff
 *   annual = price × discountMultiplier   (then shown per-month)
 */

export interface PriceInput {
  tier: TierId;
  currency: CurrencyCode;
  cycle: BillingCycle;
}

export interface PriceResult {
  /** Effective amount billed PER MONTH for the selected cycle. */
  perMonth: number;
  /** Total billed for the cycle (×12 for annual). */
  total: number;
  symbol: string;
  currency: CurrencyCode;
}

export function computePrice({ tier, currency, cycle }: PriceInput): PriceResult {
  const { baseRate, discountMultiplier, currencies, tiers } = PRICING_MATRIX;
  const { rate, tariff, symbol } = currencies[currency];
  const { multiplier } = tiers[tier];

  const monthly = baseRate * multiplier * rate * tariff;
  const perMonth = cycle === 'annual' ? monthly * discountMultiplier : monthly;
  const total = cycle === 'annual' ? perMonth * 12 : perMonth;

  return { perMonth, total, symbol, currency };
}

/**
 * Localised, whole-unit currency formatting (no cents — premium SaaS style).
 * Uses Intl so INR groups as 1,23,456 while USD/EUR group as 123,456.
 */
const formatterCache = new Map<CurrencyCode, Intl.NumberFormat>();

export function formatAmount(amount: number, currency: CurrencyCode): string {
  let formatter = formatterCache.get(currency);
  if (!formatter) {
    formatter = new Intl.NumberFormat(PRICING_MATRIX.currencies[currency].locale, {
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    });
    formatterCache.set(currency, formatter);
  }
  return formatter.format(Math.round(amount));
}

/** Percentage saved on annual billing — derived, never hardcoded. */
export const ANNUAL_SAVINGS_PERCENT = Math.round(
  (1 - PRICING_MATRIX.discountMultiplier) * 100,
);
