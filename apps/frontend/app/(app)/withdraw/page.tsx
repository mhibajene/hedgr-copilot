'use client';

import finish from '../product-finish.module.css';
import { ReceiptCard, formatRecordedTime } from '../ReceiptCard';
import { ActionDock } from '../ActionDock';
import { clearSimulationReceipt, isDocumentReload, readSimulationReceipt, rememberSimulationReceipt, type SimulationReceipt } from '../simulation-receipt';

import { Suspense, useState, useEffect, useMemo, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { withdrawMock } from '../../../lib/payments/withdraw.mock';
import { useBalance } from '../../../lib/hooks/useBalance';
import { useLedgerStore } from '../../../lib/state/ledger';
import { getEnvironmentMode } from '../../../lib/env/mode';
import { EmptyState, ErrorState } from '@hedgr/ui';
import {
  BalanceWithLocalEstimate,
  FxRateBlock,
  MarketDataContinuityPanel,
  TxReviewSimulatorBanner,
} from '../../../components';
import { useReferenceRate } from '../../../lib/live-rate/useReferenceRate';
import { computeOwnFigure, provenanceOf, type RateProvenance } from '../../../lib/live-rate/reference-rate';
import { RATE_UNAVAILABLE, rateValueText, withdrawalRateAsOf } from '../../../lib/copy/reference-rate-copy';
import { LiveRateRow } from '../dashboard/LiveRateRow';
import { RateProviderLink } from '../dashboard/RateAttribution';
import { useLatestFx } from '../../../lib/hooks/useLatestFx';
import { formatLocalCurrency } from '../../../lib/utils/money';
import { resolveMarket, resolveLocalCurrencyCode } from '../../../config/market';
import { useSimulationDisplayCurrency } from '../../../lib/state/simulation-display-currency';
import {
  PublicTxStatus,
  getExceptionPathClarificationLines,
  getFallbackPathClarificationLines,
  getNextStepGuidanceLines,
  getPresentationForPublicStatus,
  getReconciliationClarificationLines,
  getUnresolvedPathClarificationLines,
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

interface WithdrawMethod {
  id: string;
  name: string;
  available: boolean;
}

type WithdrawPageStatus = 'IDLE' | 'PENDING' | 'CONFIRMED' | 'FAILED';

const WITHDRAW_STATUS_CONTENT: Record<
  Exclude<WithdrawPageStatus, 'IDLE' | 'FAILED'>,
  {
    publicStatus: PublicTxStatus;
    title: string;
    description: string;
    disclosure?: string;
  }
> = {
  PENDING: {
    publicStatus: PublicTxStatus.IN_PROGRESS,
    title: 'Withdrawal request submitted',
    description: 'Your withdrawal is processing. Timing can vary during normal processing.',
    disclosure: 'A protective posture does not by itself stop a withdrawal from processing.',
  },
  CONFIRMED: {
    publicStatus: PublicTxStatus.SUCCESS,
    title: 'Withdrawal completed',
    description: 'Your withdrawal has completed and your available balance has been updated.',
  },
};

const SYNTHETIC_WITHDRAW_STATUS_CONTENT: typeof WITHDRAW_STATUS_CONTENT = {
  PENDING: {
    publicStatus: PublicTxStatus.IN_PROGRESS,
    title: 'Simulated withdrawal in progress',
    description: 'The simulation is updating the balance. No bank transfer or real payout is in progress.',
    disclosure: 'No real money can move in this step.',
  },
  CONFIRMED: {
    publicStatus: PublicTxStatus.SUCCESS,
    title: 'Simulated withdrawal recorded',
    description: 'The simulated balance is updated. No bank transfer or real payout occurred.',
  },
};

function WithdrawPageContent() {
  const searchParams = useSearchParams();
  const search = useMemo(() => {
    const s = searchParams?.toString() ?? '';
    return s ? `?${s}` : undefined;
  }, [searchParams]);

  const txReviewFlags = useMemo(() => resolveTxReviewSimulatorFlags(search), [search]);
  const reviewSeamActive = isTxReviewSeamActive(txReviewFlags);
  const syntheticJourneyLinkContext = isSyntheticJourneyLinkContext(search);
  const unavailableDataScenario = isSyntheticJourneyUnavailableDataScenario(search);
  const syntheticJourneyActive =
    isSyntheticJourneyPrimaryCondition(search) &&
    searchParams?.get(CLASS_A_VAL_002_JOURNEY_PARAM) ===
      CLASS_A_VAL_002_JOURNEY_VALUE;
  const simulatedEnvironment = getEnvironmentMode() !== 'live';
  const productSimulationActive = syntheticJourneyActive || simulatedEnvironment;

  const { available, refresh, isLoading: balanceLoading, error: balanceError } = useBalance();
  const marketQuote = resolveLocalCurrencyCode(resolveMarket());
  const displayCurrency = useSimulationDisplayCurrency(syntheticJourneyActive);
  const quote = syntheticJourneyActive ? displayCurrency : marketQuote;
  const fx = useLatestFx(`USD${marketQuote}`);
  const backendRate = fx.status === 'success' && fx.data ? fx.data.rate : null;
  const { rate: referenceRate } = useReferenceRate('withdraw', syntheticJourneyActive);
  const formProvenance = provenanceOf(referenceRate, displayCurrency);
  const rate = unavailableDataScenario ? null : syntheticJourneyActive ? formProvenance?.rate ?? null : backendRate;
  const [capturedRate, setCapturedRate] = useState<RateProvenance | null>(null);
  const confirmTx = useLedgerStore((s) => s.confirm);
  const failTx = useLedgerStore((s) => s.fail);

  const [usdInput, setUsdInput] = useState('');
  const [txnRef, setTxnRef] = useState<string | null>(null);
  const [requestStatus, setStatus] = useState<WithdrawPageStatus>('IDLE');
  const [balanceBeforeWithdrawal, setBalanceBeforeWithdrawal] = useState<number | null>(null);
  const [recordedAt, setRecordedAt] = useState<number | null>(null);
  const transactions = useLedgerStore(s => s.transactions);
  const [restoredReceipt, setRestoredReceipt] = useState<SimulationReceipt | null>(null);
  const restoreChecked = useRef(false);
  const acknowledged = useRef(false);
  const markerRecorded = useRef<string | null>(null);
  useEffect(() => {
    if (restoreChecked.current || !productSimulationActive || unavailableDataScenario) return;
    restoreChecked.current = true;
    const marker = readSimulationReceipt('withdrawal', transactions ?? []);
    if (!marker || !isDocumentReload(marker.view.recordedAt)) return;
    setRestoredReceipt(marker);
    setTxnRef(marker.txnRef);
    setRecordedAt(marker.view.recordedAt);
    setUsdInput(String(transactions.find(tx => tx.txn_ref === marker.txnRef)!.amount_usd));
    setBalanceBeforeWithdrawal(marker.view.balanceBefore);
    setStatus('PENDING');
  }, [productSimulationActive, unavailableDataScenario, transactions]);
  const receiptProvenance = restoredReceipt ? restoredReceipt.view.provenance : capturedRate;
  const receiptQuote = syntheticJourneyActive ? receiptProvenance?.code ?? 'USD' : restoredReceipt?.view.quote ?? quote;
  const receiptRate = syntheticJourneyActive ? receiptProvenance?.rate ?? null : restoredReceipt ? restoredReceipt.view.rate : rate;


  const restoredTx = restoredReceipt ? transactions?.find(tx => tx.txn_ref === restoredReceipt.txnRef) : undefined;
  const status: WithdrawPageStatus = restoredReceipt
    ? restoredTx?.status === 'settled' ? 'CONFIRMED' : restoredTx?.status === 'pending' ? 'PENDING' : 'FAILED'
    : requestStatus;

  useEffect(() => {
    if (!restoredReceipt || (restoredTx && restoredTx.status !== 'failed')) return;
    clearSimulationReceipt(restoredReceipt.txnRef);
    setRestoredReceipt(null);
    setTxnRef(null);
    setBalanceBeforeWithdrawal(null);
    setStatus(restoredTx?.status === 'failed' ? 'FAILED' : 'IDLE');
  }, [restoredReceipt, restoredTx]);

  useEffect(() => {
    if (!productSimulationActive || restoredReceipt || acknowledged.current || !txnRef) return;
    const tx = transactions?.find(tx => tx.txn_ref === txnRef);
    if (tx?.status === 'failed') { clearSimulationReceipt(tx.txn_ref); return; }
    if (!tx || markerRecorded.current === txnRef) return;
    markerRecorded.current = txnRef;
    rememberSimulationReceipt(tx, {
      recordedAt: recordedAt ?? tx.created_at,
      balanceBefore: balanceBeforeWithdrawal,
      amountInput: usdInput, quote: receiptQuote, rate: receiptRate,
      ...(receiptProvenance ? { provenance: receiptProvenance } : {}),
    });
  }, [productSimulationActive, restoredReceipt, txnRef, transactions, recordedAt, balanceBeforeWithdrawal, usdInput, receiptQuote, receiptRate, receiptProvenance]);

  const [withdrawMethods, setWithdrawMethods] = useState<WithdrawMethod[]>([]);
  const [methodsLoading, setMethodsLoading] = useState(true);
  const [methodsError, setMethodsError] = useState<string | null>(null);

  const canConfirmWithoutRate = txReviewFlags.bypassFxForConfirm;
  const rateAllowsConfirm = syntheticJourneyActive
    ? referenceRate.mode !== 'unavailable' || referenceRate.reason !== 'loading'
    : rate !== null || canConfirmWithoutRate;
  const usd = usdInput === '' ? 0 : Number(usdInput);
  const hasPositiveAmount = Number.isFinite(usd) && usd > 0;
  // Validate decimal input itself: multiplication by 100 can misclassify 0.29.
  const hasCentPrecision = /^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(usdInput);
  const invalidSimulatedPrecision = productSimulationActive && hasPositiveAmount &&
    (usd < 0.01 || !hasCentPrecision);
  const amountIsInvalid = usdInput !== '' && (!hasPositiveAmount || invalidSimulatedPrecision);
  const simulatedResultActive = productSimulationActive && status !== 'IDLE';
  const amountExceedsBalance = !simulatedResultActive && hasPositiveAmount && usd > available;
  const displayedBalanceBefore = balanceBeforeWithdrawal ?? available;
  const localBalanceBefore = syntheticJourneyActive ? computeOwnFigure(displayedBalanceBefore, displayCurrency, referenceRate) : null;
  const remainingAfterWithdrawal =
    hasPositiveAmount && !amountIsInvalid && usd <= displayedBalanceBefore
      ? +(displayedBalanceBefore - usd).toFixed(2)
      : null;

  useEffect(() => {
    const fetchWithdrawMethods = async () => {
      setMethodsLoading(true);
      setMethodsError(null);
      try {
        await new Promise((resolve) => setTimeout(resolve, 300));
        setWithdrawMethods([
          { id: 'bank', name: 'Bank Transfer', available: true },
          { id: 'momo', name: 'Mobile Money', available: true },
        ]);
      } catch {
        setMethodsError('Unable to load withdrawal methods');
      } finally {
        setMethodsLoading(false);
      }
    };
    fetchWithdrawMethods();
  }, []);

  useEffect(() => {
    if (restoredReceipt || !txnRef || status !== 'PENDING') return;

    const h = setInterval(async () => {
      const s = await withdrawMock.status(txnRef);
      if (s === 'CONFIRMED') {
        clearInterval(h);
        confirmTx(txnRef);
        refresh();
        setStatus('CONFIRMED');
      } else if (s === 'FAILED') {
        clearInterval(h);
        failTx(txnRef);
        refresh();
        setStatus('FAILED');
      }
    }, 500);

    return () => clearInterval(h);
  }, [txnRef, status, confirmTx, failTx, refresh, restoredReceipt]);

  const confirm = async () => {
    if (status === 'PENDING' || simulatedResultActive || !hasPositiveAmount ||
        amountIsInvalid || amountExceedsBalance || !rateAllowsConfirm) return;

    setCapturedRate(formProvenance);
    acknowledged.current = false;
    setBalanceBeforeWithdrawal(available);
    setRecordedAt(Date.now());
    setStatus('PENDING');
    const tx = await withdrawMock.createWithdraw(usd, {
      skipAutoConfirm: txReviewFlags.holdWithdrawPending,
    });
    setTxnRef(tx.txn_ref);
  };

  const retryLoadMethods = () => {
    setMethodsLoading(true);
    setMethodsError(null);
    setTimeout(() => {
      setWithdrawMethods([
        { id: 'bank', name: 'Bank Transfer', available: true },
        { id: 'momo', name: 'Mobile Money', available: true },
      ]);
      setMethodsLoading(false);
    }, 300);
  };

  const availableMethods = withdrawMethods.filter((m) => m.available);
  const activeStatus =
    status === 'PENDING' || status === 'CONFIRMED'
      ? productSimulationActive
        ? SYNTHETIC_WITHDRAW_STATUS_CONTENT[status]
        : WITHDRAW_STATUS_CONTENT[status]
      : null;
  const activeStatusPresentation = activeStatus
    ? getPresentationForPublicStatus(activeStatus.publicStatus)
    : null;
  const exceptionClarificationLines = activeStatus
    ? getExceptionPathClarificationLines(activeStatus.publicStatus)
    : null;
  const reconciliationClarificationLines = activeStatus
    ? getReconciliationClarificationLines(activeStatus.publicStatus)
    : null;
  const unresolvedPathClarificationLines = activeStatus
    ? getUnresolvedPathClarificationLines(activeStatus.publicStatus)
    : null;
  const nextStepGuidanceLines = activeStatus
    ? getNextStepGuidanceLines(activeStatus.publicStatus)
    : null;
  const fallbackPathClarificationLines = activeStatus
    ? getFallbackPathClarificationLines(activeStatus.publicStatus)
    : null;

  const acknowledgeReceipt: React.MouseEventHandler<HTMLElement> = event => {
    if (event.target instanceof Element && event.target.closest('[data-simulation-receipt] a[href]:not([target="_blank"])')) {
      acknowledged.current = true;
      clearSimulationReceipt(txnRef ?? undefined);
    }
  };
  const confirmationReceipt = (
        <div data-simulation-receipt className="space-y-4" data-testid="withdraw-status-region" data-status={activeStatus?.publicStatus}>
          <ReceiptCard
            headline={`You took $${formatLocalCurrency(usd)} out of your simulated balance`}
            headlineTestId="withdraw-status-title"
            time={formatRecordedTime(recordedAt ?? Date.now())}
            rows={[
              ...(receiptRate !== null ? [{ label: 'Amount', value: formatLocalCurrency(usd * receiptRate, receiptQuote) }] : []),
              { label: 'Shown as', value: `−$${formatLocalCurrency(usd)}` },
              ...(syntheticJourneyActive && receiptProvenance ? [{
                label: 'Daily rate',
                value: <>{rateValueText(receiptProvenance)}<br />{withdrawalRateAsOf(receiptProvenance)}<br /><RateProviderLink /></>,
              }] : []),
              ...(remainingAfterWithdrawal !== null ? [{ label: 'Balance now ', value: <span data-testid="withdraw-balance-reconciliation"><b>${formatLocalCurrency(remainingAfterWithdrawal)}</b></span> }] : []),
              { label: 'Real money moved', value: 'None' },
            ]}
          />
          <ActionDock
            title="Check the evidence"
            why="Activity lists both entries and the balance after each one."
            primary={{ label: 'Review Activity', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/activity') : '/activity' }}
            secondary={{ label: 'Back to your position', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/dashboard') : '/dashboard' }}
          />
        </div>
  );
  if (unavailableDataScenario) {
    return <main className={`mx-auto max-w-xl p-6 ${finish.choice}`}>
      <h1 className="text-sm font-semibold">Step 3 · check the position after a simulated withdrawal</h1>
      <p className="mt-1 text-sm leading-relaxed text-hedgr-dark">This example has no rate set, so the local amount and Confirm aren't available.</p>
      <a href={getSyntheticJourneyHref('/dashboard')} className="inline-flex min-h-11 items-center font-medium text-hedgr-primary underline underline-offset-2">Back to Home</a>
    </main>;
  }
  if (restoredReceipt && status !== 'FAILED') {
    return <main className={`mx-auto max-w-xl p-6 ${finish.choice}`} onClickCapture={acknowledgeReceipt}>
      {status === 'CONFIRMED' ? confirmationReceipt : <section data-testid="withdraw-status-region" data-status={activeStatus?.publicStatus}>
        <p data-testid="withdraw-status-title">{activeStatus?.title}</p>
        <p data-testid="withdraw-status-description">{activeStatus?.description}</p>
        <p data-testid="withdraw-status-disclosure">{activeStatus?.disclosure}</p>
      </section>}
    </main>;
  }

  if (balanceError) {
    return (
      <main className={`mx-auto max-w-xl p-6 ${finish.choice}`}>
        <h1 className="text-2xl font-semibold">Withdraw</h1>
        <ErrorState
          title="Unable to load your balance"
          description="We couldn't fetch your account balance. Please try again."
          primaryAction={{ label: 'Retry', onClick: refresh }}
          secondaryAction={{ label: 'Go to Dashboard', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/dashboard') : '/dashboard' }}
          data-testid="withdraw-balance-error"
        />
      </main>
    );
  }

  if (methodsError) {
    return (
      <main className={`mx-auto max-w-xl p-6 ${finish.choice}`}>
        <h1 className="text-2xl font-semibold">Withdraw</h1>
        <ErrorState
          title="Unable to load withdrawal methods"
          description="We couldn't fetch the available withdrawal methods. Please try again."
          primaryAction={{ label: 'Retry', onClick: retryLoadMethods }}
          secondaryAction={{ label: 'Go to Dashboard', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/dashboard') : '/dashboard' }}
          data-testid="withdraw-methods-error"
        />
      </main>
    );
  }

  if (methodsLoading || balanceLoading) {
    return (
      <main className={`mx-auto max-w-xl p-6 ${finish.choice}`} aria-busy="true">
        <h1 className="text-2xl font-semibold">Withdraw</h1>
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
        <h1 className="text-2xl font-semibold">Withdraw</h1>
        <EmptyState
          title="No withdrawal methods available"
          description="There are currently no payment methods available for withdrawals. Please check back later or contact support."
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
                d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
              />
            </svg>
          }
          secondaryAction={{ label: 'Go to Dashboard', href: syntheticJourneyLinkContext ? getSyntheticJourneyHref('/dashboard') : '/dashboard' }}
          data-testid="withdraw-no-methods"
        />
      </main>
    );
  }

  if (available === 0 && !simulatedResultActive) {
    return (
      <main className={`mx-auto max-w-xl p-6 ${finish.choice}`}>
        <h1 className="text-2xl font-semibold">Withdraw</h1>
        {unavailableDataScenario ? (
          <MarketDataContinuityPanel
            route="withdraw"
            onRetryFx={fx.retry}
            labelled={productSimulationActive}
            data-testid="withdraw-market-data-continuity"
          />
        ) : null}
        <EmptyState
          title={
            productSimulationActive
              ? 'No simulated funds to withdraw'
              : 'No funds to withdraw'
          }
          description={
            productSimulationActive
              ? 'Add a simulated deposit first. No account is funded and no real money moves.'
              : "You don't have any balance available for withdrawal. Make a deposit first to fund your account."
          }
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
                d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
              />
            </svg>
          }
          primaryAction={{
            label: productSimulationActive
              ? 'Add simulated deposit'
              : 'Make a deposit',
            href: syntheticJourneyLinkContext
              ? getSyntheticJourneyHref('/deposit')
              : '/deposit',
          }}
          data-testid="withdraw-no-funds"
        />
      </main>
    );
  }

  return (
    <main className={`mx-auto max-w-xl p-6 ${finish.choice}`} onClickCapture={acknowledgeReceipt}>
      <h1 className="text-2xl font-semibold">Withdraw</h1>
      {reviewSeamActive ? (
        <TxReviewSimulatorBanner data-testid="withdraw-tx-review-simulator-banner" />
      ) : null}
      {syntheticJourneyActive ? (
        <section
          className={`text-hedgr-800 ${finish.condition}`}
          data-testid="withdraw-synthetic-condition"
          aria-label="Simulated withdrawal condition"
        >
          <p className="text-sm font-semibold">
            Step 3 · check the position after a simulated withdrawal
          </p>
          <p className="mt-1 text-sm leading-relaxed text-hedgr-dark">
            Enter an amount to see what would remain in the simulated balance.
            No bank or payment provider is contacted.
          </p>
        </section>
      ) : null}
      {syntheticJourneyActive ? (
        <div
          className={`text-sm text-hedgr-dark ${finish.rate}`}
          data-testid="withdraw-fx-block"
        >
          {formProvenance ? <LiveRateRow rate={formProvenance} /> : <p>{RATE_UNAVAILABLE}</p>}
        </div>
      ) : unavailableDataScenario || fx.status === 'error' ? (
        <MarketDataContinuityPanel
          route="withdraw"
          onRetryFx={fx.retry}
          labelled={productSimulationActive}
          data-testid="withdraw-market-data-continuity"
        />
      ) : (
        <FxRateBlock fx={fx} quoteLabel={quote} data-testid="withdraw-fx-block" />
      )}
      {!syntheticJourneyActive && simulatedEnvironment ? (
        <section
          className={`text-hedgr-800 ${finish.condition}`}
          data-testid="withdraw-simulation-context"
          aria-label="Simulated withdrawal"
        >
          <p className="text-sm font-semibold">Preview a simulated withdrawal</p>
          <p className="mt-1 text-sm leading-relaxed text-hedgr-dark">
            Enter an amount to see what would remain. Confirming records a local
            simulated change only; no bank transfer or real payout occurs.
          </p>
        </section>
      ) : null}
      <div className={`text-hedgr-dark ${finish.balanceBefore}`}>
        {syntheticJourneyActive
          ? 'Simulated balance before this step: '
          : productSimulationActive
            ? 'Simulated balance: '
            : 'Current balance: '}
        <BalanceWithLocalEstimate
          usdAmount={displayedBalanceBefore}
          displayEstimate={unavailableDataScenario ? '' : syntheticJourneyActive
            ? localBalanceBefore && formProvenance ? `≈ ${localBalanceBefore} ${withdrawalRateAsOf(formProvenance)}` : ''
            : undefined}
          inline
        />
      </div>
      <label htmlFor="amount-usd" className="block space-y-2">
        {productSimulationActive ? 'Amount to simulate' : 'Amount'} (USD)
      </label>
      <input
        id="amount-usd"
        type="number"
        inputMode="decimal"
        min="0.01"
        step="0.01"
        placeholder="0.00"
        value={usdInput}
        onChange={(e) => {
          setUsdInput(e.target.value);
          if (productSimulationActive && (status === 'CONFIRMED' || status === 'FAILED')) {
            setStatus('IDLE');
            setTxnRef(null);
            setBalanceBeforeWithdrawal(null);
          }
        }}
        disabled={status === 'PENDING'}
        aria-invalid={amountIsInvalid || amountExceedsBalance}
        aria-describedby={
          amountIsInvalid || amountExceedsBalance ? 'withdraw-amount-error' : undefined
        }
        data-testid="withdraw-amount"
        className={`w-full ${finish.amountInput}`}
        max={simulatedResultActive ? displayedBalanceBefore : available}
      />
      {amountIsInvalid ? (
        <p id="withdraw-amount-error" className="text-sm text-hedgr-800" role="alert">
          {invalidSimulatedPrecision
            ? 'Enter at least $0.01 using no more than two decimal places.'
            : 'Enter a withdrawal amount greater than $0.'}
        </p>
      ) : amountExceedsBalance ? (
        <p id="withdraw-amount-error" className="text-sm text-hedgr-800" role="alert">
          Amount exceeds available balance.
        </p>
      ) : null}
      {productSimulationActive && remainingAfterWithdrawal !== null ? (
        <section
          className={`text-hedgr-dark ${finish.preview}`}
          data-testid="withdraw-balance-preview"
          aria-label="Simulated balance preview"
        >
          <p className="mt-1 text-lg font-semibold tabular-nums text-hedgr-800">
            What would remain: ${formatLocalCurrency(remainingAfterWithdrawal)}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-hedgr-500">
            This is an example calculation. Confirming records only a simulated
            withdrawal; it does not create a real payout.
          </p>
        </section>
      ) : null}
      <button
        onClick={confirm}
        disabled={
          status === 'PENDING' ||
          simulatedResultActive ||
          !hasPositiveAmount ||
          amountIsInvalid ||
          amountExceedsBalance ||
          !rateAllowsConfirm
        }
        className={`w-full bg-hedgr-primary p-3 text-white motion-safe:transition-colors hover:bg-hedgr-600 focus:outline-none focus:ring-2 focus:ring-hedgr-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:border disabled:border-hedgr-200 disabled:bg-hedgr-100 disabled:text-hedgr-primary ${finish.confirm}`}
      >
        {status === 'PENDING' ? 'Processing…' : 'Confirm'}
      </button>
      {status === 'CONFIRMED' && productSimulationActive ? (
        confirmationReceipt
      ) : activeStatus && activeStatusPresentation && (
        <section
          data-testid="withdraw-status-region"
          data-status={activeStatus.publicStatus}
          className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-sm font-semibold text-gray-900" data-testid="withdraw-status-title">
                {activeStatus.title}
              </p>
              <p className="text-sm text-gray-600" data-testid="withdraw-status-description">
                {activeStatus.description}
              </p>
              {activeStatus.disclosure && (
                <p className="text-sm text-gray-500" data-testid="withdraw-status-disclosure">
                  {activeStatus.disclosure}
                </p>
              )}
            </div>
            <span
              data-testid="withdraw-status-label"
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${activeStatusPresentation.tone}`}
            >
              {activeStatusPresentation.label}
            </span>
          </div>
          {!productSimulationActive &&
            exceptionClarificationLines && exceptionClarificationLines.length > 0 && (
            <div
              className="mt-3 border-t border-gray-100 pt-3 space-y-2"
              data-testid="withdraw-status-exception-clarification"
            >
              {exceptionClarificationLines.map((line, i) => (
                <p key={i} className="text-sm text-gray-600">
                  {line}
                </p>
              ))}
            </div>
          )}
          {!productSimulationActive &&
            reconciliationClarificationLines && reconciliationClarificationLines.length > 0 && (
            <div
              className="mt-3 border-t border-gray-100 pt-3 space-y-2"
              data-testid="withdraw-status-reconciliation-clarification"
            >
              {reconciliationClarificationLines.map((line, i) => (
                <p key={i} className="text-sm text-gray-600">
                  {line}
                </p>
              ))}
            </div>
          )}
          {!productSimulationActive &&
            unresolvedPathClarificationLines && unresolvedPathClarificationLines.length > 0 && (
            <div
              className="mt-3 border-t border-gray-100 pt-2 space-y-1"
              data-testid="withdraw-status-unresolved-path-clarification"
            >
              {unresolvedPathClarificationLines.map((line, i) => (
                <p key={i} className="text-xs text-gray-500 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          )}
          {!productSimulationActive &&
            nextStepGuidanceLines && nextStepGuidanceLines.length > 0 && (
            <div
              className="mt-3 border-t border-gray-100 pt-2 space-y-1"
              data-testid="withdraw-status-next-step-guidance"
            >
              {nextStepGuidanceLines.map((line, i) => (
                <p key={i} className="text-xs text-gray-500 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          )}
          {!productSimulationActive &&
            fallbackPathClarificationLines && fallbackPathClarificationLines.length > 0 && (
            <div
              className="mt-2 border-t border-gray-100/80 pt-1.5 space-y-1"
              data-testid="withdraw-status-fallback-path-clarity"
            >
              {fallbackPathClarificationLines.map((line, i) => (
                <p key={i} className="text-xs text-gray-400 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          )}
        </section>
      )}
      {status === 'FAILED' && (
        <ErrorState
          title="Withdrawal failed"
          description="This withdrawal could not be completed. Please try again."
          primaryAction={{ label: 'Try again', onClick: () => setStatus('IDLE') }}
          className="py-6"
          data-testid="withdraw-failed-state"
        />
      )}
    </main>
  );
}

function WithdrawPageFallback() {
  return (
    <main className={`mx-auto max-w-xl p-6 ${finish.choice}`} aria-busy="true">
      <h1 className="text-2xl font-semibold">Withdraw</h1>
      <div className={finish.loading} aria-hidden="true">
        <span style={{ height: '6rem' }} />
        <span style={{ height: '3.5rem' }} />
        <span style={{ height: '3rem' }} />
      </div>
    </main>
  );
}

export default function WithdrawPage() {
  return (
    <Suspense fallback={<WithdrawPageFallback />}>
      <WithdrawPageContent />
    </Suspense>
  );
}
