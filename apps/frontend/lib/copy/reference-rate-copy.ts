import type { RateProvenance } from '../live-rate/reference-rate';
import { formatLocalCurrency } from '../utils/money';

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
});

export const rateAsOfDate = (asOf: string) => dateFormatter.format(new Date(asOf));
export const rateValueText = ({ rate, code }: RateProvenance) => `1 USD = ${formatLocalCurrency(rate)} ${code}`;

export const RATE_UNAVAILABLE = "The daily rate isn't available right now. Figures are shown in US dollars only.";
export const RATE_PROVIDER_CREDIT = 'Rates By Exchange Rate API';
export const RATE_SLIDER_LABEL = 'What if the daily rate moved?';
export const RATE_SLIDER_LIMIT = 'Two what-if rates, 10% either side of the daily rate. Not a forecast and not a likely range.';
export const RATE_CALCULATION = 'These figures use the daily rate from Exchange Rate API, which updates about once a day. Each US dollar amount is converted at that rate. A deposit keeps the rate from the day it was recorded. They are not your account history.';
export const RATE_HOME_DISCLOSURE = 'The daily rate shown on Home is used for the figures in this simulation.';
export const RATE_FENCE = 'Not a live rate.';

export const staleRateText = (asOf: string) => `Not updated since ${rateAsOfDate(asOf)}.`;
export const frozenRateText = (asOf: string) =>
  `Rates fixed at the daily rate for ${rateAsOfDate(asOf)}, so everyone in this study sees the same figures. Not a live rate.`;

export function heroRateCaption(provenance: RateProvenance): string {
  const date = rateAsOfDate(provenance.asOf);
  if (provenance.mode === 'frozen') return frozenRateText(provenance.asOf);
  return provenance.mode === 'stale'
    ? `Shown at the last known daily rate, from ${date}.`
    : `Shown at the daily rate for ${date}.`;
}

export function glanceRateText(provenance: RateProvenance): string {
  if (provenance.mode === 'stale') {
    return `Daily rate: ${rateValueText(provenance)}. ${staleRateText(provenance.asOf)} Not a live rate, a central-bank rate or a quote you could get.`;
  }
  return `Daily rate: ${rateValueText(provenance)}, as of ${rateAsOfDate(provenance.asOf)}. Not a live rate, a central-bank rate or a quote you could get.`;
}

export const depositRateAsOf = (asOf: string) => `Rate as of ${rateAsOfDate(asOf)}, recorded with this deposit.`;
export const depositUsdReason = (asOf?: string) => asOf
  ? `The daily rate hasn't updated since ${rateAsOfDate(asOf)}, so this deposit is entered in US dollars.`
  : "The daily rate isn't available right now, so this deposit is entered in US dollars.";
export const withdrawalRateAsOf = ({ mode, asOf }: RateProvenance) => mode === 'stale'
  ? `Estimate at the last known daily rate, from ${rateAsOfDate(asOf)}.`
  : `Estimate at the daily rate for ${rateAsOfDate(asOf)}.`;
