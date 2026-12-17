import { useRef, useState } from 'react';
import { LiveRateRow } from './LiveRateRow';
import { formatExampleRateLine } from './RateLine';
import wallet from '../research-wallet.module.css';
import type { SimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';
import { computeRateFigure, formatRateCents, ZMW_EXAMPLE_RATES } from '../../../lib/narrative/simulation-currency-insight';
import styles from './currency-insight.module.css';

import {
  RATE_CALCULATION, RATE_SLIDER_LABEL, RATE_SLIDER_LIMIT,
  rateAsOfDate, rateValueText,
} from '../../../lib/copy/reference-rate-copy';
import { computeOwnFigure, provenanceOf, type RateSnapshot, type ReferenceRate } from '../../../lib/live-rate/reference-rate';
import { formatLocalCurrency } from '../../../lib/utils/money';
import { useSimulationIntent } from '../../../lib/state/simulation-intent';
import { PURPOSE_RATE_DIALOG_FIRST, purposeSameRateText } from '../../../lib/copy/purpose-currency-read-copy';

const WHAT_IF_STEPS = [-1, 0, 1] as const;

type CurrencyInsightProps = {
  usdAmount: number;
  currency: SimulationDisplayCurrency;
  latestDisplayRate?: number;
  referenceRate?: ReferenceRate;
  ready: boolean;
  pending?: boolean;
  previousReferenceRate?: RateSnapshot | null;
  rateLineOnHome?: boolean;
};

export function CurrencyInsight({
  usdAmount, currency, latestDisplayRate = NaN, ready, pending = false, rateLineOnHome = false, referenceRate, previousReferenceRate,
}: CurrencyInsightProps) {
  const intent = useSimulationIntent();
  const showPurpose = rateLineOnHome && currency === 'ZMW' && (intent === 'reserve' || intent === 'purchase');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [stop, setStop] = useState(1);
  const [opened, setOpened] = useState(false);
  if (!ready) return null;

  const provenance = referenceRate ? provenanceOf(referenceRate, currency) : null;
  const delta = WHAT_IF_STEPS[stop] ?? 0;
  const selectedRate = referenceRate
    ? provenance ? provenance.rate * (10 + delta) / 10 : NaN
    : currency === 'ZMW' ? ZMW_EXAMPLE_RATES[stop] : latestDisplayRate;
  const result = computeRateFigure({ usdAmount, rate: selectedRate, pending });
  const validDisplayRate = referenceRate ? provenance !== null : Number.isFinite(latestDisplayRate) && latestDisplayRate > 0;
  if (result.kind !== 'figure' || !validDisplayRate) {
    return <section className={styles.context} aria-label="Currency context" data-testid="currency-insight">
      <p data-testid="currency-insight-headline">{result.kind === 'empty' ? 'No position to compare yet.' : 'Currency comparison unavailable.'}</p>
      {result.kind === 'unavailable' && (!referenceRate || validDisplayRate || pending || !Number.isFinite(usdAmount) || usdAmount < 0) ? <p>{result.reason}</p>
        : !referenceRate && !validDisplayRate ? <p>The latest example rate is unavailable.</p> : null}
    </section>;
  }
  const localFigure = referenceRate ? computeOwnFigure(usdAmount, currency, referenceRate, delta) : `${currency} ${formatRateCents(result.cents)}`;
  const earlier = referenceRate?.mode === 'live' && previousReferenceRate &&
    previousReferenceRate.asOf.slice(0, 10) < referenceRate.asOf.slice(0, 10)
    ? { ...previousReferenceRate, mode: 'live' as const, provider: referenceRate.provider }
    : null;
  const currentDate = provenance ? rateAsOfDate(provenance.asOf) : '';
  const earlierDate = earlier ? rateAsOfDate(earlier.asOf) : '';
  const stopLabels = ['10% lower', provenance?.mode === 'stale' ? 'Last known rate' : 'Daily rate', '10% higher'];
  const usd = `$${formatLocalCurrency(usdAmount)}`;
  return (
    <section className={styles.context} aria-label="Currency context" data-testid="currency-insight">
      <button ref={triggerRef} type="button" className={styles.launcher} aria-label="Currency context" aria-describedby="currency-context-description" aria-haspopup="dialog" onClick={() => {
        setStop(1);
        setOpened(true);
        dialogRef.current?.showModal();
      }}>
        <span>Currency context</span>
        <span id="currency-context-description" className={styles.launcherSubtitle}>{referenceRate ? RATE_SLIDER_LABEL : 'Try example exchange rates'}</span>
      </button>
      <dialog ref={dialogRef} className={`${wallet.dialog} ${styles.dialog}`} aria-labelledby="currency-context-title" onClose={() => { setOpened(false); triggerRef.current?.focus(); }} onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll<HTMLElement>('button, input, summary');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }}>
        <div className={wallet.dialogStrip}>Simulation · No real money</div>
        <div className={wallet.page}>
          <div className={wallet.dialogHeader}>
            <button type="button" onClick={() => dialogRef.current?.close()}>Back to Home</button>
            <h2 id="currency-context-title">Currency context</h2>
          </div>
          {opened ? <>
          <div className={styles.card} data-testid="currency-rate-card">
            <p className={styles.usd}>${usdAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <p className={styles.local} data-testid="currency-rate-figure" aria-live="polite" aria-atomic="true">≈ {localFigure}</p>
          </div>
          {provenance ? <div className={styles.slider}>
            <label htmlFor="currency-example-rate">{RATE_SLIDER_LABEL}</label>
            <input id="currency-example-rate" type="range" min="0" max="2" step="1" value={stop} aria-valuetext={`${delta === 0 ? 'Example rate' : stopLabels[stop]}: ${rateValueText({ ...provenance, rate: selectedRate })}.`} onChange={event => setStop(Number(event.currentTarget.value))} />
            <div className={styles.stops}>{stopLabels.map(label => <span key={label}>{label}</span>)}</div>
            <p className={styles.limit}>{RATE_SLIDER_LIMIT}</p>
          </div> : currency === 'ZMW' ? <div className={styles.slider}>
            <label htmlFor="currency-example-rate">Try an example rate</label>
            <input id="currency-example-rate" type="range" min="0" max="2" step="1" value={stop} aria-valuetext={`Example rate ZMW ${selectedRate} per US dollar, about ${localFigure}`} onChange={event => setStop(Number(event.currentTarget.value))} />
            <div className={styles.stops}>{ZMW_EXAMPLE_RATES.map(rate => <span key={rate}>ZMW {rate}</span>)}</div>
            <p className={styles.limit}>Three example rates. Not a live rate and not a forecast.</p>
          </div> : !rateLineOnHome ? <p className={styles.limit}>{formatExampleRateLine(currency, latestDisplayRate)}</p> : null}
          <section className={styles.meaning}>
            <h2>What this means</h2>
            {earlier && referenceRate ? <>
              {showPurpose ? <p>{PURPOSE_RATE_DIALOG_FIRST}</p> : null}
              <p>Daily rate on {earlierDate}</p>
              <p>Daily rate on {currentDate}</p>
              {showPurpose && referenceRate.mode === 'live' && earlier.rates.ZMW === referenceRate.rates.ZMW ? (
                <p>{purposeSameRateText(usd, computeOwnFigure(usdAmount, currency, earlier)!, earlierDate, currentDate)}</p>
              ) : (
                <p>The same {usd} shows as {computeOwnFigure(usdAmount, currency, earlier)} at the {earlierDate} rate and {computeOwnFigure(usdAmount, currency, referenceRate)} at the {currentDate} rate. The US dollar amount hasn&apos;t changed; only the rate has.</p>
              )}
            </> : <p>{provenance ? `The USD amount is shown at the daily rate for ${currentDate}.` : 'The dollar amount is the same at each rate. The rate sets the local figure.'}</p>}
          </section>
          {provenance ? <LiveRateRow rate={provenance} /> : null}
          <details className={styles.calculation}><summary>How this is calculated</summary>
            <p>{provenance ? RATE_CALCULATION : 'Your US dollar amount is multiplied by each example rate and rounded to two decimal places. Deposits, withdrawals, fees and spreads are not included. This is not your account history or live market data. No money moves.'}</p>
          </details>
          </> : null}
        </div>
      </dialog>
    </section>
  );
}
