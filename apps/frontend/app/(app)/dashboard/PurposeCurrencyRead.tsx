import { PURPOSE_RATE_GLANCE_DIFFERENT, PURPOSE_RATE_GLANCE_SAME } from '../../../lib/copy/purpose-currency-read-copy';
import type { RateSnapshot, ReferenceRate } from '../../../lib/live-rate/reference-rate';
import type { SimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';
import { useSimulationIntent } from '../../../lib/state/simulation-intent';

type PurposeCurrencyReadProps = {
  currency: SimulationDisplayCurrency;
  referenceRate: ReferenceRate;
  previousReferenceRate: RateSnapshot | null;
  usdAmount: number;
  pending: boolean;
};

export function PurposeCurrencyRead({ currency, referenceRate, previousReferenceRate, usdAmount, pending }: PurposeCurrencyReadProps) {
  const intent = useSimulationIntent();
  if ((intent !== 'reserve' && intent !== 'purchase') || currency !== 'ZMW' ||
      pending || !Number.isFinite(usdAmount) || usdAmount <= 0 ||
      referenceRate.mode !== 'live' || !previousReferenceRate ||
      previousReferenceRate.asOf.slice(0, 10) >= referenceRate.asOf.slice(0, 10)) return null;

  return (
    <p className="text-sm leading-relaxed text-hedgr-600">
      {referenceRate.rates.ZMW === previousReferenceRate.rates.ZMW ? PURPOSE_RATE_GLANCE_SAME : PURPOSE_RATE_GLANCE_DIFFERENT}
    </p>
  );
}
