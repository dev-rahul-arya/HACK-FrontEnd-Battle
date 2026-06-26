/**
 * Single source of truth for pricing.
 *
 * Per the brief, NO price may be hardcoded in the UI — every displayed value
 * is derived from this matrix via `src/lib/pricing.ts`. Changing the matrix
 * here is the only way prices change anywhere in the app.
 */

export type CurrencyCode = 'USD' | 'EUR' | 'INR';
export type BillingCycle = 'monthly' | 'annual';
export type TierId = 'starter' | 'professional' | 'enterprise';

export interface CurrencyConfig {
  symbol: string;
  /** FX rate relative to the USD base rate. */
  rate: number;
  /** Regional tariff multiplier. */
  tariff: number;
  /** ISO code used for grouping the locale (digits formatting). */
  locale: string;
}

export interface TierConfig {
  multiplier: number;
}

export interface PricingMatrix {
  baseRate: number;
  /** Applied to the monthly price to derive the effective annual price. */
  discountMultiplier: number;
  currencies: Record<CurrencyCode, CurrencyConfig>;
  tiers: Record<TierId, TierConfig>;
}

export const PRICING_MATRIX: PricingMatrix = {
  baseRate: 49,
  discountMultiplier: 0.8,
  currencies: {
    USD: { symbol: '$', rate: 1.0, tariff: 1.0, locale: 'en-US' },
    EUR: { symbol: '€', rate: 0.85, tariff: 0.92, locale: 'de-DE' },
    INR: { symbol: '₹', rate: 83.0, tariff: 0.75, locale: 'en-IN' },
  },
  tiers: {
    starter: { multiplier: 1.0 },
    professional: { multiplier: 1.8 },
    enterprise: { multiplier: 3.2 },
  },
};

/** Presentation metadata for each tier — content only, never prices. */
export interface TierContent {
  id: TierId;
  name: string;
  tagline: string;
  /** Highlights the recommended plan in the UI. */
  featured?: boolean;
  cta: string;
  features: string[];
}

export const TIER_CONTENT: readonly TierContent[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For individuals validating their first automated pipeline.',
    cta: 'Start free trial',
    features: [
      '3 active pipelines',
      '10k rows / run',
      'Community connectors',
      'Email support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'For teams shipping production workflows at scale.',
    featured: true,
    cta: 'Start free trial',
    features: [
      'Unlimited pipelines',
      '5M rows / run',
      'All premium connectors',
      'Role-based access control',
      'Priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For organizations with security & compliance needs.',
    cta: 'Talk to sales',
    features: [
      'Everything in Professional',
      'Dedicated compute',
      'SSO / SAML & audit logs',
      'On-prem & VPC deployment',
      '99.99% uptime SLA',
    ],
  },
];
