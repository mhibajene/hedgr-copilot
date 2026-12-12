import { frozenRateText, glanceRateText, rateAsOfDate, RATE_FENCE, rateValueText, staleRateText } from '../../../lib/copy/reference-rate-copy';
import type { RateProvenance } from '../../../lib/live-rate/reference-rate';
import { RateProviderLink } from './RateAttribution';

export function LiveRateRow({ rate }: { rate: RateProvenance }) {
  return (
    <dl>
      <dt>Daily rate</dt>
      <dd>{rateValueText(rate)}</dd>
      <dd>{rate.mode === 'frozen' ? frozenRateText(rate.asOf) : rate.mode === 'stale'
        ? <>Last known rate. {staleRateText(rate.asOf)} {RATE_FENCE}</>
        : <>As of {rateAsOfDate(rate.asOf)}. {RATE_FENCE}</>}</dd>
      <dd><RateProviderLink /></dd>
    </dl>
  );
}

export function DailyRateGlance({ rate }: { rate: RateProvenance }) {
  return (
    <p className="text-sm leading-relaxed text-hedgr-600" data-component="RateLine">
      {rate.mode === 'frozen' ? `Daily rate: ${rateValueText(rate)}.` : glanceRateText(rate)} <RateProviderLink />.
    </p>
  );
}
