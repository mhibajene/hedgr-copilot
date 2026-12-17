import { reverseReferenceRateAmountRuntime } from './journey-amount-preservation';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

// PLAN-INTENT-READ-001-TEST-AMENDMENT-001 exact R1 changes and fetched-main bytes.
export const PURPOSE_READ_EDITS: Record<string, readonly (readonly [string, string])[]> = {
  "app/(app)/dashboard/page.tsx": [
    [
      "import { DailyRateGlance } from \"./LiveRateRow\";\n",
      "import { DailyRateGlance } from \"./LiveRateRow\";\nimport { PurposeCurrencyRead } from \"./PurposeCurrencyRead\";\n"
    ],
    [
      "            {ownRateLine}\n",
      "            {ownRateLine}\n            {ownRateLine && currencyContextVisible ? (\n              <PurposeCurrencyRead\n                currency={displayCurrency}\n                referenceRate={referenceRate}\n                previousReferenceRate={previousReferenceRate}\n                usdAmount={total}\n                pending={currencyComparisonPending}\n              />\n            ) : null}\n"
    ]
  ],
  "app/(app)/dashboard/CurrencyInsight.tsx": [
    [
      "import { formatLocalCurrency } from '../../../lib/utils/money';\n\nconst WHAT_IF_STEPS = [-1, 0, 1] as const;\n\ntype CurrencyInsightProps = {\n  usdAmount: number;\n  currency: SimulationDisplayCurrency;\n  latestDisplayRate?: number;\n  referenceRate?: ReferenceRate;\n  ready: boolean;\n  pending?: boolean;\n  previousReferenceRate?: RateSnapshot | null;\n  rateLineOnHome?: boolean;\n};\n\nexport function CurrencyInsight({\n  usdAmount, currency, latestDisplayRate = NaN, ready, pending = false, rateLineOnHome = false, referenceRate, previousReferenceRate,\n}: CurrencyInsightProps) {\n",
      "import { formatLocalCurrency } from '../../../lib/utils/money';\nimport { useSimulationIntent } from '../../../lib/state/simulation-intent';\nimport { PURPOSE_RATE_DIALOG_FIRST, purposeSameRateText } from '../../../lib/copy/purpose-currency-read-copy';\n\nconst WHAT_IF_STEPS = [-1, 0, 1] as const;\n\ntype CurrencyInsightProps = {\n  usdAmount: number;\n  currency: SimulationDisplayCurrency;\n  latestDisplayRate?: number;\n  referenceRate?: ReferenceRate;\n  ready: boolean;\n  pending?: boolean;\n  previousReferenceRate?: RateSnapshot | null;\n  rateLineOnHome?: boolean;\n};\n\nexport function CurrencyInsight({\n  usdAmount, currency, latestDisplayRate = NaN, ready, pending = false, rateLineOnHome = false, referenceRate, previousReferenceRate,\n}: CurrencyInsightProps) {\n  const intent = useSimulationIntent();\n  const showPurpose = rateLineOnHome && currency === 'ZMW' && (intent === 'reserve' || intent === 'purchase');\n"
    ],
    [
      "            {earlier && referenceRate ? <>\n              <p>Daily rate on {earlierDate}</p>\n              <p>Daily rate on {currentDate}</p>\n              <p>The same {usd} shows as {computeOwnFigure(usdAmount, currency, earlier)} at the {earlierDate} rate and {computeOwnFigure(usdAmount, currency, referenceRate)} at the {currentDate} rate. The US dollar amount hasn&apos;t changed; only the rate has.</p>\n",
      "            {earlier && referenceRate ? <>\n              {showPurpose ? <p>{PURPOSE_RATE_DIALOG_FIRST}</p> : null}\n              <p>Daily rate on {earlierDate}</p>\n              <p>Daily rate on {currentDate}</p>\n              {showPurpose && referenceRate.mode === 'live' && earlier.rates.ZMW === referenceRate.rates.ZMW ? (\n                <p>{purposeSameRateText(usd, computeOwnFigure(usdAmount, currency, earlier)!, earlierDate, currentDate)}</p>\n              ) : (\n                <p>The same {usd} shows as {computeOwnFigure(usdAmount, currency, earlier)} at the {earlierDate} rate and {computeOwnFigure(usdAmount, currency, referenceRate)} at the {currentDate} rate. The US dollar amount hasn&apos;t changed; only the rate has.</p>\n              )}\n"
    ]
  ]
};
const PURPOSE_READ_BASE: Record<string, string> = {
  "app/(app)/dashboard/page.tsx": "e498524cb7f7369cf14384931b81171b2a80d28f9287549981c36a4f3b006ed0",
  "app/(app)/dashboard/CurrencyInsight.tsx": "a30ba2bd369353c673bcc51b4338665e738490201a28dd3106015638147b8315"
};

export function reversePurposeReadRuntime(path: string, value: string): string {
  const edits = PURPOSE_READ_EDITS[path];
  if (!edits) return value;
  for (const [before, after] of [...edits].reverse()) {
    if (value.split(after).length !== 2) throw new Error(`PLAN-INTENT-READ-001 literal count mismatch: ${path}`);
    value = value.replace(after, () => before);
  }
  if (createHash('sha256').update(value).digest('hex') !== PURPOSE_READ_BASE[path]) {
    throw new Error(`PLAN-INTENT-READ-001 unrelated source drift: ${path}`);
  }
  return value;
}

// HOME-DAILY-RATE-001 exact ReferenceRate changes.
const REFERENCERATE_EDITS: Record<string, readonly (readonly [string, string])[]> = {
  "app/(app)/dashboard/page.tsx": [
    [
      "\"use client\";\n\nimport { getSimulationDisplayCurrency, getSimulationDisplayRate, setSimulationDisplayCurrency, useSimulationDisplayCurrency } from \"../../../lib/state/simulation-display-currency\";\nimport finish from '../product-finish.module.css';\nimport home from './synthetic-home.module.css';\n",
      "\"use client\";\n\nimport { getSimulationDisplayRate, setSimulationDisplayCurrency, useSimulationDisplayCurrency } from \"../../../lib/state/simulation-display-currency\";\nimport finish from '../product-finish.module.css';\nimport home from './synthetic-home.module.css';\n"
    ],
    [
      "import { RateLine } from './RateLine';\nimport { CurrencyInsight } from \"./CurrencyInsight\";\nimport { mountRateAttribution } from \"./RateAttribution\";\nimport { clearExampleRateHistory, readPreviousExampleRate, recordExampleRateVisit } from \"./example-rate-history\";\nimport { EngineProtectiveGuidance } from \"./EngineProtectiveGuidance\";\nimport { EngineStabilityExplainer } from \"./EngineStabilityExplainer\";\n",
      "import { RateLine } from './RateLine';\nimport { CurrencyInsight } from \"./CurrencyInsight\";\nimport { RateAttribution } from \"./RateAttribution\";\nimport { DailyRateGlance } from \"./LiveRateRow\";\nimport { RATE_UNAVAILABLE } from \"../../../lib/copy/reference-rate-copy\";\nimport { useReferenceRate } from \"../../../lib/live-rate/useReferenceRate\";\nimport { provenanceOf, type RateSnapshot } from \"../../../lib/live-rate/reference-rate\";\nimport { clearReferenceRateHistory, readPreviousReferenceRate, recordReferenceRateVisit } from \"./example-rate-history\";\nimport { EngineProtectiveGuidance } from \"./EngineProtectiveGuidance\";\nimport { EngineStabilityExplainer } from \"./EngineStabilityExplainer\";\n"
    ],
    [
      "  const explicitSyntheticJourney =\n    syntheticJourneyActive;\n  const [previousExampleRate, setPreviousExampleRate] = useState<number | null>(null);\n  const cleanStartRequested = isSyntheticJourneyResetRequested(\n    searchParams?.toString()\n  );\n\n  useEffect(() => {\n",
      "  const explicitSyntheticJourney =\n    syntheticJourneyActive;\n  const [previousReferenceRate, setPreviousReferenceRate] = useState<RateSnapshot | null>(null);\n  const studyEntry = searchParams?.get(\"study\") === \"1\";\n  const cleanStartRequested = isSyntheticJourneyResetRequested(\n    searchParams?.toString()\n  );\n\n  const [studyModeOnEntry] = useState(studyEntry);\n  const [ordinaryResetOnEntry] = useState(cleanStartRequested && !studyEntry);\n  const { rate: referenceRate } = useReferenceRate(\"home\", syntheticJourneyActive && !exampleActive, studyModeOnEntry, ordinaryResetOnEntry);\n\n  useEffect(() => {\n"
    ],
    [
      "        removeRetiredWalletBalance();\n        if (syntheticJourneyActive && !exampleActive) {\n          clearExampleRateHistory();\n          setPreviousExampleRate(null);\n        }\n        if (searchParams?.get(\"study\") === \"1\") setSimulationDisplayCurrency(\"ZMW\");\n",
      "        removeRetiredWalletBalance();\n        if (syntheticJourneyActive && !exampleActive) {\n          clearReferenceRateHistory();\n          setPreviousReferenceRate(null);\n        }\n        if (searchParams?.get(\"study\") === \"1\") setSimulationDisplayCurrency(\"ZMW\");\n"
    ],
    [
      "      const priorVisit = readLastVisit();\n      setPreviousVisit(priorVisit);\n      if (syntheticJourneyActive && getSimulationDisplayCurrency() === \"ZMW\") {\n        const priorRate = readPreviousExampleRate(priorVisit);\n        setPreviousExampleRate(priorRate);\n        if (!arrivedOnExample.current) recordExampleRateVisit(now, priorRate);\n      }\n      if (!arrivedOnExample.current) writeLastVisit(now);\n    }\n",
      "      const priorVisit = readLastVisit();\n      setPreviousVisit(priorVisit);\n      if (syntheticJourneyActive) setPreviousReferenceRate(readPreviousReferenceRate(priorVisit));\n      if (!arrivedOnExample.current) writeLastVisit(now);\n    }\n"
    ],
    [
      "    setVisitRead(true);\n  }, [productSimulationActive, cleanStartRequested, exampleActive, danielExample, syntheticJourneyActive]);\n\n  const hasNoTransactions = transactions.length === 0;\n",
      "    setVisitRead(true);\n  }, [productSimulationActive, cleanStartRequested, exampleActive, danielExample, syntheticJourneyActive]);\n\n  const recordedReferenceVisit = useRef(false);\n  useEffect(() => {\n    if (recordedReferenceVisit.current || !syntheticJourneyActive || exampleActive || arrivedOnExample.current ||\n        !today || cleanStartRequested || referenceRate.mode !== \"live\") return;\n    recordedReferenceVisit.current = true;\n    recordReferenceRateVisit(today, referenceRate);\n  }, [today, referenceRate, syntheticJourneyActive, exampleActive, cleanStartRequested]);\n\n  const hasNoTransactions = transactions.length === 0;\n"
    ],
    [
      "    clearLastVisit();\n    setPreviousVisit(null);\n    clearExampleRateHistory();\n    setPreviousExampleRate(null);\n  };\n\n",
      "    clearLastVisit();\n    setPreviousVisit(null);\n    clearReferenceRateHistory();\n    setPreviousReferenceRate(null);\n  };\n\n"
    ],
    [
      "  </>;\n  const balanceHero = syntheticJourneyActive ? (\n    <HomeHero label=\"Simulated Hedgr balance\" labelId=\"dashboard-total-balance-label\" usdAmount={ready && !cleanStartRequested ? displayedTotal : 0} currency={displayCurrency} ownSimulation figureTestId=\"usd-balance\" testId=\"dashboard-balance\" selector={<SimulationDisplayCurrencySelector placement=\"position\" />} loading={positionLoading} isLoading={isLoading}>\n      {balanceHeroTail}\n    </HomeHero>\n",
      "  </>;\n  const balanceHero = syntheticJourneyActive ? (\n    <HomeHero label=\"Simulated Hedgr balance\" labelId=\"dashboard-total-balance-label\" usdAmount={ready && !cleanStartRequested ? displayedTotal : 0} currency={displayCurrency} ownSimulation referenceRate={referenceRate} figureTestId=\"usd-balance\" testId=\"dashboard-balance\" selector={<SimulationDisplayCurrencySelector placement=\"position\" />} loading={positionLoading} isLoading={isLoading}>\n      {balanceHeroTail}\n    </HomeHero>\n"
    ],
    [
      "  );\n\n  const ownRateLine = syntheticJourneyActive ? <RateLine code={displayCurrency} rate={getSimulationDisplayRate(displayCurrency)} /> : null;\n\n  const observation = (\n",
      "  );\n\n  const referenceProvenance = provenanceOf(referenceRate, displayCurrency);\n  const ownRateLine = syntheticJourneyActive && !exampleActive ? (\n    referenceProvenance ? <DailyRateGlance rate={referenceProvenance} /> : <RateLine text={RATE_UNAVAILABLE} />\n  ) : null;\n\n  const observation = (\n"
    ],
    [
      "      usdAmount={total}\n      currency={displayCurrency}\n      latestDisplayRate={getSimulationDisplayRate(displayCurrency)}\n      ready={currencyContextVisible}\n      pending={currencyComparisonPending}\n      previousExampleRate={previousExampleRate}\n    />\n  ) : null;\n",
      "      usdAmount={total}\n      currency={displayCurrency}\n      referenceRate={referenceRate}\n      ready={currencyContextVisible}\n      pending={currencyComparisonPending}\n      previousReferenceRate={previousReferenceRate}\n    />\n  ) : null;\n"
    ],
    [
      "    >\n      <summary className={home.accordionSummary}><span>Important disclosures</span>{accordionChevron}</summary>\n      <div className={home.accordionContent} ref={mountRateAttribution}>\n        <PolicyDisclosure\n          context={syntheticJourneyActive ? \"synthetic-research\" : \"default\"}\n        />\n      </div>\n    </details>\n",
      "    >\n      <summary className={home.accordionSummary}><span>Important disclosures</span>{accordionChevron}</summary>\n      <div className={home.accordionContent}>\n        <PolicyDisclosure\n          context={syntheticJourneyActive ? \"synthetic-research\" : \"default\"}\n        />\n        {syntheticJourneyActive && !exampleActive && referenceProvenance ? <RateAttribution /> : null}\n      </div>\n    </details>\n"
    ]
  ],
  "app/(app)/dashboard/CurrencyInsight.tsx": [
    [
      "import { useRef, useState } from 'react';\nimport { LiveRateRow, useDailyRate } from './LiveRateRow';\nimport { formatExampleRateLine } from './RateLine';\nimport wallet from '../research-wallet.module.css';\n",
      "import { useRef, useState } from 'react';\nimport { LiveRateRow } from './LiveRateRow';\nimport { formatExampleRateLine } from './RateLine';\nimport wallet from '../research-wallet.module.css';\n"
    ],
    [
      "import styles from './currency-insight.module.css';\n\nfunction exampleRateText(rate: number): string {\n  return `1 USD = ${rate.toFixed(2)} ZMW`;\n}\n\ntype CurrencyInsightProps = {\n  usdAmount: number;\n  currency: SimulationDisplayCurrency;\n  latestDisplayRate: number;\n  ready: boolean;\n  pending?: boolean;\n  /** Own journey only. Null selects the Today-only comparison. */\n  previousExampleRate?: number | null;\n  /** The frozen Home rate line already supplies the non-ZMW limit. */\n  rateLineOnHome?: boolean;\n};\n\nexport function CurrencyInsight({\n  usdAmount, currency, latestDisplayRate, ready, pending = false, rateLineOnHome = false, previousExampleRate,\n}: CurrencyInsightProps) {\n  const dialogRef = useRef<HTMLDialogElement>(null);\n",
      "import styles from './currency-insight.module.css';\n\nimport {\n  RATE_CALCULATION, RATE_SLIDER_LABEL, RATE_SLIDER_LIMIT,\n  rateAsOfDate, rateValueText,\n} from '../../../lib/copy/reference-rate-copy';\nimport { computeOwnFigure, provenanceOf, type RateSnapshot, type ReferenceRate } from '../../../lib/live-rate/reference-rate';\nimport { formatLocalCurrency } from '../../../lib/utils/money';\n\nconst WHAT_IF_STEPS = [-1, 0, 1] as const;\n\ntype CurrencyInsightProps = {\n  usdAmount: number;\n  currency: SimulationDisplayCurrency;\n  latestDisplayRate?: number;\n  referenceRate?: ReferenceRate;\n  ready: boolean;\n  pending?: boolean;\n  previousReferenceRate?: RateSnapshot | null;\n  rateLineOnHome?: boolean;\n};\n\nexport function CurrencyInsight({\n  usdAmount, currency, latestDisplayRate = NaN, ready, pending = false, rateLineOnHome = false, referenceRate, previousReferenceRate,\n}: CurrencyInsightProps) {\n  const dialogRef = useRef<HTMLDialogElement>(null);\n"
    ],
    [
      "  const [stop, setStop] = useState(1);\n  const [opened, setOpened] = useState(false);\n  const ownZmwComparison = currency === 'ZMW' && previousExampleRate !== undefined;\n  const dailyRate = useDailyRate(ready && ownZmwComparison, opened);\n  if (!ready) return null;\n  const selectedRate = currency === 'ZMW' ? ZMW_EXAMPLE_RATES[stop] : latestDisplayRate;\n  const result = computeRateFigure({ usdAmount, rate: selectedRate, pending });\n  const validDisplayRate = Number.isFinite(latestDisplayRate) && latestDisplayRate > 0;\n  if (result.kind !== 'figure' || !validDisplayRate) {\n    return <section className={styles.context} aria-label=\"Currency context\" data-testid=\"currency-insight\">\n      <p data-testid=\"currency-insight-headline\">{result.kind === 'empty' ? 'No position to compare yet.' : 'Currency comparison unavailable.'}</p>\n      {result.kind === 'unavailable' ? <p>{result.reason}</p> : !validDisplayRate ? <p>The latest example rate is unavailable.</p> : null}\n    </section>;\n  }\n  const localFigure = `${currency} ${formatRateCents(result.cents)}`;\n  const todayRate = ZMW_EXAMPLE_RATES[1];\n  const paired = ownZmwComparison && (previousExampleRate === ZMW_EXAMPLE_RATES[0] || previousExampleRate === ZMW_EXAMPLE_RATES[2]);\n  return (\n    <section className={styles.context} aria-label=\"Currency context\" data-testid=\"currency-insight\">\n",
      "  const [stop, setStop] = useState(1);\n  const [opened, setOpened] = useState(false);\n  if (!ready) return null;\n\n  const provenance = referenceRate ? provenanceOf(referenceRate, currency) : null;\n  const delta = WHAT_IF_STEPS[stop] ?? 0;\n  const selectedRate = referenceRate\n    ? provenance ? provenance.rate * (10 + delta) / 10 : NaN\n    : currency === 'ZMW' ? ZMW_EXAMPLE_RATES[stop] : latestDisplayRate;\n  const result = computeRateFigure({ usdAmount, rate: selectedRate, pending });\n  const validDisplayRate = referenceRate ? provenance !== null : Number.isFinite(latestDisplayRate) && latestDisplayRate > 0;\n  if (result.kind !== 'figure' || !validDisplayRate) {\n    return <section className={styles.context} aria-label=\"Currency context\" data-testid=\"currency-insight\">\n      <p data-testid=\"currency-insight-headline\">{result.kind === 'empty' ? 'No position to compare yet.' : 'Currency comparison unavailable.'}</p>\n      {result.kind === 'unavailable' && (!referenceRate || validDisplayRate || pending || !Number.isFinite(usdAmount) || usdAmount < 0) ? <p>{result.reason}</p>\n        : !referenceRate && !validDisplayRate ? <p>The latest example rate is unavailable.</p> : null}\n    </section>;\n  }\n  const localFigure = referenceRate ? computeOwnFigure(usdAmount, currency, referenceRate, delta) : `${currency} ${formatRateCents(result.cents)}`;\n  const earlier = referenceRate?.mode === 'live' && previousReferenceRate &&\n    previousReferenceRate.asOf.slice(0, 10) < referenceRate.asOf.slice(0, 10)\n    ? { ...previousReferenceRate, mode: 'live' as const, provider: referenceRate.provider }\n    : null;\n  const currentDate = provenance ? rateAsOfDate(provenance.asOf) : '';\n  const earlierDate = earlier ? rateAsOfDate(earlier.asOf) : '';\n  const stopLabels = ['10% lower', provenance?.mode === 'stale' ? 'Last known rate' : 'Daily rate', '10% higher'];\n  const usd = `$${formatLocalCurrency(usdAmount)}`;\n  return (\n    <section className={styles.context} aria-label=\"Currency context\" data-testid=\"currency-insight\">\n"
    ],
    [
      "      }}>\n        <span>Currency context</span>\n        <span id=\"currency-context-description\" className={styles.launcherSubtitle}>Try example exchange rates</span>\n      </button>\n      <dialog ref={dialogRef} className={`${wallet.dialog} ${styles.dialog}`} aria-labelledby=\"currency-context-title\" onClose={() => { setOpened(false); triggerRef.current?.focus(); }} onKeyDown={event => {\n",
      "      }}>\n        <span>Currency context</span>\n        <span id=\"currency-context-description\" className={styles.launcherSubtitle}>{referenceRate ? RATE_SLIDER_LABEL : 'Try example exchange rates'}</span>\n      </button>\n      <dialog ref={dialogRef} className={`${wallet.dialog} ${styles.dialog}`} aria-labelledby=\"currency-context-title\" onClose={() => { setOpened(false); triggerRef.current?.focus(); }} onKeyDown={event => {\n"
    ],
    [
      "            <p className={styles.local} data-testid=\"currency-rate-figure\" aria-live=\"polite\" aria-atomic=\"true\">≈ {localFigure}</p>\n          </div>\n          {currency === 'ZMW' ? <div className={styles.slider}>\n            <label htmlFor=\"currency-example-rate\">Try an example rate</label>\n            <input id=\"currency-example-rate\" type=\"range\" min=\"0\" max=\"2\" step=\"1\" value={stop} aria-valuetext={ownZmwComparison ? `Example rate: ${exampleRateText(selectedRate)}.` : `Example rate ZMW ${selectedRate} per US dollar, about ${localFigure}`} onChange={event => setStop(Number(event.currentTarget.value))} />\n            <div className={styles.stops}>{ZMW_EXAMPLE_RATES.map(rate => <span key={rate}>ZMW {rate}\n              {ownZmwComparison && (rate === todayRate || (paired && rate === previousExampleRate)) ? (\n                <small className={styles.tickAnnotation}>\n                  <strong>{rate === todayRate ? 'Today' : 'At your last visit'}</strong>\n                  <small>{exampleRateText(rate)}</small>\n                </small>\n              ) : null}\n            </span>)}</div>\n            {ownZmwComparison ? <p className={styles.limit}>Not a live rate.</p> : null}\n            <p className={styles.limit}>Three example rates. Not a live rate and not a forecast.</p>\n          </div> : !rateLineOnHome ? <p className={styles.limit}>{formatExampleRateLine(currency, latestDisplayRate)}</p> : null}\n          <section className={styles.meaning}>\n            <h2>What this means</h2>\n            <p>{ownZmwComparison ? (\n              paired ? 'Same USD amount. Only the example rate changed.' : \"The USD amount is shown at today's example rate.\"\n            ) : 'The dollar amount is the same at each rate. The rate sets the local figure.'}</p>\n          </section>\n          <details className={styles.calculation}><summary>How this is calculated</summary>\n            <p>Your US dollar amount is multiplied by each example rate and rounded to two decimal places. Deposits, withdrawals, fees and spreads are not included. {ownZmwComparison ? 'These figures use example rates only. They are not your account history.' : 'This is not your account history or live market data.'} No money moves.</p>\n            {ownZmwComparison && dailyRate ? <LiveRateRow rate={dailyRate} /> : null}\n          </details>\n          </> : null}\n",
      "            <p className={styles.local} data-testid=\"currency-rate-figure\" aria-live=\"polite\" aria-atomic=\"true\">≈ {localFigure}</p>\n          </div>\n          {provenance ? <div className={styles.slider}>\n            <label htmlFor=\"currency-example-rate\">{RATE_SLIDER_LABEL}</label>\n            <input id=\"currency-example-rate\" type=\"range\" min=\"0\" max=\"2\" step=\"1\" value={stop} aria-valuetext={`${delta === 0 ? 'Example rate' : stopLabels[stop]}: ${rateValueText({ ...provenance, rate: selectedRate })}.`} onChange={event => setStop(Number(event.currentTarget.value))} />\n            <div className={styles.stops}>{stopLabels.map(label => <span key={label}>{label}</span>)}</div>\n            <p className={styles.limit}>{RATE_SLIDER_LIMIT}</p>\n          </div> : currency === 'ZMW' ? <div className={styles.slider}>\n            <label htmlFor=\"currency-example-rate\">Try an example rate</label>\n            <input id=\"currency-example-rate\" type=\"range\" min=\"0\" max=\"2\" step=\"1\" value={stop} aria-valuetext={`Example rate ZMW ${selectedRate} per US dollar, about ${localFigure}`} onChange={event => setStop(Number(event.currentTarget.value))} />\n            <div className={styles.stops}>{ZMW_EXAMPLE_RATES.map(rate => <span key={rate}>ZMW {rate}</span>)}</div>\n            <p className={styles.limit}>Three example rates. Not a live rate and not a forecast.</p>\n          </div> : !rateLineOnHome ? <p className={styles.limit}>{formatExampleRateLine(currency, latestDisplayRate)}</p> : null}\n          <section className={styles.meaning}>\n            <h2>What this means</h2>\n            {earlier && referenceRate ? <>\n              <p>Daily rate on {earlierDate}</p>\n              <p>Daily rate on {currentDate}</p>\n              <p>The same {usd} shows as {computeOwnFigure(usdAmount, currency, earlier)} at the {earlierDate} rate and {computeOwnFigure(usdAmount, currency, referenceRate)} at the {currentDate} rate. The US dollar amount hasn&apos;t changed; only the rate has.</p>\n            </> : <p>{provenance ? `The USD amount is shown at the daily rate for ${currentDate}.` : 'The dollar amount is the same at each rate. The rate sets the local figure.'}</p>}\n          </section>\n          {provenance ? <LiveRateRow rate={provenance} /> : null}\n          <details className={styles.calculation}><summary>How this is calculated</summary>\n            <p>{provenance ? RATE_CALCULATION : 'Your US dollar amount is multiplied by each example rate and rounded to two decimal places. Deposits, withdrawals, fees and spreads are not included. This is not your account history or live market data. No money moves.'}</p>\n          </details>\n          </> : null}\n"
    ]
  ]
};
const REFERENCERATE_BASE: Record<string, string> = {
  "app/(app)/dashboard/page.tsx": "6cbbc22e8f62c9dec56659c536d8f262f5e68e4cc25cace697bfd1124292bf8c",
  "app/(app)/dashboard/CurrencyInsight.tsx": "b4e11d6da78ba0e8a2fc01ef0e0cedab2b04d0004c7a1a46dfb8bca0f1ac65dc"
};

export function reverseReferenceRateRuntime(path: string, value: string): string {
  const edits = REFERENCERATE_EDITS[path];
  if (!edits) return value;
  for (const [before, after] of [...edits].reverse()) {
    if (value.split(after).length !== 2) throw new Error(`HOME-DAILY-RATE-001 literal count mismatch: ${path}`);
    value = value.replace(after, () => before);
  }
  if (createHash('sha256').update(value).digest('hex') !== REFERENCERATE_BASE[path]) {
    throw new Error(`HOME-DAILY-RATE-001 unrelated source drift: ${path}`);
  }
  return value;
}
// End HOME-DAILY-RATE-001 ReferenceRate changes.

// JOURNEY-REVIEW-001: bounded literal source reversals; every other byte stays pinned.
const EDITS: Record<string, readonly (readonly [string, string, number])[]> = {
  "app/(app)/dashboard/RateLine.tsx": [
    [
      "import type { SimulationDisplayCurrency }",
      "import { formatLocalCurrency } from '../../../lib/utils/money';\nimport type { SimulationDisplayCurrency }",
      1
    ],
    [
      "return `Example rate: ${code} ${rate.toLocaleString('en-US')} per US dollar. Not a live rate.`;",
      "return `Example rate: 1 USD = ${formatLocalCurrency(rate)} ${code}. Not a live rate.`;",
      1
    ]
  ],
  "app/(app)/deposit/page.tsx": [
    [
      "Simulated example rate: 1 USD = {rate?.toFixed(2)} {quote}",
      "Example rate: 1 USD = {rate === null ? null : formatLocalCurrency(rate)} {quote}. Not a live rate.",
      1
    ]
  ],
  "app/(app)/withdraw/page.tsx": [
    [
      "Simulated example rate: 1 USD = {rate?.toFixed(2)} {quote}",
      "Example rate: 1 USD = {rate === null ? null : formatLocalCurrency(rate)} {quote}. Not a live rate.",
      1
    ]
  ],
  "app/(app)/dashboard/ExampleLineChart.tsx": [
    [
      "import { createContext, useEffect, useId, useRef, useState } from 'react';",
      "import { createContext, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from 'react';",
      1
    ],
    [
      "type ChartProps =",
      "export type ChartActions = { focusNewest(): void; openAll(): void };\n\ntype ChartProps =",
      1
    ],
    [
      "example?: boolean; heroAmount?: number };",
      "example?: boolean; heroAmount?: number; actionsRef?: Ref<ChartActions> };",
      1
    ],
    [
      "function ActivityLine({ series, events, lastVisit = null, settle = 1, example = false }:",
      "function ActivityLine({ series, events, lastVisit = null, settle = 1, example = false, actionsRef }:",
      1
    ],
    [
      "  const touchStart = useRef<{ x: number; y: number } | null>(null);",
      "  const touchStart = useRef<{ x: number; y: number } | null>(null);\n  const selectedCard = useRef<HTMLDivElement>(null);\n  const allChanges = useRef<HTMLButtonElement>(null);\n  const [focusTarget, setFocusTarget] = useState<'newest' | 'all' | null>(null);\n  useImperativeHandle(actionsRef, () => ({\n    focusNewest() { setOpened(false); setSelectedId(null); setFocusTarget('newest'); },\n    openAll() { setOpened(true); setFocusTarget('all'); },\n  }), []);\n  useLayoutEffect(() => {\n    if (!actionsRef || !focusTarget) return;\n    const target = focusTarget === 'newest' ? selectedCard.current : allChanges.current;\n    target?.focus({ preventScroll: true });\n    target?.scrollIntoView({ block: 'center' });\n    setFocusTarget(null);\n  }, [actionsRef, focusTarget]);",
      1
    ],
    [
      "<div id={`${listId}-selected`} className={home.activityCard}>",
      "<div id={`${listId}-selected`} ref={actionsRef ? selectedCard : undefined} className={actionsRef ? `${home.activityCard} focus-visible:outline focus-visible:outline-2 focus-visible:outline-hedgr-500` : home.activityCard} {...(actionsRef ? { tabIndex: -1, 'aria-label': text(selected).spoken } : {})}>",
      1
    ],
    [
      "<button type=\"button\" className={home.visualiserToggle}",
      "<button ref={actionsRef ? allChanges : undefined} type=\"button\" className={home.visualiserToggle}",
      1
    ]
  ],
  "app/(app)/dashboard/PositionLine.tsx": [
    [
      "import type { PositionEntry }",
      "import type { Ref } from 'react';\nimport type { PositionEntry }",
      1
    ],
    [
      "import { ExampleLineChart }",
      "import { ExampleLineChart, type ChartActions }",
      1
    ],
    [
      "  heroAmount?: number;",
      "  heroAmount?: number;\n  actionsRef?: Ref<ChartActions>;",
      1
    ],
    [
      "{ visualise = false, heroAmount, ...props }",
      "{ visualise = false, heroAmount, actionsRef, ...props }",
      1
    ],
    [
      "<div data-testid=\"dashboard-position-line\" data-state=\"line\"><ExampleLineChart mode=\"step\"",
      "<div id={actionsRef ? \"dashboard-position-line\" : undefined} data-testid=\"dashboard-position-line\" data-state=\"line\"><ExampleLineChart actionsRef={actionsRef} mode=\"step\"",
      1
    ]
  ],
  "app/(app)/dashboard/DanielExampleHome.tsx": [
    [
      "import type { ReactNode } from 'react';",
      "import { useRef, type ReactNode } from 'react';",
      1
    ],
    [
      "import { ExampleLineChart }",
      "import { ExampleLineChart, type ChartActions }",
      1
    ],
    [
      "  const example = SYNTHETIC_JOURNEY_EXAMPLES.find",
      "  const chartActions = useRef<ChartActions>(null);\n  const example = SYNTHETIC_JOURNEY_EXAMPLES.find",
      1
    ],
    [
      "<div className={home.positionPanel}>",
      "<div id=\"daniel-all-changes\" className={home.positionPanel}>",
      1
    ],
    [
      "<ExampleLineChart mode=\"step\" series={series} events={events} example />",
      "<ExampleLineChart mode=\"step\" series={series} events={events} example actionsRef={chartActions} />",
      1
    ],
    [
      "He made two deposits and none since. Each kwacha figure uses the example rate for its date.",
      "He made two deposits and none since. The chart below shows each kwacha figure, using the example rate for its date.",
      1
    ],
    [
      "data-testid=\"daniel-invariant\">He made two deposits and none since. The chart below shows each kwacha figure, using the example rate for its date.</p>",
      "data-testid=\"daniel-invariant\">He made two deposits and none since. The chart below shows each kwacha figure, using the example rate for its date.</p>\n              <a href=\"#daniel-all-changes\" className={home.sinceLink} onClick={event => { event.preventDefault(); chartActions.current?.openAll(); }}>Show the figures</a>",
      1
    ]
  ],
  "app/(app)/dashboard/page.tsx": [
    [
      "import { ChartSourceAmountsContext }",
      "import { type ChartActions, ChartSourceAmountsContext }",
      1
    ],
    [
      "  const visitRecorded = useRef(false);",
      "  const visitRecorded = useRef(false);\n  const chartActions = useRef<ChartActions>(null);",
      1
    ],
    [
      "visualise={syntheticJourneyActive} heroAmount={total}",
      "visualise={syntheticJourneyActive} heroAmount={total} actionsRef={syntheticJourneyActive ? chartActions : undefined}",
      1
    ],
    [
      "{observationLabel(\"Since you were last here\")}",
      "{observationLabel(syntheticJourneyActive ? \"Recent changes\" : \"Since you were last here\")}",
      1
    ],
    [
      "This simulated {sinceSummary.entry.type === \"DEPOSIT\" ? \"deposit\" : \"withdrawal\"} is included in the balance above.",
      "1 new simulated entry since your last visit. It's included in the balance above.",
      1
    ],
    [
      "These simulated entries are included in the balance above.",
      "{sinceSummary.entries.length} new simulated entries since your last visit. They're included in the balance above.",
      1
    ],
    [
      "          {syntheticJourneyActive && sinceSummary.kind !== \"no-change\"\n            ? sinceLink(sinceSummary.kind === \"one\" ? \"See the entry\" : \"See all in Activity\")\n            : null}",
      "          {syntheticJourneyActive && sinceSummary.kind !== \"no-change\" ? <>\n            <a href=\"#dashboard-position-line\" className={home.sinceLink} onClick={event => { event.preventDefault(); chartActions.current?.focusNewest(); }}>\n              {sinceSummary.kind === \"one\" ? \"See this change below\" : \"See the newest change below\"}\n            </a>\n            {sinceLink(\"See all in Activity\")}\n          </> : null}",
      1
    ]
  ],
  "app/(app)/dashboard/synthetic-home.module.css": [
    [
      "ivityStack, .activityCard { animation: none; transition: none; } .activityHint { display: none; } }\n",
      "ivityStack, .activityCard { animation: none; transition: none; } .activityHint { display: none; } }\n\n@media (max-width: 1023px) {\n  :global(html):has(.scopeNavigation) { scroll-padding-bottom: calc(3.75rem + 1px); }\n}\n",
      1
    ]
  ],
  "app/(app)/dashboard/CurrencyInsight.tsx": [
    [
      "import { useRef, useState } from 'react';",
      "import { useRef, useState } from 'react';\nimport { formatExampleRateLine } from './RateLine';",
      1
    ],
    [
      "Example rate: {currency} {latestDisplayRate.toLocaleString('en-US', { maximumFractionDigits: 20 })} per US dollar. Not a live rate.",
      "{formatExampleRateLine(currency, latestDisplayRate)}",
      1
    ]
  ]
};
const BASE: Record<string, string> = {
  "app/(app)/dashboard/RateLine.tsx": "6016daab5675a6bd8b077c7123496ea61af6c6c6f4f14bc6e5f698883dd165e7",
  "app/(app)/deposit/page.tsx": "6147e8b0721446b7acf4d6635b2a102a070765e3212e5f6c952dbdecd3e0c043",
  "app/(app)/withdraw/page.tsx": "feb9decd059624c8b7152a165591741fc1a5b5c52aa8b470b7b322b46b41e873",
  "app/(app)/dashboard/page.tsx": "129bb0876f5441a4a3ba3953b85c387a029c70323bc50ffff1ce0ba702b949a2",
  "app/(app)/dashboard/DanielExampleHome.tsx": "bbbf10bed65768262a129db76d56bab42382a3ebb1cdb3e78923a90eae8f0229",
  "app/(app)/dashboard/ExampleLineChart.tsx": "ada453a015eaa88b4409aab1f765136666c0ad6c39f1ec40ee04742e4c503c51",
  "app/(app)/dashboard/PositionLine.tsx": "c2cce23dd635c8051a9170f30f50cc17a12e2e929d04e03879eb3be173560159",
  "app/(app)/dashboard/synthetic-home.module.css": "93f7270ce57d92e04ea84760194165a8a333866679f6d2c7618b11ed5adf9991",
  "app/(app)/dashboard/CurrencyInsight.tsx": "1a0607550bb74dba2caf80a5419e2d150c2072fa6c908069ab3994ce62605b34"
};

// JOURNEY-REVIEW-001 Step 3a source baselines, 23 Nov 2026, b95bd339.
// Reverse these exact hunks before the existing Step 2 and historical pins.
const STEP_3A_BASE: Record<string, string> = {
  "app/(app)/dashboard/CurrencyInsight.tsx": "d2cef1721c76a5d647ce98f77880f934c3376ef976f0c00a6a5188444dfaa423",
  "app/(app)/dashboard/page.tsx": "c39b113039f6cf006062c5a047525ccb253b21a8a976bbe8b75c7ca5ca43a773",
  "app/(app)/dashboard/currency-insight.module.css": "0f76256953ad09b0871ae86393a019b7fdd981b82be170bb61737a55f067811b"
};
const STEP_3A_EDITS: Record<string, readonly (readonly [string, string])[]> = {
  "app/(app)/dashboard/CurrencyInsight.tsx": [
    [
      "\ntype CurrencyInsightProps = {\n",
      "\nfunction exampleRateText(rate: number): string {\n  return `1 USD = ${rate.toFixed(2)} ZMW`;\n}\n\ntype CurrencyInsightProps = {\n"
    ],
    [
      "  pending?: boolean;\n  /** The frozen Home rate line already supplies the non-ZMW limit. */\n",
      "  pending?: boolean;\n  /** Own journey only. Null selects the Today-only comparison. */\n  previousExampleRate?: number | null;\n  /** The frozen Home rate line already supplies the non-ZMW limit. */\n"
    ],
    [
      "export function CurrencyInsight({\n  usdAmount, currency, latestDisplayRate, ready, pending = false, rateLineOnHome = false,\n}: CurrencyInsightProps) {\n",
      "export function CurrencyInsight({\n  usdAmount, currency, latestDisplayRate, ready, pending = false, rateLineOnHome = false, previousExampleRate,\n}: CurrencyInsightProps) {\n"
    ],
    [
      "  const localFigure = `${currency} ${formatRateCents(result.cents)}`;\n  return (\n",
      "  const localFigure = `${currency} ${formatRateCents(result.cents)}`;\n  const ownZmwComparison = currency === 'ZMW' && previousExampleRate !== undefined;\n  const todayRate = ZMW_EXAMPLE_RATES[1];\n  const paired = ownZmwComparison && (previousExampleRate === ZMW_EXAMPLE_RATES[0] || previousExampleRate === ZMW_EXAMPLE_RATES[2]);\n  return (\n"
    ],
    [
      "            <label htmlFor=\"currency-example-rate\">Try an example rate</label>\n            <input id=\"currency-example-rate\" type=\"range\" min=\"0\" max=\"2\" step=\"1\" value={stop} aria-valuetext={`Example rate ZMW ${selectedRate} per US dollar, about ${localFigure}`} onChange={event => setStop(Number(event.currentTarget.value))} />\n            <div className={styles.stops}>{ZMW_EXAMPLE_RATES.map(rate => <span key={rate}>ZMW {rate}</span>)}</div>\n            <p className={styles.limit}>Three example rates. Not a live rate and not a forecast.</p>\n          </div> : !rateLineOnHome ? <p className={styles.limit}>{formatExampleRateLine(currency, latestDisplayRate)}</p> : null}\n          <section className={styles.meaning}><h2>What this means</h2><p>The dollar amount is the same at each rate. The rate sets the local figure.</p></section>\n          <details className={styles.calculation}><summary>How this is calculated</summary>\n",
      "            <label htmlFor=\"currency-example-rate\">Try an example rate</label>\n            <input id=\"currency-example-rate\" type=\"range\" min=\"0\" max=\"2\" step=\"1\" value={stop} aria-valuetext={ownZmwComparison ? `Example rate: ${exampleRateText(selectedRate)}.` : `Example rate ZMW ${selectedRate} per US dollar, about ${localFigure}`} onChange={event => setStop(Number(event.currentTarget.value))} />\n            <div className={styles.stops}>{ZMW_EXAMPLE_RATES.map(rate => <span key={rate}>ZMW {rate}\n              {ownZmwComparison && (rate === todayRate || (paired && rate === previousExampleRate)) ? (\n                <small className={styles.tickAnnotation}>\n                  <strong>{rate === todayRate ? 'Today' : 'At your last visit'}</strong>\n                  <small>{exampleRateText(rate)}</small>\n                </small>\n              ) : null}\n            </span>)}</div>\n            {ownZmwComparison ? <p className={styles.limit}>Not a live rate.</p> : null}\n            <p className={styles.limit}>Three example rates. Not a live rate and not a forecast.</p>\n          </div> : !rateLineOnHome ? <p className={styles.limit}>{formatExampleRateLine(currency, latestDisplayRate)}</p> : null}\n          <section className={styles.meaning}>\n            <h2>What this means</h2>\n            <p>{ownZmwComparison ? (\n              paired ? 'Same USD amount. Only the example rate changed.' : \"The USD amount is shown at today's example rate.\"\n            ) : 'The dollar amount is the same at each rate. The rate sets the local figure.'}</p>\n          </section>\n          <details className={styles.calculation}><summary>How this is calculated</summary>\n"
    ]
  ],
  "app/(app)/dashboard/page.tsx": [
    [
      "\nimport { getSimulationDisplayRate, setSimulationDisplayCurrency, useSimulationDisplayCurrency } from \"../../../lib/state/simulation-display-currency\";\nimport finish from '../product-finish.module.css';\n",
      "\nimport { getSimulationDisplayCurrency, getSimulationDisplayRate, setSimulationDisplayCurrency, useSimulationDisplayCurrency } from \"../../../lib/state/simulation-display-currency\";\nimport finish from '../product-finish.module.css';\n"
    ],
    [
      "import { CurrencyInsight } from \"./CurrencyInsight\";\nimport { EngineProtectiveGuidance } from \"./EngineProtectiveGuidance\";\n",
      "import { CurrencyInsight } from \"./CurrencyInsight\";\nimport { clearExampleRateHistory, readPreviousExampleRate, recordExampleRateVisit } from \"./example-rate-history\";\nimport { EngineProtectiveGuidance } from \"./EngineProtectiveGuidance\";\n"
    ],
    [
      "    syntheticJourneyActive;\n  const cleanStartRequested = isSyntheticJourneyResetRequested(\n",
      "    syntheticJourneyActive;\n  const [previousExampleRate, setPreviousExampleRate] = useState<number | null>(null);\n  const cleanStartRequested = isSyntheticJourneyResetRequested(\n"
    ],
    [
      "        removeRetiredWalletBalance();\n        if (searchParams?.get(\"study\") === \"1\") setSimulationDisplayCurrency(\"ZMW\");\n",
      "        removeRetiredWalletBalance();\n        if (syntheticJourneyActive && !exampleActive) {\n          clearExampleRateHistory();\n          setPreviousExampleRate(null);\n        }\n        if (searchParams?.get(\"study\") === \"1\") setSimulationDisplayCurrency(\"ZMW\");\n"
    ],
    [
      "    setReady(true);\n  }, [cleanStartRequested, clearTransactions, pathname, searchParams, selectedExample, syntheticJourneyActive, sarahExample]);\n\n",
      "    setReady(true);\n  }, [cleanStartRequested, clearTransactions, pathname, searchParams, selectedExample, syntheticJourneyActive, exampleActive, sarahExample]);\n\n"
    ],
    [
      "    } else {\n      setPreviousVisit(readLastVisit());\n      if (!arrivedOnExample.current) writeLastVisit(now);\n",
      "    } else {\n      const priorVisit = readLastVisit();\n      setPreviousVisit(priorVisit);\n      if (syntheticJourneyActive && getSimulationDisplayCurrency() === \"ZMW\") {\n        const priorRate = readPreviousExampleRate(priorVisit);\n        setPreviousExampleRate(priorRate);\n        if (!arrivedOnExample.current) recordExampleRateVisit(now, priorRate);\n      }\n      if (!arrivedOnExample.current) writeLastVisit(now);\n"
    ],
    [
      "    setVisitRead(true);\n  }, [productSimulationActive, cleanStartRequested, exampleActive, danielExample]);\n\n",
      "    setVisitRead(true);\n  }, [productSimulationActive, cleanStartRequested, exampleActive, danielExample, syntheticJourneyActive]);\n\n"
    ],
    [
      "    setPreviousVisit(null);\n  };\n",
      "    setPreviousVisit(null);\n    clearExampleRateHistory();\n    setPreviousExampleRate(null);\n  };\n"
    ],
    [
      "      pending={currencyComparisonPending}\n    />\n",
      "      pending={currencyComparisonPending}\n      previousExampleRate={previousExampleRate}\n    />\n"
    ]
  ],
  "app/(app)/dashboard/currency-insight.module.css": [
    [
      ".stops span:last-child { text-align: right; }\n.limit { margin-top: .75rem; font-size: .875rem; }\n",
      ".stops span:last-child { text-align: right; }\n.tickAnnotation, .tickAnnotation strong, .tickAnnotation small { display: block; font-size: inherit; }\n.limit { margin-top: .75rem; font-size: .875rem; }\n"
    ]
  ]
};

// JOURNEY-REVIEW-001 item 3 source pins, 25 Nov 2026, 19425ccd.
const ITEM_3_BASE: Record<string, string> = {
  "app/(app)/dashboard/CurrencyInsight.tsx": "89d50ad679391dee40fa99bb916a18de180d77990c4e8e4004c31af7e2786daf",
  "app/(app)/dashboard/page.tsx": "0dc28d7fda3688e85744b7bf0c01421923734f1854f9e6136ea0ddf0b1d5e537"
};
const ITEM_3_EDITS: Record<string, readonly (readonly [string, string])[]> = {
  "app/(app)/dashboard/CurrencyInsight.tsx": [
    [
      "import { useRef, useState } from 'react';",
      "import { useRef, useState } from 'react';\nimport { LiveRateRow, useDailyRate } from './LiveRateRow';"
    ],
    [
      "  const [opened, setOpened] = useState(false);\n  if (!ready) return null;",
      "  const [opened, setOpened] = useState(false);\n  const ownZmwComparison = currency === 'ZMW' && previousExampleRate !== undefined;\n  const dailyRate = useDailyRate(ready && ownZmwComparison, opened);\n  if (!ready) return null;"
    ],
    [
      "  const localFigure = `${currency} ${formatRateCents(result.cents)}`;\n  const ownZmwComparison = currency === 'ZMW' && previousExampleRate !== undefined;\n  const todayRate = ZMW_EXAMPLE_RATES[1];",
      "  const localFigure = `${currency} ${formatRateCents(result.cents)}`;\n  const todayRate = ZMW_EXAMPLE_RATES[1];"
    ],
    [
      "            <p>Your US dollar amount is multiplied by each example rate and rounded to two decimal places. Deposits, withdrawals, fees and spreads are not included. This is not your account history or live market data. No money moves.</p>",
      "            <p>Your US dollar amount is multiplied by each example rate and rounded to two decimal places. Deposits, withdrawals, fees and spreads are not included. {ownZmwComparison ? 'These figures use example rates only. They are not your account history.' : 'This is not your account history or live market data.'} No money moves.</p>\n            {ownZmwComparison && dailyRate ? <LiveRateRow rate={dailyRate} /> : null}"
    ]
  ],
  "app/(app)/dashboard/page.tsx": [
    [
      "import { CurrencyInsight } from \"./CurrencyInsight\";",
      "import { CurrencyInsight } from \"./CurrencyInsight\";\nimport { mountRateAttribution } from \"./RateAttribution\";"
    ],
    [
      "      <div className={home.accordionContent}>\n        <PolicyDisclosure",
      "      <div className={home.accordionContent} ref={mountRateAttribution}>\n        <PolicyDisclosure"
    ]
  ]
};

export function reverseDailyRate(path: string, value: string): string {
  const edits = ITEM_3_EDITS[path];
  if (!edits) return value;
  for (const [before, after] of [...edits].reverse()) {
    if (value.split(after).length - 1 !== 1) throw new Error(`Item 3 literal count mismatch: ${path}`);
    value = value.replace(after, () => before);
  }
  if (createHash('sha256').update(value).digest('hex') !== ITEM_3_BASE[path]) {
    throw new Error(`Item 3 unrelated source drift: ${path}`);
  }
  return value;
}

// PLAN-INTENT-001 (#1109) Dashboard edits, Founder test amendment Part 1b.
// Reverse these exact literals first, then the unchanged JOURNEY-REVIEW-001 chain.
const PLAN_INTENT_MAIN_BASE: Record<string, string> = {
  "app/(app)/dashboard/ExampleLineChart.tsx": "e538e8477ec4424014d91a583da4a1f0d5b2caf250b425b8c6c5b139451ffd93",
  "app/(app)/dashboard/PositionLine.tsx": "265d83f3d316e5cef0ea9ed117ba0ee4461a87e0bb73759cb34a59a30d34769d",
  "app/(app)/dashboard/page.tsx": "15499e144edd53a9142feecea02704cdb72ebbc5ed1ad665c9c1180ba0856ba3",
  "app/(app)/dashboard/synthetic-home.module.css": "0ff6f11a6691895ad02e0c0491147d46c3a3e8e62ad5edb0d2259b53765046fd"
};
export const PLAN_INTENT_DASHBOARD_EDITS: Record<string, readonly (readonly [string, string])[]> = {
  "app/(app)/dashboard/ExampleLineChart.tsx": [
    ["i", "import { useContext, useSyncExternalStore } from 'react';\nimport { VIS_SCALE_COPY } from '../../../lib/copy/vis-scale-copy';\ni"],
    ["\n", "\n// Internal own-journey calibration; never a deposit limit or participant label.\nconst OWN_SCALE_KEY = 'hedgr.simulation.chart-scale';\nconst ownScaleListeners = new Set<() => void>();\nlet memoryScale = 1000;\nlet scaleMemoryOnly = false;\nconst scaleFloor = () => 1000;\n\nfunction journeyTier(maximum: number): number {\n  let decade = 1000;\n  while (maximum > decade * 5) decade *= 10;\n  return maximum <= decade ? decade : maximum <= decade * 2 ? decade * 2 : decade * 5;\n}\nfunction readOwnSimulationScale(): number {\n  if (typeof window === 'undefined') return 1000;\n  if (scaleMemoryOnly) return memoryScale;\n  try {\n    const stored = Number(window.localStorage.getItem(OWN_SCALE_KEY));\n    return Number.isFinite(stored) && stored >= 1000 && journeyTier(stored) === stored ? stored : 1000;\n  } catch { return memoryScale; }\n}\nfunction subscribeOwnSimulationScale(listener: () => void): () => void {\n  ownScaleListeners.add(listener);\n  const onStorage = (event: StorageEvent) => {\n    if (event.key === OWN_SCALE_KEY || event.key === null) {\n      scaleMemoryOnly = false;\n      listener();\n    }\n  };\n  window.addEventListener('storage', onStorage);\n  return () => { ownScaleListeners.delete(listener); window.removeEventListener('storage', onStorage); };\n}\nfunction rememberOwnSimulationScale(value: number): void {\n  const next = Math.max(readOwnSimulationScale(), value);\n  if (!Number.isFinite(next) || next === readOwnSimulationScale()) return;\n  memoryScale = next;\n  try { window.localStorage.setItem(OWN_SCALE_KEY, String(next)); scaleMemoryOnly = false; }\n  catch { scaleMemoryOnly = true; }\n  ownScaleListeners.forEach(listener => listener());\n}\nexport function resetOwnSimulationScale(): void {\n  memoryScale = 1000;\n  try { window.localStorage.removeItem(OWN_SCALE_KEY); scaleMemoryOnly = false; }\n  catch { scaleMemoryOnly = true; }\n  ownScaleListeners.forEach(listener => listener());\n}\n\n"],
    ["\n", "\ntype OwnSimulationEntries = readonly Pick<PositionEntry, 'id' | 'balanceBefore' | 'balanceAfter'>[];\ntype OwnSimulationChartProps = Extract<ChartProps, { mode: 'step' }> & { ownSimulation?: OwnSimulationEntries };\nconst OwnSimulationEntriesContext = createContext<OwnSimulationEntries | undefined>(undefined);\n\n"],
    [") {\n  if (props.mode === 'step') return <ActivityLine {...props} />;", " | OwnSimulationChartProps) {\n  if (props.mode === 'step') {\n    return (\n      <OwnSimulationEntriesContext.Provider value={'ownSimulation' in props ? props.ownSimulation : undefined}>\n        <ActivityLine {...props} />\n      </OwnSimulationEntriesContext.Provider>\n    );\n  }"],
    [" ", "  const ownSimulation = useContext(OwnSimulationEntriesContext);\n  const fixedOwn = !example && ownSimulation !== undefined;\n  const storedScale = useSyncExternalStore(subscribeOwnSimulationScale, fixedOwn ? readOwnSimulationScale : scaleFloor, scaleFloor);\n  const maximum = fixedOwn ? ownSimulation.reduce((high, entry) => Math.max(high,\n    Number.isFinite(entry.balanceBefore) ? entry.balanceBefore : 0,\n    Number.isFinite(entry.balanceAfter) ? entry.balanceAfter : 0), 1000) : 1000;\n  const journeyScale = Math.max(storedScale, journeyTier(maximum));\n  useEffect(() => { if (fixedOwn) rememberOwnSimulationScale(journeyScale); }, [fixedOwn, journeyScale]);\n "],
    [" ", "  const [windowEnd, setWindowEnd] = useState(series.length - 1);\n "],
    ["point.value) || !Number.isFinite(Date.parse(point.at)))", "Date.parse(point.at)) || (!fixedOwn && !Number.isFinite(point.value)))) {\n    throw new RangeError('ExampleLineChart needs non-empty finite readings');\n  }\n  if (fixedOwn && ownSimulation.length !== series.length"],
    [" ", "  const cards = [...events].filter(event => event.kind !== 'reading').sort((a, b) => b.at - a.at || events.indexOf(b) - events.indexOf(a));\n  const selectedIndex = Math.max(0, cards.findIndex(event => event.id === selectedId));\n  const selected = cards[selectedIndex];\n  const capacity = size.plot >= 768 ? 8 : size.plot >= 240 ? 4 : 2;\n  const selectedRealIndex = fixedOwn ? ownSimulation.findIndex(entry => entry.id === selected?.id) : -1;\n  let end = Math.min(series.length - 1, Math.max(0, windowEnd));\n  let start = Math.max(0, end - capacity + 1);\n  // Resize and newly appended entries keep the real selected event in view.\n  if (selectedRealIndex < start && selectedRealIndex >= 0) { start = selectedRealIndex; end = Math.min(series.length - 1, start + capacity - 1); }\n  else if (selectedRealIndex > end) { end = selectedRealIndex; start = Math.max(0, end - capacity + 1); }\n "],
    ["Match reading-derived padding, without a zero floor or fabricated initial balance", "The unopted step modes retain their reading-derived domain exactly"],
    ["94 - (value / scale - low + padding) / (high - low + padding * 2) * 88;\n  const points = series.map((point, index) => ({ ...point, x: x(index + (visitIndex >= 0 && index >= visitIndex ? 1 : 0)), y: y(values[index]) }));\n  const path =", "fixedOwn ? 94 - value / journeyScale * 88 : 94 - (value / scale - low + padding) / (high - low + padding * 2) * 88;\n  const allPoints = series.map((point, index) => ({ ...point, x: fixedOwn ? 300 - gutter - (end - index) * (300 - 2 * gutter) / capacity : x(index + (visitIndex >= 0 && index >= visitIndex ? 1 : 0)), y: y(values[index]) }));\n  const points = fixedOwn ? allPoints.slice(start, end + 1) : allPoints;\n  const boundary = fixedOwn ? ownSimulation[start].balanceBefore : 0;\n  const rangeValues = fixedOwn ? [boundary, ...ownSimulation.slice(start, end + 1).map(entry => entry.balanceBefore), ...series.slice(start, end + 1).map(point => point.value), ...values.slice(start, end + 1)] : [];\n  const fallback = fixedOwn && (!Number.isFinite(journeyScale) || rangeValues.some(value => value < 0 || !Number.isFinite(value)));\n  const path = fixedOwn\n    ? `M ${gutter} ${y(boundary)} ${points.map(point => `H ${point.x} V ${point.y}`).join(' ')}`\n    :"],
    ["t l", "t allL"],
    ["point = p", "ownIndex = fixedOwn ? ownSimulation.findIndex(entry => entry.id === event.id) : -1;\n    const point = fixedOwn ? allPoints[ownIndex] : allP"],
    [" ", "  const visibleIds = fixedOwn ? new Set(ownSimulation.slice(start, end + 1).map(entry => entry.id)) : null;\n  const located = visibleIds ? allLocated.filter(event => visibleIds.has(event.id)) : allLocated;\n "],
    [");\n  const cards = [...events].filter(event => event.kind !== 'reading').sort((a, b) => b.at - a.at || events.indexOf(b) - events.indexOf(a));\n  const selectedIndex = Math.max(0, cards.findIndex(event => event.id === selectedId));\n  const selected = cards[selectedIndex];\n  const n", ");\n  const n"],
    ["s = example || lastVisit === null ? [] : placeLabels(selectLabels(located, lastVisit, size.screen)", "Anchor = fixedOwn ? located.filter(event => lastVisit !== null && event.at > lastVisit).at(-1) : null;\n  const labelInputs = selectLabels(allLocated, lastVisit, size.screen);\n  const labels = example || lastVisit === null ? [] : placeLabels(fixedOwn ? (labelAnchor ? labelInputs.map(label => ({ ...label, id: labelAnchor.id, x: labelAnchor.x })) : []) : labelInputs"],
    [" setSelectedId(next.id); setHintDismissed(true);", "\n      setSelectedId(next.id); setHintDismissed(true);\n      if (fixedOwn) {\n        const q = ownSimulation.findIndex(entry => entry.id === next.id);\n        setWindowEnd(q < start ? Math.min(series.length - 1, q + capacity - 1) : q > end ? q : end);\n      }\n   "],
    [">", " data-vis-scale-state={fixedOwn ? fallback ? 'activity-only' : 'plot' : undefined} data-vis-scale-start={fixedOwn ? start : undefined} data-vis-scale-end={fixedOwn ? end : undefined} data-vis-scale-slots={fixedOwn ? capacity : undefined} data-vis-scale-boundary={fixedOwn ? boundary : undefined}>"],
    [" ", "        {fallback ? <p data-testid=\"vis-scale-fallback\">{VIS_SCALE_COPY.fallback}</p> : <>\n "],
    ["p", "fixedOwn ? gutter : p"],
    ["/", "data-event-id={fixedOwn ? ownSimulation[start + index].id : undefined} /"],
    ["!noChange && selectedPoint ? <span aria-hidden=\"true\" data-chart-selected", "(fixedOwn || !noChange) && selectedPoint ? <span aria-hidden=\"true\" data-chart-selected data-event-id={fixedOwn ? selected?.id : undefined}"],
    [" ", "        </>}\n "],
  ],
  "app/(app)/dashboard/PositionLine.tsx": [
    ["/", "ownSimulation={props.entries} /"],
  ],
  "app/(app)/dashboard/page.tsx": [
    ["i", "import { resetOwnSimulationScale } from \"./ExampleLineChart\";\ni"],
    ["i", "import { PlanningReadCard } from './PlanningReadCard';\nimport { setSimulationIntent } from '../../../lib/state/simulation-intent';\ni"],
    [" ", "        if (syntheticJourneyActive && selectedExample === \"own\") setSimulationIntent(null);\n "],
    [" ", "    setSimulationIntent(null);\n    resetOwnSimulationScale();\n    setArrivalAnnouncement(formatUsd(0));\n "],
    ["s", "current => current === formatUsd(0) ? current : s"],
    ["/>\n      {ownRateLine}\n    </d", "/>\n    </d"],
    ["n>\n        {ownRateLine}\n      </div>\n    );\n  } ", "n>\n      </div>\n    );\n  } "],
    [">\n        {ownRateLine}\n      </div>\n    );\n  }\n", ">\n      </div>\n    );\n  }\n"],
    [">\n          <div className={home.overviewGrid}>\n            <div className={home.positionPanel}>\n              {balanceHero}\n              {positionLine}\n            </div>\n            <div className={home.insights}>\n              {homeObservation}\n              {homeUtilities}\n            </div>", "div className=\"min-w-0 space-y-6\">\n          <div className={home.positionPanel}>{balanceHero}</div>\n          {homeObservation}\n          {homeUtilities}\n          {positionLine}\n          {selectedExample === \"own\" ? <PlanningReadCard /> : null}\n          <div className=\"min-w-0 space-y-2\">\n            {currencyContext}\n            {ownRateLine}"],
    ["  {currencyContext}\n        </>\n      ) : p", "</div>\n      ) : p"],
    ["<E", "{!syntheticJourneyActive ? <E"],
    ["  />", "  /> : null}"],
    ["}>\n            <details className={home.accordion} data-testid=\"research-planning-targets\">\n              <summary className={home.accordionSummary}>\n                <span>Planning targets<span className={home.accordionSubtitle}>Targets only · No money moved</span></span>\n                {accordionChevron}\n              </summary>\n              <div className={home.accordionContent}><EngineAllocationBands engineState={engineState} collapsed /></div>\n            </details>\n            {d", "}>\n            {d"],
  ],
  "app/(app)/dashboard/synthetic-home.module.css": [
    ["@", "\n/* The own activity-only state occupies only its explanation; drawn plots stay exact. */\n[data-vis-scale-state=\"activity-only\"] > .visualiserPlot { height: auto; min-height: 0; margin-block: 0; }\n\n/* PLAN-INTENT-001 Part 1c: the Planning chooser keeps whole words inside its card at 320px with 200% text. */\n@media (max-width: 22.5rem) {\n  .shell [data-testid=\"planning-read-card\"]:has(> fieldset) { padding-inline: .5rem; }\n  .shell [data-testid=\"planning-read-card\"] fieldset label { flex-wrap: wrap; }\n  .shell [data-testid=\"planning-read-card\"] fieldset label > span { flex: 1 1 min-content; }\n}\n\n@"],
  ],
};
export function reversePlanIntentDashboard(
  path: string, value: string, edits = PLAN_INTENT_DASHBOARD_EDITS,
): string {
  const pairs = edits[path];
  if (!pairs) return value;
  for (const [before, after] of [...pairs].reverse()) {
    if (value.split(after).length - 1 !== 1) throw new Error(`PLAN-INTENT-001 literal count mismatch: ${path}`);
    value = value.replace(after, () => before);
  }
  if (createHash('sha256').update(value).digest('hex') !== PLAN_INTENT_MAIN_BASE[path]) {
    throw new Error(`PLAN-INTENT-001 unrelated Dashboard drift: ${path}`);
  }
  return value;
}

function reverseStep3a(path: string, value: string): string {
  const edits = STEP_3A_EDITS[path];
  if (!edits) return value;
  for (const [before, after] of [...edits].reverse()) {
    if (value.split(after).length - 1 !== 1) throw new Error(`Step 3a literal count mismatch: ${path}`);
    value = value.replace(after, () => before);
  }
  if (createHash('sha256').update(value).digest('hex') !== STEP_3A_BASE[path]) {
    throw new Error(`Step 3a unrelated source drift: ${path}`);
  }
  return value;
}

export function journeyPreRuntime(path: string, value: string, referenceRateReversed = false): string {
  if (!referenceRateReversed) value = reverseReferenceRateRuntime(path, reversePurposeReadRuntime(path, value));
  return reverseStep2(path, reverseStep3a(path, reverseDailyRate(path, value)));
}

function reverseStep2(path: string, value: string): string {
  for (const [before, after, count] of [...(EDITS[path] ?? [])].reverse()) {
    if (value.split(after).length - 1 !== count) throw new Error(`JOURNEY-REVIEW-001 literal count mismatch: ${path}`);
    value = value.split(after).join(before);
  }
  return value;
}
function assertStep3aRejection(path: string, value: string, error: string): void {
  try {
    reverseStep3a(path, value);
  } catch (caught) {
    if (caught instanceof Error && caught.message === `Step 3a ${error}: ${path}`) return;
    throw caught;
  }
  throw new Error(`Step 3a mutation escaped: ${path}`);
}

export function assertJourneySourceReversals(): void {
  for (const [path, edits] of Object.entries(STEP_3A_EDITS)) {
    const current = reverseDailyRate(path, reversePlanIntentDashboard(path, reverseReferenceRateRuntime(path, reversePurposeReadRuntime(path, reverseReferenceRateAmountRuntime(path, readFileSync(resolve(__dirname, '..', path), 'utf8'))))));
    reverseStep3a(path, current);
    for (const [before, after] of edits) {
      assertStep3aRejection(path, current.replace(after, () => before), 'literal count mismatch');
      assertStep3aRejection(path, current + after, 'literal count mismatch');
    }
    assertStep3aRejection(path, current + '\n', 'unrelated source drift');
  }
  for (const [path, edits] of Object.entries(EDITS)) {
    const current = reverseStep3a(path, reverseDailyRate(path, reversePlanIntentDashboard(path, reverseReferenceRateRuntime(path, reversePurposeReadRuntime(path, reverseReferenceRateAmountRuntime(path, readFileSync(resolve(__dirname, '..', path), 'utf8')))))));
    const original = reverseStep2(path, current);
    if (createHash('sha256').update(original).digest('hex') !== BASE[path]) throw new Error(`JOURNEY-REVIEW-001 unrelated source drift: ${path}`);
    for (const [before, after, count] of edits) {
      if (current.split(after).length - 1 !== count) throw new Error(`JOURNEY-REVIEW-001 literal control count: ${path}`);
      const reversed = current.split(after).join(before);
      let rejected = false;
      try { reverseStep2(path, reversed); } catch { rejected = true; }
      if (!rejected) throw new Error(`JOURNEY-REVIEW-001 literal reversal escaped: ${path}`);
    }
    let rejected = false;
    try { reverseStep2(path, original); } catch { rejected = true; }
    if (!rejected) throw new Error(`JOURNEY-REVIEW-001 reversed source escaped: ${path}`);
  }
}
