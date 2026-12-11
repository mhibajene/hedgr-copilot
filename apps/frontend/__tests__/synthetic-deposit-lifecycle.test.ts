// @vitest-environment jsdom

import React from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

(globalThis as typeof globalThis & { React: typeof React }).React = React;

vi.mock('next/navigation', () => ({
  useSearchParams: vi.fn(() => new URLSearchParams('journey=class-a-val-002')),
}));
vi.mock('../lib/hooks/useLatestFx', () => ({
  useLatestFx: () => ({ status: 'success', data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: () => {} }),
}));
vi.mock('../components/BalanceWithLocalEstimate', () => ({
  BalanceWithLocalEstimate: ({ usdAmount }: { usdAmount: number }) =>
    React.createElement('span', null, usdAmount.toFixed(2)),
}));

import { useSearchParams } from 'next/navigation';
import type { Tx } from '../lib/state/ledger';
import { computeBalanceFromLedger } from '../lib/state/balance';
import { REFERENCE_RATE_NOW, REFERENCE_RATE_RESPONSE } from '../tests-e2e/helpers/reference-rate';

let DepositPage: typeof import('../app/(app)/deposit/page').default;
let WithdrawPage: typeof import('../app/(app)/withdraw/page').default;
let useLedgerStore: typeof import('../lib/state/ledger').useLedgerStore;
let useBalance: typeof import('../lib/hooks/useBalance').useBalance;
let scheduleSyntheticDeposit: typeof import('../lib/deposits/synthetic-deposit-lifecycle').scheduleSyntheticDeposit;

let nextRef = 0;
function deposit(overrides: Partial<Tx> = {}): Tx {
  return {
    txn_ref: `lifecycle-${++nextRef}`, type: 'deposit', status: 'pending',
    amount_zmw: 100, amount_usd: 5, fx_rate: 20, created_at: 1, updated_at: 1,
    ...overrides,
  };
}
function BalanceProbe() {
  const { available } = useBalance();
  return React.createElement('output', { 'data-testid': 'reactive-balance' }, available.toFixed(2));
}
async function advance(ms: number) {
  await act(async () => { await vi.advanceTimersByTimeAsync(ms); });
}
async function ready(Page: typeof DepositPage | typeof WithdrawPage) {
  const view = render(React.createElement(React.Fragment, null,
    React.createElement(Page), React.createElement(BalanceProbe)));
  await advance(350);
  return view;
}
async function confirm() {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    await Promise.resolve();
  });
}

beforeEach(async () => {
  vi.resetModules();
  ({ default: DepositPage } = await import('../app/(app)/deposit/page'));
  ({ default: WithdrawPage } = await import('../app/(app)/withdraw/page'));
  ({ useLedgerStore } = await import('../lib/state/ledger'));
  ({ useBalance } = await import('../lib/hooks/useBalance'));
  ({ scheduleSyntheticDeposit } = await import('../lib/deposits/synthetic-deposit-lifecycle'));
  vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
  vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
  vi.useFakeTimers();
  localStorage.clear();
  useLedgerStore.getState().clear();
  vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>);
});
afterEach(async () => {
  cleanup();
  useLedgerStore.getState().clear();
  await vi.runOnlyPendingTimersAsync();
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('new synthetic deposit lifecycle with the actual ledger store', () => {
  test('deduplicates scheduling and credits once', async () => {
    const tx = deposit();
    useLedgerStore.getState().append(tx);
    scheduleSyntheticDeposit(tx.txn_ref, 1500);
    scheduleSyntheticDeposit(tx.txn_ref, 1500);
    await advance(1499);
    expect(useLedgerStore.getState().getByTxnRef(tx.txn_ref)?.status).toBe('pending');
    await advance(1);
    expect(useLedgerStore.getState().getByTxnRef(tx.txn_ref)?.status).toBe('settled');
    expect(computeBalanceFromLedger(useLedgerStore.getState().transactions).available).toBe(5);
    scheduleSyntheticDeposit(tx.txn_ref, 1500);
    await advance(2000);
    expect(useLedgerStore.getState().transactions).toHaveLength(1);
    expect(computeBalanceFromLedger(useLedgerStore.getState().transactions).available).toBe(5);
  });

  test.each(['reset', 'failed', 'settled', 'replaced'] as const)('%s record cannot be resurrected or credited', async (condition) => {
    const tx = deposit();
    useLedgerStore.getState().append(tx);
    scheduleSyntheticDeposit(tx.txn_ref, 1500);
    if (condition === 'reset' || condition === 'replaced') useLedgerStore.getState().clear();
    if (condition === 'failed') useLedgerStore.getState().fail(tx.txn_ref);
    if (condition === 'settled') useLedgerStore.getState().confirm(tx.txn_ref);
    if (condition === 'replaced') useLedgerStore.getState().append({ ...tx, amount_usd: 8, created_at: 2 });
    const before = useLedgerStore.getState().transactions.map((record) => ({ ...record }));
    await advance(2000);
    expect(useLedgerStore.getState().transactions).toEqual(before);
  });
});

describe('transaction pages with reactive balance and real simulation lifecycles', () => {
  test('Deposit survives unmount/remount and updates balance once', async () => {
    sessionStorage.clear();
    vi.setSystemTime(REFERENCE_RATE_NOW);
    vi.stubGlobal('fetch', vi.fn<typeof fetch>(async resource => {
      if (resource !== '/api/live-rate') throw new Error('Unexpected request in daily-rate test');
      return Response.json(REFERENCE_RATE_RESPONSE);
    }));
    const first = await ready(DepositPage);
    await confirm();
    const tx = useLedgerStore.getState().transactions[0];
    expect(tx.status).toBe('pending');
    expect(screen.getByTestId('reactive-balance').textContent).toBe('0.00');
    first.unmount();
    await ready(DepositPage);
    await advance(1200);
    expect(useLedgerStore.getState().getByTxnRef(tx.txn_ref)?.status).toBe('settled');
    expect(screen.getByTestId('reactive-balance').textContent).toBe('4.73');
    await advance(3000);
    expect(useLedgerStore.getState().transactions).toHaveLength(1);
    expect(screen.getByTestId('reactive-balance').textContent).toBe('4.73');
  });

  test('reset after navigating from pending Deposit leaves the ledger empty', async () => {
    const view = await ready(DepositPage);
    await confirm();
    view.unmount();
    useLedgerStore.getState().clear();
    await advance(2000);
    expect(useLedgerStore.getState().transactions).toEqual([]);
  });

  test.each(['journey=class-a-val-002', ''])('full withdrawal keeps pending and completed feedback at zero (%s)', async (query) => {
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(query) as ReturnType<typeof useSearchParams>);
    useLedgerStore.getState().append(deposit({ status: 'settled' }));
    await ready(WithdrawPage);
    fireEvent.change(screen.getByTestId('withdraw-amount'), { target: { value: '5' } });
    await confirm();
    expect(screen.getByTestId('reactive-balance').textContent).toBe('0.00');
    expect(screen.getByTestId('withdraw-status-title').textContent).toBe('Simulated withdrawal in progress');
    expect(screen.queryByTestId('withdraw-no-funds')).toBeNull();
    expect(screen.queryByRole('alert')).toBeNull();
    await advance(2000);
    // HOME-EXPERIENCE-001 T2: approved receipt headline and next step.
    expect(screen.getByTestId('withdraw-status-title').textContent).toBe('You took $5.00 out of your simulated balance');
    expect(screen.getByTestId('withdraw-balance-reconciliation').closest('div')!.textContent).toBe('Balance now $0.00');
    expect(screen.getByTestId('withdraw-balance-preview').textContent).toContain('What would remain: $0.00');
    expect(screen.getByRole('link', { name: 'Review Activity' }).getAttribute('href')).toBe(
      query ? '/activity?journey=class-a-val-002' : '/activity',
    );
    expect(screen.queryByTestId('withdraw-no-funds')).toBeNull();
    expect(useLedgerStore.getState().transactions.filter((tx) => tx.type === 'withdrawal')).toHaveLength(1);
  });

  test('ordinary empty balance retains no-funds state', async () => {
    await ready(WithdrawPage);
    expect(screen.getByTestId('withdraw-no-funds')).toBeTruthy();
    expect(screen.queryByTestId('withdraw-status-region')).toBeNull();
  });

  test('editing a completed withdrawal starts a fresh preview from current balance', async () => {
    useLedgerStore.getState().append(deposit({ status: 'settled' }));
    await ready(WithdrawPage);
    fireEvent.change(screen.getByTestId('withdraw-amount'), { target: { value: '1' } });
    await confirm();
    await advance(2000);
    const first = { ...useLedgerStore.getState().transactions[1] };
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    expect(useLedgerStore.getState().transactions).toHaveLength(2);
    fireEvent.change(screen.getByTestId('withdraw-amount'), { target: { value: '2' } });
    expect(screen.queryByTestId('withdraw-status-region')).toBeNull();
    expect(screen.getByTestId('withdraw-balance-preview').textContent).toContain('What would remain: $2.00');
    await confirm();
    await advance(2000);
    expect(screen.getByTestId('reactive-balance').textContent).toBe('2.00');
    expect(useLedgerStore.getState().transactions[1]).toEqual(first);
    expect(useLedgerStore.getState().transactions).toHaveLength(3);
  });

  test.each(['0.001', '0.009', '1.001', '0.290', '1e-2'])('rejects %s without a record/hold/timer and permits correction', async (invalid) => {
    useLedgerStore.getState().append(deposit({ status: 'settled' }));
    await ready(WithdrawPage);
    const input = screen.getByTestId('withdraw-amount');
    const timerCount = vi.getTimerCount();
    fireEvent.change(input, { target: { value: invalid } });
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.getAttribute('aria-describedby')).toBe('withdraw-amount-error');
    expect(screen.getByRole('alert').textContent).toContain('at least $0.01');
    expect(screen.queryByTestId('withdraw-balance-preview')).toBeNull();
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(true);
    await confirm();
    expect(vi.getTimerCount()).toBe(timerCount);
    expect(useLedgerStore.getState().transactions).toHaveLength(1);
    expect(screen.getByTestId('reactive-balance').textContent).toBe('5.00');
    fireEvent.change(input, { target: { value: '0.01' } });
    expect(input.getAttribute('aria-invalid')).toBe('false');
    await confirm();
    await advance(2000);
    expect(useLedgerStore.getState().transactions[1]).toMatchObject({ amount_usd: 0.01, status: 'settled' });
    expect(screen.getByTestId('reactive-balance').textContent).toBe('4.99');
  });

  test('accepts USD 0.29 without binary floating-point precision rejection', async () => {
    useLedgerStore.getState().append(deposit({ status: 'settled' }));
    await ready(WithdrawPage);
    fireEvent.change(screen.getByTestId('withdraw-amount'), { target: { value: '0.29' } });
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(false);
    await confirm();
    await advance(2000);
    expect(useLedgerStore.getState().transactions[1]).toMatchObject({ amount_usd: 0.29, status: 'settled' });
    expect(screen.getByTestId('reactive-balance').textContent).toBe('4.71');
  });
});

// RELEASE-GATE-FIX-003: persisted pending entries lose their original realm timers.
describe('RELEASE-GATE-FIX-003 pending hydration', () => {
  test.each(['deposit', 'withdrawal'] as const)('resumes %s after rehydration without changing immutable fields', async (type) => {
    const tx = deposit({ type, created_at: Date.now() - 500, updated_at: Date.now() - 500,
      ...(type === 'deposit' ? { source_local_amount: 100, source_local_currency: 'ZMW' } : { amount_zmw: 0, fx_rate: 0 }) });
    localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [tx] }));
    await useLedgerStore.persist.rehydrate();
    await vi.dynamicImportSettled();
    await advance(2000);
    const { status: _status, updated_at: _updated, ...immutable } = tx;
    void _status; void _updated;
    expect(useLedgerStore.getState().getByTxnRef(tx.txn_ref)).toMatchObject({ ...immutable, status: 'settled' });
  });
});

test('RELEASE-GATE-FIX-003 hydration leaves live entries pending', async () => {
  vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'magic'); vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'live');
  const tx = deposit({ created_at: Date.now() - 5000, source_local_amount: 100, source_local_currency: 'ZMW' });
  localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [tx] }));
  await useLedgerStore.persist.rehydrate(); await vi.dynamicImportSettled(); await advance(5000);
  expect(useLedgerStore.getState().getByTxnRef(tx.txn_ref)).toEqual(tx);
});
test('RELEASE-GATE-FIX-003 recovery cannot resurrect a reset', async () => {
  const tx = deposit({ created_at: Date.now(), source_local_amount: 100, source_local_currency: 'ZMW' });
  localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [tx] }));
  await useLedgerStore.persist.rehydrate(); await vi.dynamicImportSettled();
  useLedgerStore.getState().clear(); await advance(5000);
  expect(useLedgerStore.getState().transactions).toEqual([]);
});
test('RELEASE-GATE-FIX-003 deliberate withdrawal review hold survives rehydration', async () => {
  vi.stubEnv('NODE_ENV', 'development'); vi.stubEnv('NEXT_PUBLIC_APP_ENV', 'dev'); vi.stubEnv('CI', 'false');
  window.history.replaceState(null, '', '/withdraw?txReviewHoldPending=1');
  const { withdrawMock } = await import('../lib/payments/withdraw.mock');
  const tx = await withdrawMock.createWithdraw(1, { skipAutoConfirm: true });
  await useLedgerStore.persist.rehydrate(); await vi.dynamicImportSettled(); await advance(5000);
  expect(useLedgerStore.getState().getByTxnRef(tx.txn_ref)?.status).toBe('pending');
  window.history.replaceState(null, '', '/');
});
