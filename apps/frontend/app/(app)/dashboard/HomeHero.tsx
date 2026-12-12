import type { ReactNode } from 'react';
import { formatLocalCurrency } from '../../../lib/utils/money';
import { formatUsd } from '../../../lib/state/last-visit';
import { formatSimulationDisplayFigure, SIMULATION_DISPLAY_ESTIMATE_CAPTION, type SimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';
import { computeOwnFigure, provenanceOf, type ReferenceRate } from '../../../lib/live-rate/reference-rate';
import { heroRateCaption, RATE_UNAVAILABLE } from '../../../lib/copy/reference-rate-copy';
import home from './synthetic-home.module.css';

type HomeHeroProps = {
  label: string;
  labelId: string;
  usdAmount: number;
  localHolding?: { amount: number; currency: string };
  currency?: SimulationDisplayCurrency;
  ownSimulation?: boolean;
  referenceRate?: ReferenceRate;
  figureTestId: string;
  localTestId?: string;
  testId?: string;
  selector?: ReactNode;
  loading?: boolean;
  isLoading?: boolean;
  children?: ReactNode;
};

/** §389: journey-only presentation; the canonical formatter supplies magnitude. */
export function HomeHero({ label, labelId, usdAmount, localHolding, currency = 'ZMW', ownSimulation = false, referenceRate, figureTestId, localTestId = 'local-balance', testId, selector, loading, isLoading, children }: HomeHeroProps) {
  const magnitude = formatUsd(usdAmount);
  // F5: retain the existing own-simulation sign without changing its numeric input.
  const figure = ownSimulation && usdAmount < 0 ? `$-${magnitude.slice(1)}` : magnitude;
  const Container = ownSimulation ? 'section' : 'div';
  const provenance = ownSimulation && referenceRate ? provenanceOf(referenceRate, currency) : null;
  const localFigure = provenance && referenceRate ? computeOwnFigure(usdAmount, currency, referenceRate) : null;
  return (
    <Container className={`space-y-1 ${home.position} ${home.journeyHero}`} aria-labelledby={ownSimulation ? labelId : undefined} data-testid={testId} data-component="HomeHero">
      <div className={home.balanceHeading}>
        <p id={labelId} className="text-xs font-semibold tracking-tight text-hedgr-800">{label}</p>
        {selector}
      </div>
      {localHolding ? (
        <div className={`${home.amount} tabular-nums`} data-testid={figureTestId}>{formatLocalCurrency(localHolding.amount, localHolding.currency)}</div>
      ) : loading ? (
        <div className={home.amount} data-testid="dashboard-balance-loading" aria-busy="true">
          <span className={`${home.skeleton} ${home.skeletonAmount}`} aria-hidden="true" />
          <span className={`${home.skeleton} ${home.skeletonLine}`} aria-hidden="true" />
        </div>
      ) : isLoading ? (
        <div className={`${home.amount} tabular-nums`}>…</div>
      ) : (
        <div className={`${home.amount} tabular-nums`}>
          <div data-component="UsdFigure" data-testid={ownSimulation ? undefined : figureTestId} aria-label={ownSimulation ? 'USD Balance amount' : undefined}>
            <span data-testid={ownSimulation ? figureTestId : undefined}>{figure}</span>
            <span className={home.usdSuffix} data-component="UsdSuffix"> USD</span>
          </div>
          <div className={home.localFigure} data-testid={localTestId} data-component="LocalFigure">
            {ownSimulation ? <>
              {localFigure ? <><span data-testid="local-balance-figure">≈ {localFigure}</span>{' '}</> : null}
              <span data-testid="local-balance-caption">{provenance ? heroRateCaption(provenance) : RATE_UNAVAILABLE}</span>
            </> : <>
              <span data-testid="local-balance-figure">{formatSimulationDisplayFigure(usdAmount, currency)}</span>{' '}
              <span data-testid="local-balance-caption">{SIMULATION_DISPLAY_ESTIMATE_CAPTION}</span>
            </>}
          </div>
        </div>
      )}
      {children}
    </Container>
  );
}
