import {
  PURPOSE_RATE_DIALOG_FIRST, PURPOSE_RATE_GLANCE_DIFFERENT, PURPOSE_RATE_GLANCE_SAME, purposeSameRateText,
} from '../../../lib/copy/purpose-currency-read-copy';
import { computeOwnFigure, type RateSnapshot, type ReferenceRate } from '../../../lib/live-rate/reference-rate';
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

type PurposeMeaningProps = {
  currency: SimulationDisplayCurrency;
  rateLineOnHome: boolean;
  referenceRate: ReferenceRate;
  earlier: Exclude<ReferenceRate, { mode: 'unavailable' }>;
  usd: string;
  usdAmount: number;
  earlierDate: string;
  currentDate: string;
};

export function PurposeMeaning({
  currency, rateLineOnHome, referenceRate, earlier, usd, usdAmount, earlierDate, currentDate,
}: PurposeMeaningProps) {
  const intent = useSimulationIntent();
  const showPurpose = rateLineOnHome && currency === 'ZMW' && (intent === 'reserve' || intent === 'purchase');
  const sameRate = showPurpose && referenceRate.mode === 'live' && earlier.rates.ZMW === referenceRate.rates.ZMW;
  const earlierFigure = computeOwnFigure(usdAmount, currency, earlier);

  return (
    <>
      {showPurpose ? <p>{PURPOSE_RATE_DIALOG_FIRST}</p> : null}
      <p>Daily rate on {earlierDate}</p>
      <p>Daily rate on {currentDate}</p>
      {sameRate ? (
        <p>{purposeSameRateText(usd, earlierFigure!, earlierDate, currentDate)}</p>
      ) : (
        <p>The same {usd} shows as {earlierFigure} at the {earlierDate} rate and {computeOwnFigure(usdAmount, currency, referenceRate)} at the {currentDate} rate. The US dollar amount hasn&apos;t changed; only the rate has.</p>
      )}
    </>
  );
}
