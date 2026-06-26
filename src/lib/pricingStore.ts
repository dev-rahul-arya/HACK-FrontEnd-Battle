import { useSyncExternalStore } from 'react';
import type { BillingCycle, CurrencyCode } from '@/data/pricing';

/**
 * Tiny external store for the pricing selection (currency + billing cycle).
 *
 * Why not component state? The brief requires that changing currency/cycle
 * updates ONLY the price nodes — not the whole pricing section, cards, or
 * feature lists. By holding selection outside React and subscribing via
 * `useSyncExternalStore` with a selector, only the components that read a
 * changed slice re-render. The cards themselves never subscribe, so they
 * never re-render or reflow.
 */

export interface PricingSelection {
  currency: CurrencyCode;
  cycle: BillingCycle;
}

let state: PricingSelection = { currency: 'USD', cycle: 'monthly' };
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setCurrency(currency: CurrencyCode) {
  if (currency === state.currency) return;
  state = { ...state, currency };
  emit();
}

export function setCycle(cycle: BillingCycle) {
  if (cycle === state.cycle) return;
  state = { ...state, cycle };
  emit();
}

/**
 * Subscribe to a derived slice of the selection. The component re-renders only
 * when the selected value changes (compared with Object.is), keeping currency
 * and billing updates surgically scoped.
 */
export function usePricingSelection<T>(selector: (s: PricingSelection) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  );
}
