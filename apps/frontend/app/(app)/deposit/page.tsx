'use client';

import finish from '../product-finish.module.css';
import { ReceiptCard, formatRecordedTime } from '../ReceiptCard';
import { ActionDock } from '../ActionDock';
import { clearSimulationReceipt, isDocumentReload, readSimulationReceipt, rememberSimulationReceipt, type SimulationReceipt } from '../simulation-receipt';

import Link from 'next/link';
import { Suspense, useState, useEffect, useRef, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { postDeposit } from '../../../lib/deposits/client';
import { scheduleSyntheticDeposit } from '../../../lib/deposits/synthetic-deposit-lifecycle';
import { LOCAL_STUB_DEPOSIT_FAILURE_REVIEW_HINTS } from '../../../lib/deposits/local-stub-deposit-review-hints';
import { isLocalDevSimulationSeamEnabled } from '../../../lib/dev/local-simulation-guard';
import { useBalance } from '../../../lib/hooks/useBalance';
import { useLedgerStore } from '../../../lib/state/ledger';
import { formatLocalCurrency } from '../../../lib/utils/money';
import { getEnvironmentMode } from '../../../lib/env/mode';
import { useLatestFx } from '../../../lib/hooks/useLatestFx';
import { resolveMarket, resolveLocalCurrencyCode } from '../../../config/market';
import { useSimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';
import { useReferenceRate } from '../../../lib/live-rate/useReferenceRate';
import { FRESH_MS, provenanceOf, type RateProvenance } from '../../../lib/live-rate/reference-rate';
import { depositRateAsOf, depositUsdReason, rateValueText } from '../../../lib/copy/reference-rate-copy';
import { LiveRateRow } from '../dashboard/LiveRateRow';
import { RateProviderLink } from '../dashboard/RateAttribution';
import { EmptyState, ErrorState } from '@hedgr/ui';
import { FxRateBlock, MarketDataContinuityPanel, TxReviewSimulatorBanner } from '../../../components';
import { CONVERSION_PREVIEW_UNAVAILABLE_PLACEHOLDER } from '../../../lib/fx/market-data-continuity-copy';
import {
  resolveTxReviewSimulatorFlags,
  isTxReviewSeamActive,
} from '../../../lib/tx';
import {
  CLASS_A_VAL_002_JOURNEY_PARAM,
  CLASS_A_VAL_002_JOURNEY_VALUE,
  getSyntheticJourneyHref,
  isSyntheticJourneyPrimaryCondition,
  isSyntheticJourneyLinkContext,
  isSyntheticJourneyUnavailableDataScenario,
} from '../../../lib/state/synthetic-journey';

interface PaymentMethod {
  id: string;
  name: string;
  available: boolean;
}

const STUB_CONFIRM_DELAY_MS = Number(process.env.NEXT_PUBLIC_MOMO_CONFIRM_DELAY_MS ?? '1500');

function DepositPageContent() {
  const searchParams = useSearchParams();
  const search = useMemo(() => {
    const s = searchParams?.toString() ?? '';
    return s ? `?${s}` : undefined;
  }, [searchParams]);

  const txReviewFlags = useMemo(() => resolveTxReviewSimulatorFlags(search), [search]);
  const reviewSeamActive = isTxReviewSeamActive(txReviewFlags);
  const syntheticJourneyLinkContext = isSyntheticJourneyLinkContext(search);
  const syntheticJourneyActive =
    isSyntheticJourneyPrimaryCondition(search) &&
    searchParams?.get(CLASS_A_VAL_002_JOURNEY_PARAM) ===
      CLASS_A_VAL_002_JOURNEY_VALUE;
  const unavailableDataScenario = isSyntheticJourneyUnavailableDataScenario(search);
  const simulatedEnvironment = getEnvironmentMode() !== 'live';
  const productSimulationActive = syntheticJourneyActive || simulatedEnvironment;

  const { refresh, total } = useBalance();
  const appendTx = useLedgerStore((s) => s.append);
  const confirmTx = useLedgerStore((s) => s.confirm);

  const market = resolveMarket();
  const marketQuote = resolveLocalCurrencyCode(market);
  const displayCurrency = useSimulationDisplayCurrency(syntheticJourneyActive);
  const { rate: referenceRate, currentResponse } = useReferenceRate('deposit', syntheticJourneyActive);
  const rateLoading = referenceRate.mode === 'unavailable' && referenceRate.reason === 'loading';
  const usdEntry = syntheticJourneyActive && !rateLoading && !currentResponse;
  const quote = syntheticJourneyActive ? (usdEntry ? 'USD' : displayCurrency) : marketQuote;
  const formProvenance = provenanceOf(referenceRate, displayCurrency);
  // Keep the existing provider pair independent of the simulation preference.
  const fx = useLatestFx(`USD${marketQuote}`);
  const backendRate = fx.status === 'success' && fx.data ? fx.data.rate : null;
  const rate = syntheticJourneyActive
    ? currentResponse?.rates[displayCurrency] ?? null
    : unavailableDataScenario
      ? null
      : backendRate;

  const [amountLocalStr, setAmountLocalStr] = useState<string>('100');
  const loadedQuote = useRef<string | null>(null);
  useEffect(() => {
    if (!syntheticJourneyActive || rateLoading) return;
    if (loadedQuote.current !== null && loadedQuote.current !== quote) setAmountLocalStr('');
    loadedQuote.current = quote;
  }, [quote, rateLoading, syntheticJourneyActive]);
  const [capturedRate, setCapturedRate] = useState<RateProvenance | null>(null);
  const [txnRef, setTxnRef] = useState<string | null>(null);
  const receiptSource = useLedgerStore(s => txnRef ? s.getByTxnRef(txnRef) : undefined);
  const [usdToCredit, setUsdToCredit] = useState(0);
  const [balanceBefore, setBalanceBefore] = useState<number | null>(null);
  const [recordedAt, setRecordedAt] = useState<number | null>(null);
  const transactions = useLedgerStore(s => s.transactions);
  const [restoredReceipt, setRestoredReceipt] = useState<SimulationReceipt | null>(null);
  const restoreChecked = useRef(false);
  const acknowledged = useRef(false);
  const markerRecorded = useRef<string | null>(null);
  useEffect(() => {
    if (restoreChecked.current || !productSimulationActive || unavailableDataScenario) return;
    restoreChecked.current = true;
    const marker = readSimulationReceipt('deposit', transactions ?? []);
    if (!marker || !isDocumentReload(marker.view.recordedAt)) return;
    setRestoredReceipt(marker);
    setTxnRef(marker.txnRef);
    setRecordedAt(marker.view.recordedAt);
    setAmountLocalStr(marker.view.amountInput);
    setUsdToCredit(transactions.find(tx => tx.txn_ref === marker.txnRef)!.amount_usd);
    setBalanceBefore(marker.view.balanceBefore);
    setStatus('PENDING');
  }, [productSimulationActive, unavailableDataScenario, transactions]);
  const receiptQuote = restoredReceipt?.view.quote ?? quote;
  const receiptProvenance = restoredReceipt ? restoredReceipt.view.provenance : capturedRate;

  const [requestStatus, setStatus] = useState<'IDLE' | 'PENDING' | 'CONFIRMED' | 'FAILED'>('IDLE');
  const simulatedTxStatus = useLedgerStore((s) =>
    txnRef ? s.getByTxnRef(txnRef)?.status : undefined,
  );
  const status = productSimulationActive && requestStatus === 'PENDING'
    ? simulatedTxStatus === 'settled'
      ? 'CONFIRMED'
      : simulatedTxStatus === 'failed' ? 'FAILED' : requestStatus
    : requestStatus;

  useEffect(() => {
    if (!restoredReceipt || (receiptSource && receiptSource.status !== 'failed')) return;
    clearSimulationReceipt(restoredReceipt.txnRef);
    setRestoredReceipt(null);
    setTxnRef(null);
    setBalanceBefore(null);
    setStatus(receiptSource?.status === 'failed' ? 'FAILED' : 'IDLE');
  }, [restoredReceipt, receiptSource]);

  useEffect(() => {
    if (!productSimulationActive || restoredReceipt || acknowledged.current || !txnRef) return;
    const tx = transactions?.find(tx => tx.txn_ref === txnRef);
    if (tx?.status === 'failed') { clearSimulationReceipt(tx.txn_ref); return; }
    if (!tx || markerRecorded.current === txnRef) return;
    markerRecorded.current = txnRef;
    rememberSimulationReceipt(tx, {
      recordedAt: recordedAt ?? tx.created_at,
      balanceBefore: balanceBefore,
      amountInput: amountLocalStr,
      quote: syntheticJourneyActive ? capturedRate?.code ?? 'USD' : quote,
      rate: syntheticJourneyActive ? capturedRate?.rate ?? null : rate,
      ...(capturedRate ? { provenance: capturedRate } : {}),
    });
  }, [productSimulationActive, restoredReceipt, txnRef, transactions, recordedAt, balanceBefore, amountLocalStr, quote, rate, syntheticJourneyActive, capturedRate]);

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [methodsLoading, setMethodsLoading] = useState(true);
  const [methodsError, setMethodsError] = useState<string | null>(null);

  const parsedAmountLocal = amountLocalStr === '' ? null : Number(amountLocalStr);
  const amountLocalNum =
    parsedAmountLocal !== null && Number.isFinite(parsedAmountLocal)
      ? parsedAmountLocal
      : null;
  const hasPositiveAmount = amountLocalNum !== null && amountLocalNum > 0;
  const usdPreview =
    hasPositiveAmount && (rate !== null || usdEntry) ? +(amountLocalNum / (rate ?? 1)).toFixed(2) : null;
  const roundsToZero = productSimulationActive && usdPreview === 0;
  const amountIsInvalid = (amountLocalStr !== '' && !hasPositiveAmount) || roundsToZero;

  const stubConfirmTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const canConfirmWithoutRate = txReviewFlags.bypassFxForConfirm;
  const rateAllowsConfirm = syntheticJourneyActive
    ? !rateLoading && (usdEntry || rate !== null)
    : rate !== null || canConfirmWithoutRate;

  useEffect(() => {
    const fetchPaymentMethods = async () => {
      setMethodsLoading(true);
      setMethodsError(null);
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        setPaymentMethods([
          { id: 'momo', name: 'Mobile Money (MTN/Airtel)', available: true },
        ]);
      } catch {
        setMethodsError('Unable to load payment methods');
      } finally {
        setMethodsLoading(false);
      }
    };
    fetchPaymentMethods();
  }, []);

  useEffect(() => {
    if (productSimulationActive || !txnRef || status !== 'PENDING') return;
    stubConfirmTimerRef.current = setTimeout(() => {
      confirmTx(txnRef);
      refresh();
      setStatus('CONFIRMED');
    }, STUB_CONFIRM_DELAY_MS);
    return () => {
      if (stubConfirmTimerRef.current) clearTimeout(stubConfirmTimerRef.current);
    };
  }, [productSimulationActive, txnRef, status, confirmTx, refresh]);

  const confirm = async () => {
    if (amountLocalNum === null || amountLocalNum <= 0) return;
    if (roundsToZero) return;
    if (!rateAllowsConfirm) return;

    if (syntheticJourneyActive && loadedQuote.current !== quote) return;
    const confirmedAt = Date.now();
    if (currentResponse && confirmedAt - Date.parse(currentResponse.asOf) >= FRESH_MS) return;
    const captured = currentResponse && formProvenance?.mode === 'live' ? formProvenance : null;
    setCapturedRate(captured);
    const usdForStub = usdPreview ?? 0;
    acknowledged.current = false;
    setStatus('PENDING');
    setUsdToCredit(usdForStub);
    setBalanceBefore(typeof total === 'number' && Number.isFinite(total) ? total : null);

    const txn_ref = crypto.randomUUID();
    if (!syntheticJourneyActive && !simulatedEnvironment) {
      try {
        await postDeposit({ txn_ref, amount_zmw: amountLocalNum });
      } catch {
        setStatus('FAILED');
        return;
      }
    }

    const now = syntheticJourneyActive ? confirmedAt : Date.now();
    setRecordedAt(now);
    // When rate is missing, zeros are technical simulation placeholders only (MC-S2-021);
    // UI must keep conversion preview unavailable — not economic truth.
    const amountUsdLedger = usdForStub;
    // The legacy ledger field is explicitly ZMW. Normalize the confirmed USD
    // reference rather than persisting a selected-currency input under that name.
    const fxRateLedger = syntheticJourneyActive
      ? currentResponse?.rates.ZMW ?? 0
      : rate !== null ? rate : 0;
    const amountZmwLedger = syntheticJourneyActive
      ? +(amountUsdLedger * fxRateLedger).toFixed(2)
      : amountLocalNum;
    appendTx({
      txn_ref,
      type: 'deposit',
      status: 'pending',
      amount_zmw: amountZmwLedger,
      amount_usd: amountUsdLedger,
      source_local_amount: amountLocalNum,
      source_local_currency: quote,
      fx_rate: fxRateLedger,
      created_at: now,
      updated_at: now,
    });

    if (productSimulationActive) {
      scheduleSyntheticDeposit(txn_ref, STUB_CONFIRM_DELAY_MS);
    }

    setTxnRef(txn_ref);
  };

  const retryLoadMethods = () => {
    setMethodsLoading(true);
    setMethodsError(null);
    setTimeout(() => {
      setPaymentMethods([
        { id: 'momo', name: 'Mobile Money (MTN/Airtel)', available: true },
      ]);
      setMethodsLoading(false);
    }, 300);
  };

  const availableMethods = paymentMethods.filter((m) => m.available);
  const isConfirmDisabled =
    status === 'PENDING' ||
    !hasPositiveAmount ||
    roundsToZero ||
    !rateAllowsConfirm;

  const acknowledgeReceipt: React.MouseEventHandler<HTMLElement> = event => {
    if (event.target instanceof Element && event.target.closest('[data-simulation-receipt] a[href]:not([target="_blank"])')) {
      acknowledged.current = true;
      clearSimulationReceipt(txnRef ?? undefined);
    }
  };
  const confirmationReceipt = (
        <div data-simulation-receipt className="space-y-4" data-testid="deposit-confirmation-region">
          <ReceiptCard
            headline={`You added $${formatLocalCurrency(usdToCredit)} to your simulated balance`}
            headlineTestId="deposit-confirmed"
            time={formatRecordedTime(recordedAt ?? Date.now())}
            rows={[
              ...(amountLocalNum !== null ? [{ label: 'Amount', value: receiptSource?.source_local_amount !== undefined && receiptSource.source_local_currency ? formatLocalCurrency(receiptSource.source_local_amount, receiptSource.source_local_currency) : formatLocalCurrency(amountLocalNum, receiptQuote) }] : []),
              { label: 'Shown as', value: `+$${formatLocalCurrency(usdToCredit)}` },
              ...(syntheticJourneyActive && receiptProvenance ? [{
                label: 'Daily rate',
                value: <>{rateValueText(receiptProvenance)}<br />{depositRateAsOf(receiptProvenance.asOf)}<br /><RateProviderLink /></>,
              }] : []),
              ...(balanceBefore !== null ? [{ label: 'Balance now ', value: <b>${formatLocalCurrency(balanceBefore + usdToCredit)}</b> }] : []),
              { label: 'Real money moved', value: 'None' },
            ]}
          />
          <ActionDock
            title="Try a simulated withdrawal"
            why="See what changes, and what stays, when money comes out."
            primary={{ label: 'Continue to simulated withdrawal', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/withdraw') : '/withdraw' }}
            secondary={{ label: 'Back to your position', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/dashboard') : '/dashboard' }}
          />
        </div>
  );
  if (restoredReceipt && status !== 'FAILED') {
    return <main className={`mx-auto max-w-xl p-6 ${finish.choice}`} onClickCapture={acknowledgeReceipt}>
      {status === 'CONFIRMED' ? confirmationReceipt : <button type="button" disabled className={`w-full ${finish.confirm}`}>Processing…</button>}
    </main>;
  }

  if (methodsError) {
    return (
      <main className={`mx-auto max-w-xl p-6 ${finish.choice}`}>
        <h1 className="text-2xl font-semibold">Deposit</h1>
        <ErrorState
          title="Unable to load payment methods"
          description="We couldn't fetch the available deposit methods. Please try again."
          primaryAction={{ label: 'Retry', onClick: retryLoadMethods }}
          secondaryAction={{ label: 'Go to Dashboard', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/dashboard') : '/dashboard' }}
          data-testid="deposit-methods-error"
        />
      </main>
    );
  }

  if (methodsLoading) {
    return (
      <main className={`mx-auto max-w-xl p-6 ${finish.choice}`} aria-busy="true">
        <h1 className="text-2xl font-semibold">Deposit</h1>
        <div className={finish.loading} aria-hidden="true">
          <span style={{ height: '6rem' }} />
          <span style={{ height: '3.5rem' }} />
          <span style={{ height: '3rem' }} />
        </div>
      </main>
    );
  }

  if (availableMethods.length === 0) {
    return (
      <main className={`mx-auto max-w-xl p-6 ${finish.choice}`}>
        <h1 className="text-2xl font-semibold">Deposit</h1>
        <EmptyState
          title="No deposit methods available"
          description="There are currently no payment methods available for deposits. Please check back later or contact support."
          icon={
            <svg
              className="h-12 w-12 text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
              />
            </svg>
          }
          secondaryAction={{ label: 'Go to Dashboard', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/dashboard') : '/dashboard' }}
          data-testid="deposit-no-methods"
        />
      </main>
    );
  }

  return (
    <main className={`mx-auto max-w-xl p-6 ${finish.choice}`} onClickCapture={acknowledgeReceipt}>
      <h1 className="text-2xl font-semibold">Deposit</h1>
      {reviewSeamActive ? (
        <TxReviewSimulatorBanner data-testid="deposit-tx-review-simulator-banner" />
      ) : null}

      {syntheticJourneyActive ? (
        <section
          className={`text-hedgr-800 ${finish.condition}`}
          data-testid="deposit-synthetic-condition"
          aria-label="Simulated deposit condition"
        >
          <p className="text-sm font-semibold">
            Step 2 · see how the simulated position changes
          </p>
          <p className="mt-1 text-sm leading-relaxed text-hedgr-dark">
            Enter an amount to see the change in context. Confirming records only
            a simulated deposit. No account is charged and no real money moves.
          </p>
        </section>
      ) : null}

      {syntheticJourneyActive ? (
        <div
          className={`text-sm text-hedgr-dark ${finish.rate}`}
          data-testid="deposit-fx-block"
        >
          {formProvenance ? <LiveRateRow rate={formProvenance} /> : null}
          {usdEntry ? <p>{depositUsdReason(referenceRate.mode === 'stale' ? referenceRate.asOf : undefined)}</p> : null}
        </div>
      ) : unavailableDataScenario || fx.status === 'error' ? (
        <MarketDataContinuityPanel
          route="deposit"
          onRetryFx={fx.retry}
          labelled={productSimulationActive}
          data-testid="deposit-market-data-continuity"
        />
      ) : (
        <FxRateBlock fx={fx} quoteLabel={quote} data-testid="deposit-fx-block" />
      )}

      {!syntheticJourneyActive && simulatedEnvironment ? (
        <section
          className={`text-hedgr-800 ${finish.condition}`}
          data-testid="deposit-simulation-context"
          aria-label="Simulated deposit"
        >
          <p className="text-sm font-semibold">Add to the simulated position</p>
          <p className="mt-1 text-sm leading-relaxed text-hedgr-dark">
            Enter an amount to preview the change. Confirming records a local
            simulated deposit only; no account is charged and no real money moves.
          </p>
        </section>
      ) : null}

      <div className="block space-y-2">
        <label htmlFor="deposit-amount">
          {productSimulationActive ? 'Amount to simulate' : 'Amount'} ({quote})
        </label>
        <input
          id="deposit-amount"
          type="text"
          inputMode={syntheticJourneyActive ? "decimal" : "numeric"}
          disabled={syntheticJourneyActive && rateLoading}
          value={amountLocalStr}
          onChange={(e) => {
            const next = e.target.value;
            if ((syntheticJourneyActive ? /^-?\d*(?:\.\d{0,2})?$/ : /^-?\d*$/).test(next)) setAmountLocalStr(next);
          }}
          onBlur={() => {
            if (syntheticJourneyActive || !hasPositiveAmount || amountLocalNum === null) return;
            const parsed = Math.trunc(amountLocalNum);
            setAmountLocalStr(String(parsed));
          }}
          data-testid="deposit-amount"
          aria-label={productSimulationActive ? 'Simulated deposit amount' : 'Deposit amount'}
          aria-invalid={amountIsInvalid}
          aria-describedby={amountIsInvalid ? 'deposit-amount-error' : undefined}
          className={`w-full ${finish.amountInput}`}
        />
        {amountIsInvalid ? (
          <p id="deposit-amount-error" className="text-sm text-hedgr-800" role="alert">
            {roundsToZero
              ? 'Enter an amount that rounds to at least $0.01 in this simulation.'
              : `Enter a deposit amount greater than 0 ${quote}.`}
          </p>
        ) : null}
      </div>
      <div
        className={`text-sm text-hedgr-dark ${finish.preview}`}
        data-testid="deposit-conversion-preview"
      >
        {usdPreview !== null && amountLocalNum !== null ? (
          productSimulationActive ? (
            <div className="space-y-1" data-testid="deposit-balance-change">
              <p className="text-xs font-semibold uppercase tracking-wide text-hedgr-500">
                Simulated balance change
              </p>
              <p>
                The simulation shows {formatLocalCurrency(amountLocalNum, quote)} as{' '}
                <strong className="tabular-nums text-hedgr-800">
                  +${formatLocalCurrency(usdPreview)}
                </strong>
                .
              </p>
              {!roundsToZero ? (
                <p className="text-hedgr-500">
                  Confirming adds this amount to the simulated balance.
                </p>
              ) : null}
            </div>
          ) : (
            <>
              FX Preview: <strong>${formatLocalCurrency(usdPreview)}</strong>
            </>
          )
        ) : (
          <span className="text-gray-600">{rate === null ? CONVERSION_PREVIEW_UNAVAILABLE_PLACEHOLDER : 'Enter an amount to see it at the example rate.'}</span>
        )}
      </div>
      <button
        onClick={confirm}
        disabled={isConfirmDisabled}
        className={`w-full bg-hedgr-primary p-3 text-white motion-safe:transition-colors hover:bg-hedgr-600 focus:outline-none focus:ring-2 focus:ring-hedgr-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:border disabled:border-hedgr-200 disabled:bg-hedgr-100 disabled:text-hedgr-primary ${finish.confirm}`}
      >
        {status === 'PENDING' ? 'Processing…' : 'Confirm'}
      </button>
      {productSimulationActive && !rateAllowsConfirm ? (
        <p className={finish.reason} data-testid="deposit-confirm-reason">Confirm turns on once the example rate loads.</p>
      ) : null}
      {status === 'CONFIRMED' && productSimulationActive ? (
        confirmationReceipt
      ) : status === 'CONFIRMED' ? (
        <section
          className="rounded-xl border border-hedgr-200 bg-white p-4 text-hedgr-800"
          data-testid="deposit-confirmation-region"
        >
          <p className="font-semibold" data-testid="deposit-confirmed">
            Deposit confirmed
          </p>
        </section>
      ) : null}
      {status === 'FAILED' && productSimulationActive ? (
        <section className={finish.simFailure} role="alert" data-testid="deposit-failed-state">
          <div>
            <h2>We couldn’t record this simulated deposit</h2>
            <p>Nothing was added to your simulated balance. Your amount is still here, so you can try again.</p>
          </div>
          <button type="button" className={`${finish.pill} bg-hedgr-dark`} onClick={() => setStatus('IDLE')}>
            Try again
          </button>
        </section>
      ) : null}
      {status === 'FAILED' && !productSimulationActive && (
        <div className="space-y-3">
          <ErrorState
            title="Deposit failed"
            description="Your deposit could not be processed. Please try again."
            primaryAction={{ label: 'Try again', onClick: () => setStatus('IDLE') }}
            className="py-6"
            data-testid="deposit-failed-state"
          />
          {isLocalDevSimulationSeamEnabled() ? (
            <aside
              className="rounded-lg border border-amber-200/90 bg-amber-50/90 p-3 text-xs text-gray-800"
              data-testid="deposit-local-stub-failure-hints"
              aria-label="Local review troubleshooting hints"
            >
              <p className="mb-2 font-medium text-gray-700">Local review only</p>
              <ul className="list-disc space-y-1 pl-4">
                {LOCAL_STUB_DEPOSIT_FAILURE_REVIEW_HINTS.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      )}
      {syntheticJourneyActive ? (
        <p className="text-sm text-hedgr-dark">
          Optional trust check:{' '}
          <Link
            href={getSyntheticJourneyHref('/deposit', { unavailableData: true })}
            className="font-medium text-hedgr-primary underline underline-offset-2 hover:text-hedgr-600"
          >
            View unavailable-rate example
          </Link>
          .
        </p>
      ) : unavailableDataScenario ? (
        <Link
          href={getSyntheticJourneyHref('/deposit')}
          className="inline-flex text-sm font-medium text-[#1F2747] underline underline-offset-2 hover:text-[#36447C]"
        >
          Return to the simulated deposit
        </Link>
      ) : null}
    </main>
  );
}

function DepositPageFallback() {
  return (
    <main className={`mx-auto max-w-xl p-6 ${finish.choice}`} aria-busy="true">
      <h1 className="text-2xl font-semibold">Deposit</h1>
      <div className={finish.loading} aria-hidden="true">
        <span style={{ height: '6rem' }} />
        <span style={{ height: '3.5rem' }} />
        <span style={{ height: '3rem' }} />
      </div>
    </main>
  );
}

export default function DepositPage() {
  return (
    <Suspense fallback={<DepositPageFallback />}>
      <DepositPageContent />
    </Suspense>
  );
}
