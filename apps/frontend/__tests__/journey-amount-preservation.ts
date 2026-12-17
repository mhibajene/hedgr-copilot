import { journeyPreRuntime, reversePurposeReadRuntime, reverseReferenceRateRuntime } from './journey-quality-preservation';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

// HOME-DAILY-RATE-001 exact ReferenceRateAmount changes.
const REFERENCERATEAMOUNT_EDITS: Record<string, readonly (readonly [string, string])[]> = {
  "app/(app)/deposit/page.tsx": [
    [
      "import { useLatestFx } from '../../../lib/hooks/useLatestFx';\nimport { resolveMarket, resolveLocalCurrencyCode } from '../../../config/market';\nimport { getSimulationDisplayRate, useSimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';\nimport { EmptyState, ErrorState } from '@hedgr/ui';\nimport { FxRateBlock, MarketDataContinuityPanel, TxReviewSimulatorBanner } from '../../../components';\n",
      "import { useLatestFx } from '../../../lib/hooks/useLatestFx';\nimport { resolveMarket, resolveLocalCurrencyCode } from '../../../config/market';\nimport { useSimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';\nimport { useReferenceRate } from '../../../lib/live-rate/useReferenceRate';\nimport { FRESH_MS, provenanceOf, type RateProvenance } from '../../../lib/live-rate/reference-rate';\nimport { depositRateAsOf, depositUsdReason, rateValueText } from '../../../lib/copy/reference-rate-copy';\nimport { LiveRateRow } from '../dashboard/LiveRateRow';\nimport { RateProviderLink } from '../dashboard/RateAttribution';\nimport { EmptyState, ErrorState } from '@hedgr/ui';\nimport { FxRateBlock, MarketDataContinuityPanel, TxReviewSimulatorBanner } from '../../../components';\n"
    ],
    [
      "  CLASS_A_VAL_002_JOURNEY_VALUE,\n  getSyntheticJourneyHref,\n  getSyntheticJourneyRate,\n  isSyntheticJourneyPrimaryCondition,\n  isSyntheticJourneyLinkContext,\n",
      "  CLASS_A_VAL_002_JOURNEY_VALUE,\n  getSyntheticJourneyHref,\n  isSyntheticJourneyPrimaryCondition,\n  isSyntheticJourneyLinkContext,\n"
    ],
    [
      "  const marketQuote = resolveLocalCurrencyCode(market);\n  const displayCurrency = useSimulationDisplayCurrency(syntheticJourneyActive);\n  const quote = syntheticJourneyActive ? displayCurrency : marketQuote;\n  // Keep the existing provider pair independent of the simulation preference.\n  const fx = useLatestFx(`USD${marketQuote}`);\n  const backendRate = fx.status === 'success' && fx.data ? fx.data.rate : null;\n  const rate = syntheticJourneyActive\n    ? getSimulationDisplayRate(displayCurrency)\n    : unavailableDataScenario\n      ? null\n",
      "  const marketQuote = resolveLocalCurrencyCode(market);\n  const displayCurrency = useSimulationDisplayCurrency(syntheticJourneyActive);\n  const { rate: referenceRate, currentResponse } = useReferenceRate('deposit', syntheticJourneyActive);\n  const rateLoading = referenceRate.mode === 'unavailable' && referenceRate.reason === 'loading';\n  const usdEntry = syntheticJourneyActive && !rateLoading && !currentResponse;\n  const quote = syntheticJourneyActive ? (usdEntry ? 'USD' : displayCurrency) : marketQuote;\n  const formProvenance = provenanceOf(referenceRate, displayCurrency);\n  // Keep the existing provider pair independent of the simulation preference.\n  const fx = useLatestFx(`USD${marketQuote}`);\n  const backendRate = fx.status === 'success' && fx.data ? fx.data.rate : null;\n  const rate = syntheticJourneyActive\n    ? currentResponse?.rates[displayCurrency] ?? null\n    : unavailableDataScenario\n      ? null\n"
    ],
    [
      "\n  const [amountLocalStr, setAmountLocalStr] = useState<string>('100');\n  const [txnRef, setTxnRef] = useState<string | null>(null);\n  const receiptSource = useLedgerStore(s => txnRef ? s.getByTxnRef(txnRef) : undefined);\n",
      "\n  const [amountLocalStr, setAmountLocalStr] = useState<string>('100');\n  const loadedQuote = useRef<string | null>(null);\n  useEffect(() => {\n    if (!syntheticJourneyActive || rateLoading) return;\n    if (loadedQuote.current !== null && loadedQuote.current !== quote) setAmountLocalStr('');\n    loadedQuote.current = quote;\n  }, [quote, rateLoading, syntheticJourneyActive]);\n  const [capturedRate, setCapturedRate] = useState<RateProvenance | null>(null);\n  const [txnRef, setTxnRef] = useState<string | null>(null);\n  const receiptSource = useLedgerStore(s => txnRef ? s.getByTxnRef(txnRef) : undefined);\n"
    ],
    [
      "  }, [productSimulationActive, unavailableDataScenario, transactions]);\n  const receiptQuote = restoredReceipt?.view.quote ?? quote;\n  const receiptRate = restoredReceipt ? restoredReceipt.view.rate : rate;\n\n  const [requestStatus, setStatus] = useState<'IDLE' | 'PENDING' | 'CONFIRMED' | 'FAILED'>('IDLE');\n",
      "  }, [productSimulationActive, unavailableDataScenario, transactions]);\n  const receiptQuote = restoredReceipt?.view.quote ?? quote;\n  const receiptProvenance = restoredReceipt ? restoredReceipt.view.provenance : capturedRate;\n\n  const [requestStatus, setStatus] = useState<'IDLE' | 'PENDING' | 'CONFIRMED' | 'FAILED'>('IDLE');\n"
    ],
    [
      "      recordedAt: recordedAt ?? tx.created_at,\n      balanceBefore: balanceBefore,\n      amountInput: amountLocalStr, quote, rate,\n    });\n  }, [productSimulationActive, restoredReceipt, txnRef, transactions, recordedAt, balanceBefore, amountLocalStr, quote, rate]);\n\n  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);\n",
      "      recordedAt: recordedAt ?? tx.created_at,\n      balanceBefore: balanceBefore,\n      amountInput: amountLocalStr,\n      quote: syntheticJourneyActive ? capturedRate?.code ?? 'USD' : quote,\n      rate: syntheticJourneyActive ? capturedRate?.rate ?? null : rate,\n      ...(capturedRate ? { provenance: capturedRate } : {}),\n    });\n  }, [productSimulationActive, restoredReceipt, txnRef, transactions, recordedAt, balanceBefore, amountLocalStr, quote, rate, syntheticJourneyActive, capturedRate]);\n\n  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);\n"
    ],
    [
      "  const hasPositiveAmount = amountLocalNum !== null && amountLocalNum > 0;\n  const usdPreview =\n    hasPositiveAmount && rate !== null ? +(amountLocalNum / rate).toFixed(2) : null;\n  const roundsToZero = productSimulationActive && usdPreview === 0;\n  const amountIsInvalid = (amountLocalStr !== '' && !hasPositiveAmount) || roundsToZero;\n",
      "  const hasPositiveAmount = amountLocalNum !== null && amountLocalNum > 0;\n  const usdPreview =\n    hasPositiveAmount && (rate !== null || usdEntry) ? +(amountLocalNum / (rate ?? 1)).toFixed(2) : null;\n  const roundsToZero = productSimulationActive && usdPreview === 0;\n  const amountIsInvalid = (amountLocalStr !== '' && !hasPositiveAmount) || roundsToZero;\n"
    ],
    [
      "\n  const canConfirmWithoutRate = txReviewFlags.bypassFxForConfirm;\n  const rateAllowsConfirm = rate !== null || canConfirmWithoutRate;\n\n  useEffect(() => {\n",
      "\n  const canConfirmWithoutRate = txReviewFlags.bypassFxForConfirm;\n  const rateAllowsConfirm = syntheticJourneyActive\n    ? !rateLoading && (usdEntry || rate !== null)\n    : rate !== null || canConfirmWithoutRate;\n\n  useEffect(() => {\n"
    ],
    [
      "    if (!rateAllowsConfirm) return;\n\n    const usdForStub = rate !== null && usdPreview !== null ? usdPreview : 0;\n    acknowledged.current = false;\n    setStatus('PENDING');\n",
      "    if (!rateAllowsConfirm) return;\n\n    if (syntheticJourneyActive && loadedQuote.current !== quote) return;\n    const confirmedAt = Date.now();\n    if (currentResponse && confirmedAt - Date.parse(currentResponse.asOf) >= FRESH_MS) return;\n    const captured = currentResponse && formProvenance?.mode === 'live' ? formProvenance : null;\n    setCapturedRate(captured);\n    const usdForStub = usdPreview ?? 0;\n    acknowledged.current = false;\n    setStatus('PENDING');\n"
    ],
    [
      "    }\n\n    const now = Date.now();\n    setRecordedAt(now);\n    // When rate is missing, zeros are technical simulation placeholders only (MC-S2-021);\n    // UI must keep conversion preview unavailable — not economic truth.\n    const amountUsdLedger = rate !== null && usdPreview !== null ? usdPreview : 0;\n    // The legacy ledger field is explicitly ZMW. Normalize the confirmed USD\n    // reference rather than persisting a selected-currency input under that name.\n    const fxRateLedger = syntheticJourneyActive\n      ? getSyntheticJourneyRate('ZMW')\n      : rate !== null ? rate : 0;\n    const amountZmwLedger = syntheticJourneyActive\n",
      "    }\n\n    const now = syntheticJourneyActive ? confirmedAt : Date.now();\n    setRecordedAt(now);\n    // When rate is missing, zeros are technical simulation placeholders only (MC-S2-021);\n    // UI must keep conversion preview unavailable — not economic truth.\n    const amountUsdLedger = usdForStub;\n    // The legacy ledger field is explicitly ZMW. Normalize the confirmed USD\n    // reference rather than persisting a selected-currency input under that name.\n    const fxRateLedger = syntheticJourneyActive\n      ? currentResponse?.rates.ZMW ?? 0\n      : rate !== null ? rate : 0;\n    const amountZmwLedger = syntheticJourneyActive\n"
    ],
    [
      "\n  const acknowledgeReceipt: React.MouseEventHandler<HTMLElement> = event => {\n    if (event.target instanceof Element && event.target.closest('[data-simulation-receipt] a[href]')) {\n      acknowledged.current = true;\n      clearSimulationReceipt(txnRef ?? undefined);\n",
      "\n  const acknowledgeReceipt: React.MouseEventHandler<HTMLElement> = event => {\n    if (event.target instanceof Element && event.target.closest('[data-simulation-receipt] a[href]:not([target=\"_blank\"])')) {\n      acknowledged.current = true;\n      clearSimulationReceipt(txnRef ?? undefined);\n"
    ],
    [
      "              ...(amountLocalNum !== null ? [{ label: 'Amount', value: receiptSource?.source_local_amount !== undefined && receiptSource.source_local_currency ? formatLocalCurrency(receiptSource.source_local_amount, receiptSource.source_local_currency) : formatLocalCurrency(amountLocalNum, receiptQuote) }] : []),\n              { label: 'Shown as', value: `+$${formatLocalCurrency(usdToCredit)}` },\n              ...(syntheticJourneyActive && receiptRate !== null ? [{ label: 'Example rate', value: `1 USD = ${receiptRate.toFixed(2)} ${receiptQuote}` }] : []),\n              ...(balanceBefore !== null ? [{ label: 'Balance now ', value: <b>${formatLocalCurrency(balanceBefore + usdToCredit)}</b> }] : []),\n              { label: 'Real money moved', value: 'None' },\n",
      "              ...(amountLocalNum !== null ? [{ label: 'Amount', value: receiptSource?.source_local_amount !== undefined && receiptSource.source_local_currency ? formatLocalCurrency(receiptSource.source_local_amount, receiptSource.source_local_currency) : formatLocalCurrency(amountLocalNum, receiptQuote) }] : []),\n              { label: 'Shown as', value: `+$${formatLocalCurrency(usdToCredit)}` },\n              ...(syntheticJourneyActive && receiptProvenance ? [{\n                label: 'Daily rate',\n                value: <>{rateValueText(receiptProvenance)}<br />{depositRateAsOf(receiptProvenance.asOf)}<br /><RateProviderLink /></>,\n              }] : []),\n              ...(balanceBefore !== null ? [{ label: 'Balance now ', value: <b>${formatLocalCurrency(balanceBefore + usdToCredit)}</b> }] : []),\n              { label: 'Real money moved', value: 'None' },\n"
    ],
    [
      "          data-testid=\"deposit-fx-block\"\n        >\n          Example rate: 1 USD = {rate === null ? null : formatLocalCurrency(rate)} {quote}. Not a live rate.\n        </div>\n      ) : unavailableDataScenario || fx.status === 'error' ? (\n",
      "          data-testid=\"deposit-fx-block\"\n        >\n          {formProvenance ? <LiveRateRow rate={formProvenance} /> : null}\n          {usdEntry ? <p>{depositUsdReason(referenceRate.mode === 'stale' ? referenceRate.asOf : undefined)}</p> : null}\n        </div>\n      ) : unavailableDataScenario || fx.status === 'error' ? (\n"
    ],
    [
      "          id=\"deposit-amount\"\n          type=\"text\"\n          inputMode=\"numeric\"\n          value={amountLocalStr}\n          onChange={(e) => {\n            const next = e.target.value;\n            if (/^-?\\d*$/.test(next)) setAmountLocalStr(next);\n          }}\n          onBlur={() => {\n            if (!hasPositiveAmount || amountLocalNum === null) return;\n            const parsed = Math.trunc(amountLocalNum);\n            setAmountLocalStr(String(parsed));\n",
      "          id=\"deposit-amount\"\n          type=\"text\"\n          inputMode={syntheticJourneyActive ? \"decimal\" : \"numeric\"}\n          disabled={syntheticJourneyActive && rateLoading}\n          value={amountLocalStr}\n          onChange={(e) => {\n            const next = e.target.value;\n            if ((syntheticJourneyActive ? /^-?\\d*(?:\\.\\d{0,2})?$/ : /^-?\\d*$/).test(next)) setAmountLocalStr(next);\n          }}\n          onBlur={() => {\n            if (syntheticJourneyActive || !hasPositiveAmount || amountLocalNum === null) return;\n            const parsed = Math.trunc(amountLocalNum);\n            setAmountLocalStr(String(parsed));\n"
    ],
    [
      "        data-testid=\"deposit-conversion-preview\"\n      >\n        {rate !== null && usdPreview !== null && amountLocalNum !== null ? (\n          productSimulationActive ? (\n            <div className=\"space-y-1\" data-testid=\"deposit-balance-change\">\n",
      "        data-testid=\"deposit-conversion-preview\"\n      >\n        {usdPreview !== null && amountLocalNum !== null ? (\n          productSimulationActive ? (\n            <div className=\"space-y-1\" data-testid=\"deposit-balance-change\">\n"
    ]
  ],
  "app/(app)/withdraw/page.tsx": [
    [
      "  TxReviewSimulatorBanner,\n} from '../../../components';\nimport { useLatestFx } from '../../../lib/hooks/useLatestFx';\nimport { formatLocalCurrency } from '../../../lib/utils/money';\nimport { resolveMarket, resolveLocalCurrencyCode } from '../../../config/market';\nimport { formatSimulationDisplayEstimate, getSimulationDisplayRate, useSimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';\nimport {\n  PublicTxStatus,\n",
      "  TxReviewSimulatorBanner,\n} from '../../../components';\nimport { useReferenceRate } from '../../../lib/live-rate/useReferenceRate';\nimport { computeOwnFigure, provenanceOf, type RateProvenance } from '../../../lib/live-rate/reference-rate';\nimport { RATE_UNAVAILABLE, rateValueText, withdrawalRateAsOf } from '../../../lib/copy/reference-rate-copy';\nimport { LiveRateRow } from '../dashboard/LiveRateRow';\nimport { RateProviderLink } from '../dashboard/RateAttribution';\nimport { useLatestFx } from '../../../lib/hooks/useLatestFx';\nimport { formatLocalCurrency } from '../../../lib/utils/money';\nimport { resolveMarket, resolveLocalCurrencyCode } from '../../../config/market';\nimport { useSimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';\nimport {\n  PublicTxStatus,\n"
    ],
    [
      "  const fx = useLatestFx(`USD${marketQuote}`);\n  const backendRate = fx.status === 'success' && fx.data ? fx.data.rate : null;\n  const rate = unavailableDataScenario ? null : syntheticJourneyActive ? getSimulationDisplayRate(displayCurrency) : backendRate;\n  const confirmTx = useLedgerStore((s) => s.confirm);\n  const failTx = useLedgerStore((s) => s.fail);\n",
      "  const fx = useLatestFx(`USD${marketQuote}`);\n  const backendRate = fx.status === 'success' && fx.data ? fx.data.rate : null;\n  const { rate: referenceRate } = useReferenceRate('withdraw', syntheticJourneyActive);\n  const formProvenance = provenanceOf(referenceRate, displayCurrency);\n  const rate = unavailableDataScenario ? null : syntheticJourneyActive ? formProvenance?.rate ?? null : backendRate;\n  const [capturedRate, setCapturedRate] = useState<RateProvenance | null>(null);\n  const confirmTx = useLedgerStore((s) => s.confirm);\n  const failTx = useLedgerStore((s) => s.fail);\n"
    ],
    [
      "    setStatus('PENDING');\n  }, [productSimulationActive, unavailableDataScenario, transactions]);\n  const receiptQuote = restoredReceipt?.view.quote ?? quote;\n  const receiptRate = restoredReceipt ? restoredReceipt.view.rate : rate;\n\n\n",
      "    setStatus('PENDING');\n  }, [productSimulationActive, unavailableDataScenario, transactions]);\n  const receiptProvenance = restoredReceipt ? restoredReceipt.view.provenance : capturedRate;\n  const receiptQuote = syntheticJourneyActive ? receiptProvenance?.code ?? 'USD' : restoredReceipt?.view.quote ?? quote;\n  const receiptRate = syntheticJourneyActive ? receiptProvenance?.rate ?? null : restoredReceipt ? restoredReceipt.view.rate : rate;\n\n\n"
    ],
    [
      "      recordedAt: recordedAt ?? tx.created_at,\n      balanceBefore: balanceBeforeWithdrawal,\n      amountInput: usdInput, quote, rate,\n    });\n  }, [productSimulationActive, restoredReceipt, txnRef, transactions, recordedAt, balanceBeforeWithdrawal, usdInput, quote, rate]);\n\n  const [withdrawMethods, setWithdrawMethods] = useState<WithdrawMethod[]>([]);\n",
      "      recordedAt: recordedAt ?? tx.created_at,\n      balanceBefore: balanceBeforeWithdrawal,\n      amountInput: usdInput, quote: receiptQuote, rate: receiptRate,\n      ...(receiptProvenance ? { provenance: receiptProvenance } : {}),\n    });\n  }, [productSimulationActive, restoredReceipt, txnRef, transactions, recordedAt, balanceBeforeWithdrawal, usdInput, receiptQuote, receiptRate, receiptProvenance]);\n\n  const [withdrawMethods, setWithdrawMethods] = useState<WithdrawMethod[]>([]);\n"
    ],
    [
      "\n  const canConfirmWithoutRate = txReviewFlags.bypassFxForConfirm;\n  const rateAllowsConfirm = rate !== null || canConfirmWithoutRate;\n  const usd = usdInput === '' ? 0 : Number(usdInput);\n  const hasPositiveAmount = Number.isFinite(usd) && usd > 0;\n",
      "\n  const canConfirmWithoutRate = txReviewFlags.bypassFxForConfirm;\n  const rateAllowsConfirm = syntheticJourneyActive\n    ? referenceRate.mode !== 'unavailable' || referenceRate.reason !== 'loading'\n    : rate !== null || canConfirmWithoutRate;\n  const usd = usdInput === '' ? 0 : Number(usdInput);\n  const hasPositiveAmount = Number.isFinite(usd) && usd > 0;\n"
    ],
    [
      "  const amountExceedsBalance = !simulatedResultActive && hasPositiveAmount && usd > available;\n  const displayedBalanceBefore = balanceBeforeWithdrawal ?? available;\n  const remainingAfterWithdrawal =\n    hasPositiveAmount && !amountIsInvalid && usd <= displayedBalanceBefore\n",
      "  const amountExceedsBalance = !simulatedResultActive && hasPositiveAmount && usd > available;\n  const displayedBalanceBefore = balanceBeforeWithdrawal ?? available;\n  const localBalanceBefore = syntheticJourneyActive ? computeOwnFigure(displayedBalanceBefore, displayCurrency, referenceRate) : null;\n  const remainingAfterWithdrawal =\n    hasPositiveAmount && !amountIsInvalid && usd <= displayedBalanceBefore\n"
    ],
    [
      "        amountIsInvalid || amountExceedsBalance || !rateAllowsConfirm) return;\n\n    acknowledged.current = false;\n    setBalanceBeforeWithdrawal(available);\n",
      "        amountIsInvalid || amountExceedsBalance || !rateAllowsConfirm) return;\n\n    setCapturedRate(formProvenance);\n    acknowledged.current = false;\n    setBalanceBeforeWithdrawal(available);\n"
    ],
    [
      "\n  const acknowledgeReceipt: React.MouseEventHandler<HTMLElement> = event => {\n    if (event.target instanceof Element && event.target.closest('[data-simulation-receipt] a[href]')) {\n      acknowledged.current = true;\n      clearSimulationReceipt(txnRef ?? undefined);\n",
      "\n  const acknowledgeReceipt: React.MouseEventHandler<HTMLElement> = event => {\n    if (event.target instanceof Element && event.target.closest('[data-simulation-receipt] a[href]:not([target=\"_blank\"])')) {\n      acknowledged.current = true;\n      clearSimulationReceipt(txnRef ?? undefined);\n"
    ],
    [
      "              ...(receiptRate !== null ? [{ label: 'Amount', value: formatLocalCurrency(usd * receiptRate, receiptQuote) }] : []),\n              { label: 'Shown as', value: `−$${formatLocalCurrency(usd)}` },\n              ...(syntheticJourneyActive && receiptRate !== null ? [{ label: 'Example rate', value: `1 USD = ${receiptRate.toFixed(2)} ${receiptQuote}` }] : []),\n              ...(remainingAfterWithdrawal !== null ? [{ label: 'Balance now ', value: <span data-testid=\"withdraw-balance-reconciliation\"><b>${formatLocalCurrency(remainingAfterWithdrawal)}</b></span> }] : []),\n              { label: 'Real money moved', value: 'None' },\n",
      "              ...(receiptRate !== null ? [{ label: 'Amount', value: formatLocalCurrency(usd * receiptRate, receiptQuote) }] : []),\n              { label: 'Shown as', value: `−$${formatLocalCurrency(usd)}` },\n              ...(syntheticJourneyActive && receiptProvenance ? [{\n                label: 'Daily rate',\n                value: <>{rateValueText(receiptProvenance)}<br />{withdrawalRateAsOf(receiptProvenance)}<br /><RateProviderLink /></>,\n              }] : []),\n              ...(remainingAfterWithdrawal !== null ? [{ label: 'Balance now ', value: <span data-testid=\"withdraw-balance-reconciliation\"><b>${formatLocalCurrency(remainingAfterWithdrawal)}</b></span> }] : []),\n              { label: 'Real money moved', value: 'None' },\n"
    ],
    [
      "          data-testid=\"withdraw-fx-block\"\n        >\n          Example rate: 1 USD = {rate === null ? null : formatLocalCurrency(rate)} {quote}. Not a live rate.\n        </div>\n      ) : unavailableDataScenario || fx.status === 'error' ? (\n",
      "          data-testid=\"withdraw-fx-block\"\n        >\n          {formProvenance ? <LiveRateRow rate={formProvenance} /> : <p>{RATE_UNAVAILABLE}</p>}\n        </div>\n      ) : unavailableDataScenario || fx.status === 'error' ? (\n"
    ],
    [
      "          usdAmount={displayedBalanceBefore}\n          displayEstimate={unavailableDataScenario ? '' : syntheticJourneyActive\n            ? formatSimulationDisplayEstimate(displayedBalanceBefore, displayCurrency)\n            : undefined}\n          inline\n",
      "          usdAmount={displayedBalanceBefore}\n          displayEstimate={unavailableDataScenario ? '' : syntheticJourneyActive\n            ? localBalanceBefore && formProvenance ? `≈ ${localBalanceBefore} ${withdrawalRateAsOf(formProvenance)}` : ''\n            : undefined}\n          inline\n"
    ]
  ]
};
const REFERENCERATEAMOUNT_BASE: Record<string, string> = {
  "app/(app)/deposit/page.tsx": "2ba01f294cdae50a66371e6d2fdd4c95ccefa598a06c528ef3b82b9ffc9e7f88",
  "app/(app)/withdraw/page.tsx": "613f094f7cccf0730e62a5c5b0bb5669710b6214371e47e37e1f60f650374511"
};

export function reverseReferenceRateAmountRuntime(path: string, value: string): string {
  const edits = REFERENCERATEAMOUNT_EDITS[path];
  if (!edits) return value;
  for (const [before, after] of [...edits].reverse()) {
    if (value.split(after).length !== 2) throw new Error(`HOME-DAILY-RATE-001 literal count mismatch: ${path}`);
    value = value.replace(after, () => before);
  }
  if (createHash('sha256').update(value).digest('hex') !== REFERENCERATEAMOUNT_BASE[path]) {
    throw new Error(`HOME-DAILY-RATE-001 unrelated source drift: ${path}`);
  }
  return value;
}
// End HOME-DAILY-RATE-001 ReferenceRateAmount changes.

// JOURNEY-REVIEW-001: exact amount-only source substitutions, 2026-11-19.
// Literal matches and counts fail closed; financial and unrelated source bytes stay pinned.
const AMOUNT_EDITS: Record<string, readonly (readonly [string, string, number])[]> = {
  "lib/utils/money.ts": [
    [
      "export function formatLocalCurrency(amount: number, currencyCode: string): string {",
      "export function formatLocalCurrency(amount: number, currencyCode = ''): string {",
      1
    ],
    [
      "return `${currencyCode} ${formattedNumber}`;",
      "return currencyCode ? `${currencyCode} ${formattedNumber}` : formattedNumber;",
      1
    ],
    [
      " * @param currencyCode - The ISO 4217 currency code (e.g., \"ZMW\", \"NGN\", \"KES\")",
      " * @param currencyCode - Optional ISO 4217 prefix; omit when the caller supplies the currency label",
      1
    ]
  ],
  "lib/state/last-visit.ts": [
    [
      "import { PublicTxStatus, type TxLifecycle } from '../tx';",
      "import { PublicTxStatus, type TxLifecycle } from '../tx';\nimport { formatLocalCurrency } from '../utils/money';",
      1
    ],
    [
      "return `$${Math.abs(amount).toFixed(2)}`;",
      "return `$${formatLocalCurrency(Math.abs(amount))}`;",
      1
    ]
  ],
  "lib/state/simulation-display-currency.ts": [
    [
      "import { useSyncExternalStore } from 'react';",
      "import { useSyncExternalStore } from 'react';\nimport { formatLocalCurrency } from '../utils/money';",
      1
    ],
    [
      "  const amount = (usd * getSimulationDisplayRate(currency)).toLocaleString('en-US', {\n    minimumFractionDigits: 2,\n    maximumFractionDigits: 2,\n  });\n  return `≈ ${currency} ${amount}`;",
      "  return `≈ ${formatLocalCurrency(usd * getSimulationDisplayRate(currency), currency)}`;",
      1
    ]
  ],
  "app/(app)/deposit/page.tsx": [
    [
      "usdToCredit.toFixed(2)",
      "formatLocalCurrency(usdToCredit)",
      2
    ],
    [
      "(balanceBefore + usdToCredit).toFixed(2)",
      "formatLocalCurrency(balanceBefore + usdToCredit)",
      1
    ],
    [
      "usdPreview.toFixed(2)",
      "formatLocalCurrency(usdPreview)",
      2
    ],
    [
      "`${receiptQuote} ${amountLocalNum.toFixed(2)}`",
      "formatLocalCurrency(amountLocalNum, receiptQuote)",
      1
    ],
    [
      "{amountLocalNum.toFixed(0)} {quote}",
      "{formatLocalCurrency(amountLocalNum, quote)}",
      1
    ]
  ],
  "app/(app)/withdraw/page.tsx": [
    [
      "import { useLatestFx } from '../../../lib/hooks/useLatestFx';",
      "import { useLatestFx } from '../../../lib/hooks/useLatestFx';\nimport { formatLocalCurrency } from '../../../lib/utils/money';",
      1
    ],
    [
      "usd.toFixed(2)",
      "formatLocalCurrency(usd)",
      2
    ],
    [
      "remainingAfterWithdrawal.toFixed(2)",
      "formatLocalCurrency(remainingAfterWithdrawal)",
      2
    ],
    [
      "`${receiptQuote} ${(usd * receiptRate).toFixed(2)}`",
      "formatLocalCurrency(usd * receiptRate, receiptQuote)",
      1
    ]
  ],
  "app/(app)/dashboard/page.tsx": [
    [
      "available.toFixed(2)",
      "formatLocalCurrency(available)",
      1
    ],
    [
      "pending.toFixed(2)",
      "formatLocalCurrency(pending)",
      1
    ],
    [
      "tx.amountUSD.toFixed(2)",
      "formatLocalCurrency(tx.amountUSD)",
      1
    ]
  ]
};
const BEFORE_AMOUNT_SHA256: Record<string, string> = {
  "lib/utils/money.ts": "4e8b5facdb53cb181daf3a6d9d886b2ef5fdb462d819d7772f388794edc436f7",
  "lib/state/last-visit.ts": "bd69972757312288a5b6cdc91043713aa544fb207880973d6913d016d29e6fe9",
  "lib/state/simulation-display-currency.ts": "11f5e8da325a2bd94f5922d68ec532b7e538c3d5cbed8c00f0a9b361a05a93d0",
  "app/(app)/deposit/page.tsx": "5ef2ffc71d0b97de531972b0641cae304e37c86f2450c205bcad0e9f3c0aa14c",
  "app/(app)/withdraw/page.tsx": "78f973bdb609fad1ac9b56f303e32d52eff1137d1123558f32088780d94b10d5",
  "app/(app)/dashboard/page.tsx": "d17265d76fb92c07b9467f57fd5d30646737157ab35acf80fc50206563e7da59"
};

export function amountSourceBefore(path: string, value: string, referenceRateReversed = false): string {
  value = reverseReferenceRateAmountRuntime(path, value);
  if (path === 'app/(app)/dashboard/page.tsx' && !referenceRateReversed) {
    value = reverseReferenceRateRuntime(path, reversePurposeReadRuntime(path, value));
    referenceRateReversed = true;
  }
  value = journeyPreRuntime(path, value, referenceRateReversed);
  for (const [before, after, count] of [...(AMOUNT_EDITS[path] ?? [])].reverse()) {
    if (value.split(after).length - 1 !== count) throw new Error(`JOURNEY-REVIEW-001 exact amount source mismatch: ${path}`);
    value = value.split(after).join(before);
  }
  return value;
}

export function assertAmountSourceReversal(paths: readonly string[]): void {
  for (const path of paths) {
    const current = readFileSync(resolve(__dirname, '..', path), 'utf8');
    const before = amountSourceBefore(path, current);
    if (createHash('sha256').update(before).digest('hex') !== BEFORE_AMOUNT_SHA256[path]) throw new Error(`JOURNEY-REVIEW-001 non-amount source drift: ${path}`);
    let rejected = false;
    try { amountSourceBefore(path, before); } catch { rejected = true; }
    if (!rejected) throw new Error(`JOURNEY-REVIEW-001 source reversal escaped: ${path}`);
  }
}
