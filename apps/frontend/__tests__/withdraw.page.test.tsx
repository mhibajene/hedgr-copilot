// @vitest-environment jsdom

import React from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

(globalThis as typeof globalThis & { React: typeof React }).React = React;

const withdrawStateMocks = vi.hoisted(() => ({
  confirm: vi.fn(),
  fail: vi.fn(),
}));

vi.mock('../lib/hooks/useBalance', () => ({
  useBalance: vi.fn(),
}));

vi.mock('../lib/hooks/useLatestFx', () => ({
  useLatestFx: vi.fn(),
}));

vi.mock('../lib/state/ledger', () => ({
  useLedgerStore: vi.fn(
    (selector: (state: { confirm: () => void; fail: () => void }) => unknown) =>
      selector({
        confirm: withdrawStateMocks.confirm,
        fail: withdrawStateMocks.fail,
      }),
  ),
}));

vi.mock('../lib/payments/withdraw.mock', () => ({
  withdrawMock: {
    createWithdraw: vi.fn(
      async (amountUSD: number, opts?: { skipAutoConfirm?: boolean }) => {
        void opts;
        return {
          txn_ref: 'tx-withdraw-1',
          amountUSD,
          createdAt: Date.now(),
        };
      },
    ),
    status: vi.fn(async () => 'PENDING'),
  },
}));

vi.mock('next/navigation', () => ({
  useSearchParams: vi.fn(() => new URLSearchParams()),
}));

vi.mock('../components', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../components')>();
  return {
    ...actual,
    BalanceWithLocalEstimate: ({ usdAmount, inline, displayEstimate, ...props }: { usdAmount: number; inline?: boolean; displayEstimate?: string }) => {
      void inline;
      return <div {...props}>{usdAmount}<span data-testid="withdraw-local-estimate">{displayEstimate}</span></div>;
    },
    FxRateBlock: ({ 'data-testid': dataTestId }: { 'data-testid'?: string }) => (
      <div data-testid={dataTestId}>FX</div>
    ),
  };
});

vi.mock('@hedgr/ui', () => ({
  EmptyState: ({
    title,
    description,
    primaryAction,
    ...props
  }: {
    title: string;
    description?: string;
    primaryAction?: { label: string; href?: string };
  }) => (
    <div {...props}>
      <p>{title}</p>
      {description ? <p>{description}</p> : null}
      {primaryAction?.href ? (
        <a href={primaryAction.href}>{primaryAction.label}</a>
      ) : null}
    </div>
  ),
  ErrorState: ({
    title,
    description,
    primaryAction,
    ...props
  }: {
    title: string;
    description: string;
    primaryAction?: { label: string; onClick?: () => void };
  }) => (
    <div {...props}>
      <p>{title}</p>
      <p>{description}</p>
      {primaryAction?.onClick ? (
        <button type="button" onClick={primaryAction.onClick}>
          {primaryAction.label}
        </button>
      ) : null}
    </div>
  ),
}));

import { useBalance } from '../lib/hooks/useBalance';
import { useLatestFx } from '../lib/hooks/useLatestFx';
import { useSearchParams } from 'next/navigation';
import { withdrawMock } from '../lib/payments/withdraw.mock';
import { TX_REVIEW_BYPASS_FX_PARAM, TX_REVIEW_HOLD_PENDING_PARAM } from '../lib/tx';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DANIEL_FIXTURE_RATE_ZMW_PER_USD } from '../lib/engine/daniel-read';
import { SIMULATION_DISPLAY_CURRENCIES } from '../lib/state/simulation-display-currency';

import { REFERENCE_RATE_NOW, REFERENCE_RATE_RESPONSE } from '../tests-e2e/helpers/reference-rate';

function stubDailyRate() {
  sessionStorage.clear();
  localStorage.removeItem('hedgr:reference-rate-last-known');
  vi.setSystemTime(REFERENCE_RATE_NOW);
  vi.stubGlobal('fetch', vi.fn<typeof fetch>(async resource => {
    if (resource !== '/api/live-rate') throw new Error('Unexpected request in daily-rate test');
    return Response.json(REFERENCE_RATE_RESPONSE);
  }));
}

const ORIGINAL_CI = process.env.CI;
const ORIGINAL_NODE_ENV = process.env.NODE_ENV;
const ORIGINAL_APP_ENV = process.env.NEXT_PUBLIC_APP_ENV;

let WithdrawPage: typeof import('../app/(app)/withdraw/page').default;

beforeEach(async () => {
  vi.resetModules();
  ({ default: WithdrawPage } = await import('../app/(app)/withdraw/page'));
});

afterEach(() => {
  cleanup();
  localStorage.removeItem('hedgr.simulation.display-currency');
  vi.restoreAllMocks();
  withdrawStateMocks.confirm.mockClear();
  withdrawStateMocks.fail.mockClear();
  vi.mocked(withdrawMock.status).mockResolvedValue('PENDING');
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);
  vi.unstubAllEnvs();
  if (ORIGINAL_CI === undefined) {
    delete process.env.CI;
  } else {
    process.env.CI = ORIGINAL_CI;
  }
  vi.stubEnv('NODE_ENV', ORIGINAL_NODE_ENV);
  process.env.NEXT_PUBLIC_APP_ENV = ORIGINAL_APP_ENV;
});

describe('WithdrawPage status surface', () => {
  beforeEach(() => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'magic');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'coingecko');
  });

  test('starts blank, rejects negative amounts, and does not prefix new input with zero', async () => {
    vi.useFakeTimers();
    vi.mocked(withdrawMock.createWithdraw).mockClear();
    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    const amount = screen.getByTestId('withdraw-amount') as HTMLInputElement;
    const confirm = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(amount.value).toBe('');
    expect(amount.placeholder).toBe('0.00');
    expect(confirm.disabled).toBe(true);

    fireEvent.change(amount, { target: { value: '-15' } });
    expect(amount.value).toBe('-15');
    expect(amount.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('alert').textContent).toMatch(/greater than \$0/i);
    expect(confirm.disabled).toBe(true);
    expect(withdrawMock.createWithdraw).not.toHaveBeenCalled();

    fireEvent.change(amount, { target: { value: '' } });
    fireEvent.change(amount, { target: { value: '15' } });
    expect(amount.value).toBe('15');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(confirm.disabled).toBe(false);

    await act(async () => {
      fireEvent.click(confirm);
      await Promise.resolve();
    });
    expect(withdrawMock.createWithdraw).toHaveBeenCalledWith(15, {
      skipAutoConfirm: false,
    });
  });

  test('does not show trust sub-strips when withdraw status card is absent', async () => {
    vi.useFakeTimers();
    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });
    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });
    expect(screen.queryByTestId('withdraw-status-unresolved-path-clarification')).toBeNull();
    expect(screen.queryByTestId('withdraw-status-next-step-guidance')).toBeNull();
    expect(screen.queryByTestId('withdraw-status-fallback-path-clarity')).toBeNull();
  });

  test('shows a clear processing status region after submit', async () => {
    vi.useFakeTimers();

    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });

    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    fireEvent.change(screen.getByLabelText('Amount (USD)'), {
      target: { value: '1' },
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      await Promise.resolve();
    });

    const statusRegion = screen.getByTestId('withdraw-status-region');
    expect(statusRegion.getAttribute('data-status')).toBe('IN_PROGRESS');
    expect(screen.getByTestId('withdraw-status-label').textContent).toBe('Processing');
    expect(screen.getByTestId('withdraw-status-title').textContent).toBe(
      'Withdrawal request submitted',
    );
    expect(screen.getByTestId('withdraw-status-description').textContent).toBe(
      'Your withdrawal is processing. Timing can vary during normal processing.',
    );
    expect(screen.getByTestId('withdraw-status-disclosure').textContent).toBe(
      'A protective posture does not by itself stop a withdrawal from processing.',
    );

    const exceptionBlock = screen.getByTestId('withdraw-status-exception-clarification');
    expect(exceptionBlock).toBeTruthy();
    const exceptionText = exceptionBlock.textContent ?? '';
    expect(exceptionText).toMatch(/not final yet/i);
    expect(exceptionText).toMatch(/completion time|promised/i);
    const lower = exceptionText.toLowerCase();
    for (const bad of ['guaranteed', 'will complete', 'lockup', 'reallocated', 'immediately'] as const) {
      expect(lower.includes(bad), `unexpected "${bad}"`).toBe(false);
    }

    const reconciliationBlock = screen.getByTestId('withdraw-status-reconciliation-clarification');
    const reconciliationText = reconciliationBlock.textContent ?? '';
    expect(reconciliationText).toMatch(/not final/i);
    expect(reconciliationText).toMatch(/confirm/i);
    expect(reconciliationText).toMatch(/does not automatically mean something is wrong/i);
    expect(reconciliationText).toMatch(/does not promise when/i);
    const recLower = reconciliationText.toLowerCase();
    for (const bad of ['guaranteed', 'settled', 'completed now', 'moved', 'reallocated', 'immediately'] as const) {
      expect(recLower.includes(bad), `unexpected "${bad}" in reconciliation copy`).toBe(false);
    }

    const unresolvedBlock = screen.getByTestId('withdraw-status-unresolved-path-clarification');
    const unresolvedText = unresolvedBlock.textContent ?? '';
    expect(unresolvedText).toMatch(/unresolved/i);
    expect(unresolvedText).toMatch(/not been forgotten|has not been forgotten/i);
    expect(unresolvedText).toMatch(/does not automatically mean something is wrong/i);
    const unLower = unresolvedText.toLowerCase();
    for (const bad of ['guaranteed', 'escalated', 'resolved soon', 'moved', 'reallocated', 'immediately'] as const) {
      expect(unLower.includes(bad), `unexpected "${bad}" in unresolved-path copy`).toBe(false);
    }

    const nextStepBlock = screen.getByTestId('withdraw-status-next-step-guidance');
    const nextStepText = nextStepBlock.textContent ?? '';
    expect(nextStepText).toMatch(/in progress|still in progress/i);
    expect(nextStepText).toMatch(/gone quiet/i);
    expect(nextStepText).toMatch(/does not mean failure/i);
    expect(nextStepText).toMatch(/not shown yet|completion/i);
    const nsLower = nextStepText.toLowerCase();
    expect(nsLower.includes('loss'), 'should not imply loss').toBe(false);
    expect(nsLower.includes('lockup'), 'should not imply lockup').toBe(false);
    for (const bad of [
      'guaranteed',
      'escalate',
      'support will',
      'resolved soon',
      'manually handled',
      'immediately',
      'completed now',
    ] as const) {
      expect(nsLower.includes(bad), `unexpected "${bad}" in next-step guidance copy`).toBe(false);
    }

    const fallbackBlock = screen.getByTestId('withdraw-status-fallback-path-clarity');
    const fallbackText = fallbackBlock.textContent ?? '';
    expect(fallbackText).toMatch(/more time|checks than|simplest withdrawal/i);
    expect(fallbackText).toMatch(/normal way|move forward/i);
    const fbLower = fallbackText.toLowerCase();
    for (const echo of ['unresolved', 'gone quiet', 'forgotten'] as const) {
      expect(fbLower.includes(echo), `fallback strip should not echo "${echo}"`).toBe(false);
    }
    for (const bad of [
      'guaranteed',
      'escalated',
      'support will',
      'manually handled',
      'completed now',
      'moved',
      'reallocated',
    ] as const) {
      expect(fbLower.includes(bad), `unexpected "${bad}" in fallback-path copy`).toBe(false);
    }
  });

  test('FX failure: continuity panel prominent, route context visible, confirm disabled, not retry-only wall', async () => {
    vi.useFakeTimers();
    const retry = vi.fn();
    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry,
    });

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    const continuity = screen.getByTestId('withdraw-market-data-continuity');
    const heading = screen.getByRole('heading', { level: 1, name: 'Withdraw' });
    expect(heading.nextElementSibling).toBe(continuity);

    expect(screen.getByText(/Exchange rate data is temporarily unavailable/i)).toBeTruthy();
    expect(screen.getByLabelText('Amount (USD)')).toBeTruthy();
    expect(screen.queryByTestId('withdraw-fx-block')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Go to Dashboard' })).toBeNull();

    const confirm = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Retry rate' }));
    expect(retry).toHaveBeenCalledTimes(1);
  });
});

describe('WithdrawPage tx review seam (MC-S2-021)', () => {
  function stubApprovedLocalDev() {
    vi.unstubAllEnvs();
    delete process.env.CI;
    vi.stubEnv('NODE_ENV', 'development');
    process.env.NEXT_PUBLIC_APP_ENV = 'dev';
    process.env.NEXT_PUBLIC_AUTH_MODE = 'magic';
    process.env.NEXT_PUBLIC_FX_MODE = 'coingecko';
  }

  test('FX error without review params: confirm disabled, no banner (no activation)', async () => {
    stubApprovedLocalDev();
    vi.useFakeTimers();
    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry: vi.fn(),
    });
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.queryByTestId('withdraw-tx-review-simulator-banner')).toBeNull();
    const confirm = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
  });

  test('FX error + txReviewBypassFx=1 in approved dev: confirm enabled, banner visible, no fake FX block', async () => {
    stubApprovedLocalDev();
    vi.useFakeTimers();
    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry: vi.fn(),
    });
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams(`${TX_REVIEW_BYPASS_FX_PARAM}=1`) as ReturnType<typeof useSearchParams>,
    );

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.getByTestId('withdraw-tx-review-simulator-banner')).toBeTruthy();
    expect(screen.queryByTestId('withdraw-fx-block')).toBeNull();
    fireEvent.change(screen.getByLabelText('Amount (USD)'), {
      target: { value: '1' },
    });
    const confirm = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(false);
  });

  test('hold pending passes skipAutoConfirm to mock when param set', async () => {
    stubApprovedLocalDev();
    vi.useFakeTimers();
    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams(`${TX_REVIEW_HOLD_PENDING_PARAM}=1`) as ReturnType<typeof useSearchParams>,
    );

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    fireEvent.change(screen.getByLabelText('Amount (USD)'), {
      target: { value: '1' },
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      await Promise.resolve();
    });

    expect(vi.mocked(withdrawMock.createWithdraw)).toHaveBeenCalledWith(1, {
      skipAutoConfirm: true,
    });
  });
});

describe('WithdrawPage CLASS-A-VAL-002 primary condition', () => {
  test('keeps a clean zero-balance journey inside the simulation', async () => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.useFakeTimers();
    stubDailyRate();
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>,
    );
    vi.mocked(useBalance).mockReturnValue({
      total: 0,
      available: 0,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({ status: 'error', retry: vi.fn() });

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    const empty = screen.getByTestId('withdraw-no-funds');
    expect(empty.textContent).toMatch(/No simulated funds to withdraw/i);
    expect(empty.textContent).toMatch(/No account is funded and no real money moves/i);
    expect(empty.textContent).not.toMatch(/fund your account/i);
    expect(
      screen.getByRole('link', { name: 'Add simulated deposit' }).getAttribute('href'),
    ).toBe('/deposit?journey=class-a-val-002');
  });

  test('uses simulated task framing without research step labels on the default route', async () => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'fixed');
    vi.useFakeTimers();
    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.getByTestId('withdraw-simulation-context').textContent).toMatch(
      /no bank transfer or real payout occurs/i,
    );
    expect(screen.queryByText(/Step 3/i)).toBeNull();
    expect(screen.getByLabelText('Amount to simulate (USD)')).toBeTruthy();
  });

  test('confirms the ledger withdrawal exactly once when the simulation confirms', async () => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.stubEnv('NEXT_PUBLIC_APP_ENV', 'dev');
    vi.useFakeTimers();
    vi.mocked(withdrawMock.status).mockResolvedValue('CONFIRMED');
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>,
    );
    vi.mocked(useBalance).mockImplementation(() => ({
      total: 50,
      available: 50,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    }));
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry: vi.fn(),
    });

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    fireEvent.change(screen.getByLabelText('Amount to simulate (USD)'), {
      target: { value: '10' },
    });
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      await Promise.resolve();
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(600);
    });
    expect(withdrawStateMocks.confirm).toHaveBeenCalledTimes(1);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(600);
    });
    expect(withdrawStateMocks.confirm).toHaveBeenCalledTimes(1);
    expect(withdrawStateMocks.fail).not.toHaveBeenCalled();
  });

  test('uses plain simulated-money copy and explicitly denies real payout meaning', async () => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.stubEnv('NEXT_PUBLIC_APP_ENV', 'dev');
    vi.useFakeTimers();
    stubDailyRate();
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>,
    );
    vi.mocked(useBalance).mockReturnValue({
      total: 25,
      available: 25,
      pending: 0,
      currency: 'USD',
      asOf: 1,
      isLoading: false,
      error: null,
      refresh: vi.fn(),
    });
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry: vi.fn(),
    });

    render(<WithdrawPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.getByTestId('withdraw-synthetic-condition').textContent).toMatch(
      /no bank or payment provider is contacted/i,
    );
    expect(screen.getByTestId('withdraw-synthetic-condition').textContent).toMatch(
      /check the position after a simulated withdrawal/i,
    );
    expect(screen.getByTestId('withdraw-synthetic-condition').textContent).toMatch(
      /what would remain in the simulated balance/i,
    );
    expect(screen.getByTestId('withdraw-fx-block').textContent).toContain(
      '1 USD = 21.16 ZMW',
    );
    fireEvent.change(screen.getByLabelText('Amount to simulate (USD)'), {
      target: { value: '1' },
    });
    const balancePreview = screen.getByTestId('withdraw-balance-preview');
    expect(balancePreview.textContent).toContain('What would remain: $24.00');
    expect(balancePreview.textContent).toMatch(/example calculation/i);
    expect(balancePreview.textContent).toMatch(/does not create a real payout/i);
    expect(balancePreview.textContent).not.toMatch(
      /fixture|synthetic|settlement/i,
    );
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(
      false,
    );

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      await Promise.resolve();
    });

    expect(screen.getByTestId('withdraw-status-title').textContent).toBe(
      'Simulated withdrawal in progress',
    );
    expect(screen.getByTestId('withdraw-status-description').textContent).toMatch(
      /no bank transfer or real payout/i,
    );
    expect(screen.queryByTestId('withdraw-status-exception-clarification')).toBeNull();
    expect(screen.queryByTestId('withdraw-status-reconciliation-clarification')).toBeNull();
    expect(screen.queryByTestId('withdraw-status-next-step-guidance')).toBeNull();
    expect(withdrawMock.createWithdraw).toHaveBeenCalledWith(1, {
      skipAutoConfirm: false,
    });
  });
});


describe('D-132 selected simulation withdrawal estimate', () => {
  test('does not apply the new simulation-only precision policy to the non-simulated branch', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'magic');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'live');
    vi.useFakeTimers();
    vi.mocked(withdrawMock.createWithdraw).mockClear();
    vi.mocked(useBalance).mockReturnValue({ total: 5, available: 5, pending: 0, currency: 'USD', asOf: 1, isLoading: false, error: null, refresh: vi.fn() });
    vi.mocked(useLatestFx).mockReturnValue({ status: 'success', data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: vi.fn() });
    render(<WithdrawPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    fireEvent.change(screen.getByLabelText('Amount (USD)'), { target: { value: '0.001' } });
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(false);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    expect(withdrawMock.createWithdraw).toHaveBeenCalledWith(0.001, { skipAutoConfirm: false });
    expect(screen.getByTestId('withdraw-status-title').textContent).toBe('Withdrawal request submitted');
    const rateReads = fetchSpy.mock.calls.filter(([input]) => {
      const url = input instanceof Request ? input.url : String(input);
      return new URL(url, window.location.origin).pathname === '/api/live-rate';
    });
    expect(rateReads).toHaveLength(0);
  });

  test.each([
    ['ZMW', '21.16', '105.79'], ['KES', '130.18', '650.92'], ['NGN', '1,366.17', '6,830.87'],
    ['GHS', '11.89', '59.46'], ['PHP', '64.13', '320.67'],
  ])('%s estimate retains USD input, balance limit and withdrawal amount', async (currency, rate, estimate) => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.useFakeTimers();
    stubDailyRate();
    vi.mocked(withdrawMock.createWithdraw).mockClear();
    localStorage.setItem('hedgr.simulation.display-currency', currency);
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>);
    vi.mocked(useBalance).mockReturnValue({ total: 5, available: 5, pending: 0, currency: 'USD', asOf: 1, isLoading: false, error: null, refresh: vi.fn() });
    vi.mocked(useLatestFx).mockReturnValue({ status: 'error', retry: vi.fn() });
    render(<WithdrawPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    expect(screen.getByTestId('withdraw-fx-block').textContent).toContain(`1 USD = ${rate} ${currency}`);
    expect(screen.getByTestId('withdraw-local-estimate').textContent).toBe(`≈ ${currency} ${estimate} Estimate at the daily rate for 4 December 2026.`);
    const amount = screen.getByLabelText('Amount to simulate (USD)');
    fireEvent.change(amount, { target: { value: '6' } });
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(amount, { target: { value: '2' } });
    expect(screen.getByTestId('withdraw-balance-preview').textContent).toContain('What would remain: $3.00');
    expect(withdrawMock.createWithdraw).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    expect(withdrawMock.createWithdraw).toHaveBeenCalledWith(2, { skipAutoConfirm: false });
  });
});

describe('§359 synthetic withdrawal estimate with a daily rate', () => {
  test('shows synthetic withdrawal ZMW estimates at the daily rate while preserving USD and lifecycle semantics', async () => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.useFakeTimers();
    stubDailyRate();
    vi.mocked(withdrawMock.createWithdraw).mockClear();
    localStorage.setItem('hedgr.simulation.display-currency', 'ZMW');
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>);
    vi.mocked(useBalance).mockReturnValue({ total: 5, available: 5, pending: 0, currency: 'USD', asOf: 1, isLoading: false, error: null, refresh: vi.fn() });
    vi.mocked(useLatestFx).mockReturnValue({ status: 'error', retry: vi.fn() });
    render(<WithdrawPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    expect(screen.getByTestId('withdraw-fx-block').textContent).toContain('1 USD = 21.16 ZMW');
    expect(screen.getByTestId('withdraw-local-estimate').textContent).toBe('≈ ZMW 105.79 Estimate at the daily rate for 4 December 2026.');
    const amount = screen.getByLabelText('Amount to simulate (USD)');
    fireEvent.change(amount, { target: { value: '6' } });
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(amount, { target: { value: '2' } });
    expect(screen.getByTestId('withdraw-balance-preview').textContent).toContain('What would remain: $3.00');
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    expect(withdrawMock.createWithdraw).toHaveBeenCalledTimes(1);
    expect(withdrawMock.createWithdraw).toHaveBeenCalledWith(2, { skipAutoConfirm: false });
    // Other display rates unchanged; the withdrawal writer keeps zero technical ZMW fields.
    expect(SIMULATION_DISPLAY_CURRENCIES.map(({ code, unitsPerUsd }) => [code, unitsPerUsd])).toEqual([
      ['ZMW', DANIEL_FIXTURE_RATE_ZMW_PER_USD], ['KES', 130], ['NGN', 1500], ['GHS', 15], ['PHP', 56],
    ]);
    const writer = readFileSync(resolve(__dirname, '../lib/payments/withdraw.mock.ts'), 'utf8');
    expect(writer).toMatch(/amount_zmw: 0,/);
    expect(writer).toMatch(/fx_rate: 0,/);
  });
});

describe('RELEASE-GATE-FIX-001', () => {
  test('T1 Withdraw unavailable-rate extension', async () => {
    vi.useFakeTimers();
    vi.mocked(useBalance).mockReturnValue({ total: 37.04, available: 37.04, pending: 0, currency: 'USD', asOf: 1, isLoading: false, error: null, refresh: vi.fn() });
    vi.mocked(useLatestFx).mockReturnValue({ status: 'error', retry: vi.fn() });
    render(<WithdrawPage />); await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    const panel = screen.getByTestId('withdraw-market-data-continuity');
    expect(panel.textContent).toContain("The example rate didn't load. This simulation uses a fixed example rate, not market data.");
    expect(panel.textContent).toContain('Confirm turns on once the example rate loads.');
  });
  test('T5 Withdraw receipt extension', async () => {
    vi.useFakeTimers(); vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock'); vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>);
    vi.mocked(useBalance).mockReturnValue({ total: 37.04, available: 37.04, pending: 0, currency: 'USD', asOf: 1, isLoading: false, error: null, refresh: vi.fn() });
    vi.mocked(useLatestFx).mockReturnValue({ status: 'success', data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: vi.fn() });
    vi.mocked(withdrawMock.status).mockResolvedValue('CONFIRMED');
    render(<WithdrawPage />); await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    fireEvent.change(screen.getByTestId('withdraw-amount'), { target: { value: '10' } });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
    expect(screen.getByTestId('withdraw-balance-reconciliation').closest('div')!.textContent).toBe('Balance now $27.04');
  });
});

// RELEASE-GATE-FIX-003: successful/loading/error FX cannot escape the scenario panel.
describe('RELEASE-GATE-FIX-003 continuity', () => {
  for (const available of [0, 50]) test.each(['loading', 'success', 'error'] as const)(`scenario ${available} balance with %s FX`, async (status) => {
    vi.useFakeTimers(); vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock'); vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams('journey=class-a-val-002&scenario=unavailable-data') as ReturnType<typeof useSearchParams>);
    vi.mocked(useBalance).mockReturnValue({ total: available, available, pending: 0, currency: 'USD', asOf: 1, isLoading: false, error: null, refresh: vi.fn() });
    vi.mocked(useLatestFx).mockReturnValue({ status, data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: vi.fn() });
    render(<WithdrawPage />); await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    expect(screen.getByText("This example has no rate set, so the local amount and Confirm aren't available.")).toBeDefined();
    expect(screen.queryByTestId('withdraw-market-data-continuity')).toBeNull();
    expect(screen.queryByTestId('withdraw-fx-block')).toBeNull();
    expect(screen.queryByTestId('withdraw-no-funds')).toBeNull();
    expect(screen.queryByTestId('withdraw-amount')).toBeNull();
    expect(screen.queryByTestId('withdraw-local-estimate')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Confirm' })).toBeNull();
    expect(screen.getByRole('link', { name: 'Back to Home' }).getAttribute('href')).toBe('/dashboard-synthetic-journey');
  });
});
