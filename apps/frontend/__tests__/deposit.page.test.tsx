// @vitest-environment jsdom

import React from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';

(globalThis as typeof globalThis & { React: typeof React }).React = React;

const depositStateMocks = vi.hoisted(() => ({
  append: vi.fn(),
  confirm: vi.fn(),
}));

vi.mock('../lib/hooks/useBalance', () => ({
  useBalance: vi.fn(() => ({
    refresh: vi.fn(),
  })),
}));

vi.mock('../lib/hooks/useLatestFx', () => ({
  useLatestFx: vi.fn(),
}));

vi.mock('../lib/state/ledger', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../lib/state/ledger')>();
  depositStateMocks.append = vi.fn(actual.useLedgerStore.getState().append);
  depositStateMocks.confirm = vi.fn(actual.useLedgerStore.getState().confirm);
  actual.useLedgerStore.setState({
    append: depositStateMocks.append,
    confirm: depositStateMocks.confirm,
  });
  return actual;
});

vi.mock('../lib/deposits/client', () => ({
  postDeposit: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useSearchParams: vi.fn(() => new URLSearchParams()),
}));

vi.mock('../components', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../components')>();
  return {
    ...actual,
    FxRateBlock: ({ 'data-testid': dataTestId }: { 'data-testid'?: string }) => (
      <div data-testid={dataTestId}>FX</div>
    ),
  };
});

vi.mock('@hedgr/ui', () => ({
  EmptyState: ({ title, ...props }: { title: string }) => <div {...props}>{title}</div>,
  ErrorState: ({ title, ...props }: { title: string }) => <div {...props}>{title}</div>,
}));

import { postDeposit } from '../lib/deposits/client';
import { useLatestFx } from '../lib/hooks/useLatestFx';
import { CONVERSION_PREVIEW_UNAVAILABLE_PLACEHOLDER } from '../lib/fx/market-data-continuity-copy';
import { useSearchParams } from 'next/navigation';
import { TX_REVIEW_BYPASS_FX_PARAM } from '../lib/tx';
import { REFERENCE_RATE_NOW, REFERENCE_RATE_RESPONSE } from '../tests-e2e/helpers/reference-rate';
import { FX_RATE_ZMW_PER_USD_DEFAULT, getFixedRate } from '../lib/fx';


let DepositPage: typeof import('../app/(app)/deposit/page').default;
let useLedgerStore: typeof import('../lib/state/ledger').useLedgerStore;

beforeEach(async () => {
  vi.resetModules();
  ({ default: DepositPage } = await import('../app/(app)/deposit/page'));
  ({ useLedgerStore } = await import('../lib/state/ledger'));
});

function stubDailyRate() {
  sessionStorage.clear();
  localStorage.removeItem('hedgr:reference-rate-last-known');
  vi.setSystemTime(REFERENCE_RATE_NOW);
  vi.stubGlobal('fetch', vi.fn<typeof fetch>(async resource => {
    if (resource !== '/api/live-rate') throw new Error('Unexpected request in daily-rate test');
    return Response.json(REFERENCE_RATE_RESPONSE);
  }));
  return vi.mocked(fetch);
}

const ORIGINAL_CI = process.env.CI;
const ORIGINAL_NODE_ENV = process.env.NODE_ENV;
const ORIGINAL_APP_ENV = process.env.NEXT_PUBLIC_APP_ENV;

afterEach(() => {
  cleanup();
  useLedgerStore.getState().clear();
  localStorage.removeItem('hedgr.simulation.display-currency');
  localStorage.removeItem('hedgr.market');
  vi.restoreAllMocks();
  depositStateMocks.append.mockClear();
  depositStateMocks.confirm.mockClear();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);
  vi.unstubAllEnvs();
  if (ORIGINAL_CI === undefined) {
    delete process.env.CI;
  } else {
    process.env.CI = ORIGINAL_CI;
  }
  process.env.NODE_ENV = ORIGINAL_NODE_ENV;
  process.env.NEXT_PUBLIC_APP_ENV = ORIGINAL_APP_ENV;
});

describe('DepositPage market-data degraded state (MC-S2-020)', () => {
  test('RELEASE-GATE-FIX-001 T2 valid-rate zero and empty prompt', async () => {
    vi.useFakeTimers();
    vi.mocked(useLatestFx).mockReturnValue({ status: 'success', data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: vi.fn() });
    render(<DepositPage />); await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    for (const value of ['', '0']) {
      fireEvent.change(screen.getByTestId('deposit-amount'), { target: { value } });
      expect(screen.getByTestId('deposit-conversion-preview').textContent).toBe('Enter an amount to see it at the example rate.');
    }
  });
  test('preserves the non-simulated backend call and mounted confirmation path', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'magic');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'live');
    vi.useFakeTimers();
    vi.mocked(postDeposit).mockClear();
    vi.mocked(postDeposit).mockImplementation(async ({ txn_ref }) => ({ depositId: 'contract-test', txn_ref }));
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success', data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: vi.fn(),
    });
    render(<DepositPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    expect(postDeposit).toHaveBeenCalledWith({ txn_ref: expect.any(String), amount_zmw: 100 });
    await act(async () => { await vi.advanceTimersByTimeAsync(1600); });
    expect(depositStateMocks.confirm).toHaveBeenCalledTimes(1);
    expect(useLedgerStore.getState().transactions[0].status).toBe('settled');
    expect(screen.queryByTestId('deposit-simulation-context')).toBeNull();
    const rateReads = fetchSpy.mock.calls.filter(([input]) => {
      const url = input instanceof Request ? input.url : String(input);
      return new URL(url, window.location.origin).pathname === '/api/live-rate';
    });
    expect(rateReads).toHaveLength(0);
  });

  test('rejects a negative amount without retaining or submitting the previous value', async () => {
    vi.useFakeTimers();
    vi.mocked(postDeposit).mockClear();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });

    render(<DepositPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    const amount = screen.getByTestId('deposit-amount') as HTMLInputElement;
    fireEvent.change(amount, { target: { value: '-15' } });

    expect(amount.value).toBe('-15');
    expect(amount.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('alert').textContent).toMatch(/greater than 0 ZMW/i);
    expect(screen.getByTestId('deposit-conversion-preview').textContent).toContain(
      'Enter an amount to see it at the example rate.',
    );

    const confirm = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
    fireEvent.click(confirm);
    expect(postDeposit).not.toHaveBeenCalled();
  });

  test('FX failure: continuity panel before route body, context visible, confirm disabled, no false $0 preview', async () => {
    vi.useFakeTimers();
    const retry = vi.fn();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry,
    });

    render(<DepositPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    const continuity = screen.getByTestId('deposit-market-data-continuity');
    const preview = screen.getByTestId('deposit-conversion-preview');
    const heading = screen.getByRole('heading', { level: 1, name: 'Deposit' });
    expect(heading.nextElementSibling).toBe(continuity);
    expect(screen.getByTestId('deposit-amount')).toBeTruthy();

    expect(screen.getByText(/Exchange rate data is temporarily unavailable/i)).toBeTruthy();
    expect(screen.queryByTestId('deposit-fx-block')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Go to Dashboard' })).toBeNull();

    expect(preview.textContent).toContain(CONVERSION_PREVIEW_UNAVAILABLE_PLACEHOLDER);
    expect(preview.textContent).not.toMatch(/\$0\.00/);

    const confirm = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
  });

  test('FX success: shows rate block and numeric preview when rate present', async () => {
    vi.useFakeTimers();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });

    render(<DepositPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.getByTestId('deposit-fx-block')).toBeTruthy();
    expect(screen.queryByTestId('deposit-market-data-continuity')).toBeNull();
    expect(screen.getByTestId('deposit-conversion-preview').textContent).toMatch(/\$5\.00/);
  });

  test('default mock mode records a local simulated deposit without the backend contract', async () => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'fixed');
    vi.useFakeTimers();
    vi.mocked(postDeposit).mockClear();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });

    render(<DepositPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.getByTestId('deposit-simulation-context').textContent).toMatch(
      /no real money moves/i,
    );
    expect(screen.queryByText(/Step 2/i)).toBeNull();
    expect(screen.getByLabelText('Simulated deposit amount')).toBeTruthy();

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      await Promise.resolve();
    });
    expect(postDeposit).not.toHaveBeenCalled();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1600);
    });
    // HOME-EXPERIENCE-001 T2: the approved receipt headline replaces "Simulated deposit recorded".
    expect(screen.getByTestId('deposit-confirmed').textContent).toBe(
      'You added $5.00 to your simulated balance',
    );
    expect(
      screen
        .getByRole('link', { name: 'Continue to simulated withdrawal' })
        .getAttribute('href'),
    ).toBe('/withdraw');
  });
});

describe('DepositPage tx review seam (MC-S2-021)', () => {
  function stubApprovedLocalDev() {
    vi.unstubAllEnvs();
    delete process.env.CI;
    process.env.NODE_ENV = 'development';
    process.env.NEXT_PUBLIC_APP_ENV = 'dev';
  }

  test('FX error without review params: confirm disabled, no banner', async () => {
    stubApprovedLocalDev();
    vi.useFakeTimers();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry: vi.fn(),
    });
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);

    render(<DepositPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.queryByTestId('deposit-tx-review-simulator-banner')).toBeNull();
    const confirm = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(true);
  });

  test('FX error + txReviewBypassFx=1: confirm enabled, banner visible, preview stays unavailable (no fake $)', async () => {
    stubApprovedLocalDev();
    vi.useFakeTimers();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry: vi.fn(),
    });
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams(`${TX_REVIEW_BYPASS_FX_PARAM}=1`) as ReturnType<typeof useSearchParams>,
    );

    render(<DepositPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.getByTestId('deposit-tx-review-simulator-banner')).toBeTruthy();
    const preview = screen.getByTestId('deposit-conversion-preview');
    expect(preview.textContent).toContain(CONVERSION_PREVIEW_UNAVAILABLE_PLACEHOLDER);
    expect(preview.textContent).not.toMatch(/FX Preview:\s*\$/);

    const confirm = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(confirm.disabled).toBe(false);
  });
});

describe('DepositPage local stub deposit review hints (MC-S2-022)', () => {
  function stubLocalSimulationSeamEnabled() {
    vi.unstubAllEnvs();
    delete process.env.CI;
    process.env.NODE_ENV = 'development';
    process.env.NEXT_PUBLIC_APP_ENV = 'dev';
    process.env.NEXT_PUBLIC_AUTH_MODE = 'magic';
    process.env.NEXT_PUBLIC_FX_MODE = 'coingecko';
  }

  test('postDeposit failure shows dev-only hint block when local simulation seam enabled', async () => {
    stubLocalSimulationSeamEnabled();
    vi.useRealTimers();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });
    vi.mocked(postDeposit).mockRejectedValue(new Error('intentional_test_failure'));

    render(<DepositPage />);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('deposit-failed-state')).toBeTruthy();
    });

    expect(screen.getByTestId('deposit-local-stub-failure-hints')).toBeTruthy();
    expect(screen.getByText(/Local review only/i)).toBeTruthy();
    expect(screen.getByText(/Stub deposit routes need stub mode/i)).toBeTruthy();
    expect(screen.queryByText(/intentional_test_failure/)).toBeNull();
    expect(screen.getByText(/Deposit failed/i)).toBeTruthy();
    expect(screen.getByTestId('deposit-failed-state').getAttribute('description')).toBe(
      'Your deposit could not be processed. Please try again.',
    );
  });

  test('postDeposit failure hides hint block when NODE_ENV=test (CI-style)', async () => {
    vi.unstubAllEnvs();
    delete process.env.CI;
    process.env.NODE_ENV = 'test';
    process.env.NEXT_PUBLIC_APP_ENV = 'dev';
    process.env.NEXT_PUBLIC_AUTH_MODE = 'magic';
    process.env.NEXT_PUBLIC_FX_MODE = 'coingecko';

    vi.useRealTimers();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });
    vi.mocked(postDeposit).mockRejectedValue(new Error('intentional_test_failure'));

    render(<DepositPage />);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('deposit-failed-state')).toBeTruthy();
    });

    expect(screen.queryByTestId('deposit-local-stub-failure-hints')).toBeNull();
    expect(screen.queryByText(/intentional_test_failure/)).toBeNull();
  });

  test('postDeposit failure hides hints when CI=true', async () => {
    stubLocalSimulationSeamEnabled();
    process.env.CI = 'true';

    vi.useRealTimers();
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });
    vi.mocked(postDeposit).mockRejectedValue(new Error('intentional_test_failure'));

    render(<DepositPage />);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 400));
    });

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    });

    await waitFor(() => {
      expect(screen.getByTestId('deposit-failed-state')).toBeTruthy();
    });

    expect(screen.queryByTestId('deposit-local-stub-failure-hints')).toBeNull();
  });
});

describe('DepositPage CLASS-A-VAL-002 primary and exception conditions', () => {
  function stubSyntheticEnvironment() {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.stubEnv('NEXT_PUBLIC_APP_ENV', 'dev');
  }

  test('uses the daily rate in the simulated preview and never calls the backend deposit contract', async () => {
    stubSyntheticEnvironment();
    vi.mocked(postDeposit).mockClear();
    vi.useFakeTimers();
    stubDailyRate();
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>,
    );
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'error',
      retry: vi.fn(),
    });

    render(<DepositPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.getByTestId('deposit-synthetic-condition').textContent).toMatch(
      /no real money moves/i,
    );
    expect(screen.getByTestId('deposit-synthetic-condition').textContent).toMatch(
      /records only a simulated deposit/i,
    );
    expect(screen.getByTestId('deposit-synthetic-condition').textContent).toMatch(
      /see how the simulated position changes/i,
    );
    expect(screen.getByTestId('deposit-fx-block').textContent).toContain(
      '1 USD = 21.16 ZMW',
    );
    fireEvent.change(screen.getByTestId('deposit-amount'), {
      target: { value: '105.79' },
    });
    expect(screen.getByTestId('deposit-conversion-preview').textContent).toContain('$5.00');
    expect(screen.getByTestId('deposit-balance-change').textContent).toMatch(
      /shows ZMW 105\.79 as \+\$5\.00/i,
    );
    expect(screen.getByTestId('deposit-balance-change').textContent).not.toMatch(
      /fixture|synthetic|settlement/i,
    );

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Confirm' }));
      await Promise.resolve();
    });
    expect(postDeposit).not.toHaveBeenCalled();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1600);
    });
    // HOME-EXPERIENCE-001 T2: receipt rows carry the amount and the no-real-money boundary.
    expect(screen.getByTestId('deposit-confirmation-region').textContent).toMatch(
      /Real money movedNone/,
    );
    expect(screen.getByTestId('deposit-confirmation-region').textContent).toMatch(
      /You added \$5\.00 to your simulated balance/,
    );
    expect(screen.getByTestId('deposit-confirmation-region').textContent).toMatch(
      /Shown as\+\$5\.00/,
    );
    expect(
      screen.getByRole('link', { name: 'Continue to simulated withdrawal' }),
    ).toBeTruthy();
  });

  test('forces unavailable data to remain blocked as the secondary scenario', async () => {
    stubSyntheticEnvironment();
    vi.useFakeTimers();
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams(
        'journey=class-a-val-002&scenario=unavailable-data',
      ) as ReturnType<typeof useSearchParams>,
    );
    vi.mocked(useLatestFx).mockReturnValue({
      status: 'success',
      data: { pair: 'USDZMW', rate: 20, ts: 1 },
      retry: vi.fn(),
    });

    render(<DepositPage />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(350);
    });

    expect(screen.getByTestId('deposit-market-data-continuity')).toBeTruthy();
    expect(screen.queryByTestId('deposit-synthetic-condition')).toBeNull();
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(
      true,
    );
    expect(
      screen.getByRole('link', { name: 'Return to the simulated deposit' }),
    ).toBeTruthy();
  });
});


describe('D-132 selected simulation deposit currency', () => {
  test.each([
    ['journey=class-a-val-002', '1'],
    ['journey=class-a-val-002', '6'],
    ['', '1'],
  ])('rejects a zero-USD simulated deposit (%s, %s NGN) and recovers after correction', async (query, input) => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.useFakeTimers();
    if (query) stubDailyRate();
    vi.mocked(postDeposit).mockClear();
    localStorage.setItem('hedgr.simulation.display-currency', 'NGN');
    localStorage.setItem('hedgr.market', 'NG');
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(query) as ReturnType<typeof useSearchParams>);
    vi.mocked(useLatestFx).mockReturnValue({ status: 'success', data: { pair: 'USDNGN', rate: 1500, ts: 1 }, retry: vi.fn() });
    render(<DepositPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    const amount = screen.getByLabelText('Simulated deposit amount');
    expect(screen.getByText('Amount to simulate (NGN)')).toBeTruthy();
    fireEvent.change(amount, { target: { value: input } });
    const button = screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(amount.getAttribute('aria-invalid')).toBe('true');
    expect(amount.getAttribute('aria-describedby')).toBe(screen.getByRole('alert').id);
    expect(screen.getByRole('alert').textContent).toBe('Enter an amount that rounds to at least $0.01 in this simulation.');
    expect(screen.getByTestId('deposit-conversion-preview').textContent).toContain('+$0.00');
    expect(screen.queryByText('Confirming adds this amount to the simulated balance.')).toBeNull();
    await act(async () => {
      fireEvent.click(button);
      await vi.advanceTimersByTimeAsync(1600);
    });
    expect(depositStateMocks.append).not.toHaveBeenCalled();
    expect(depositStateMocks.confirm).not.toHaveBeenCalled();
    expect(postDeposit).not.toHaveBeenCalled();
    expect(screen.queryByTestId('deposit-confirmation-region')).toBeNull();

    fireEvent.change(amount, { target: { value: '8' } });
    expect(button.disabled).toBe(false);
    expect(amount.getAttribute('aria-invalid')).toBe('false');
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByTestId('deposit-conversion-preview').textContent).toContain('+$0.01');
    await act(async () => {
      fireEvent.click(button);
      await vi.advanceTimersByTimeAsync(1600);
    });
    expect(depositStateMocks.append).toHaveBeenCalledTimes(1);
    expect(depositStateMocks.append).toHaveBeenCalledWith(expect.objectContaining({ amount_usd: 0.01 }));
    expect(depositStateMocks.confirm).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('deposit-confirmation-region').textContent).toContain('You added $0.01 to your simulated balance');
  });

  test('does not apply the simulated zero-USD guard to a non-simulated route', async () => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'magic');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'live');
    vi.useFakeTimers();
    localStorage.setItem('hedgr.market', 'NG');
    vi.mocked(useLatestFx).mockReturnValue({ status: 'success', data: { pair: 'USDNGN', rate: 1500, ts: 1 }, retry: vi.fn() });
    render(<DepositPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    fireEvent.change(screen.getByLabelText('Deposit amount'), { target: { value: '1' } });
    expect(screen.queryByRole('alert')).toBeNull();
    expect((screen.getByRole('button', { name: 'Confirm' }) as HTMLButtonElement).disabled).toBe(false);
    expect(screen.getByTestId('deposit-conversion-preview').textContent).toContain('$0.00');
  });

  test.each([
    ['ZMW', '21.16', '135', 6.38, 134.99],
    ['KES', '130.18', '650', 4.99, 105.58],
    ['NGN', '1,366.17', '7500', 5.49, 116.16],
    ['GHS', '11.89', '75', 6.31, 133.50],
    ['PHP', '64.13', '280', 4.37, 92.46],
    ['ZMW', '21.16', '1', 0.05, 1.06],
    ['KES', '130.18', '1', 0.01, 0.21],
    ['GHS', '11.89', '1', 0.08, 1.69],
    ['PHP', '64.13', '1', 0.02, 0.42],
    ['KES', '130.18', '100', 0.77, 16.29],
    ['NGN', '1,366.17', '100', 0.07, 1.48],
    ['PHP', '64.13', '100', 1.56, 33.01],
    ['invalid', '21.16', '135', 6.38, 134.99],
  ])('%s input %s: preview and confirmation share rounded USD and valid ZMW ledger fields', async (currency, rate, input, usd, zmw) => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.useFakeTimers();
    stubDailyRate();
    vi.mocked(postDeposit).mockClear();
    localStorage.setItem('hedgr.simulation.display-currency', currency);
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>,
    );
    vi.mocked(useLatestFx).mockReturnValue({ status: 'error', retry: vi.fn() });
    render(<DepositPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    const code = currency === 'invalid' ? 'ZMW' : currency;
    expect(screen.getByTestId('deposit-fx-block').textContent).toContain(`1 USD = ${rate} ${code}`);
    fireEvent.change(screen.getByTestId('deposit-amount'), { target: { value: input } });
    expect(screen.getByTestId('deposit-balance-change').textContent).toContain(`shows ${code} ${Number(input).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} as +$${usd.toFixed(2)}`);
    expect(depositStateMocks.append).not.toHaveBeenCalled();
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    expect(postDeposit).not.toHaveBeenCalled();
    expect(depositStateMocks.append).toHaveBeenCalledTimes(1);
    expect(depositStateMocks.append).toHaveBeenCalledWith(expect.objectContaining({
      type: 'deposit', amount_usd: usd, amount_zmw: zmw, fx_rate: 21.15759,
    }));
    await act(async () => { await vi.advanceTimersByTimeAsync(1600); });
    expect(screen.getByTestId('deposit-confirmation-region').textContent).toContain(`You added $${usd.toFixed(2)} to your simulated balance`);
  });

  test.each([
    ['', 'mock', 'stub'],
    ['journey=class-a-val-002', 'magic', 'live'],
  ])('does not localise an ineligible route (%s, %s, %s)', async (query, auth, fxMode) => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', auth);
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', fxMode);
    vi.useFakeTimers();
    localStorage.setItem('hedgr.simulation.display-currency', 'KES');
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(query) as ReturnType<typeof useSearchParams>);
    vi.mocked(useLatestFx).mockReturnValue({ status: 'success', data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: vi.fn() });
    render(<DepositPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    expect(screen.queryByTestId('deposit-synthetic-condition')).toBeNull();
    expect(screen.getByLabelText(/Amount.*\(ZMW\)/)).toBeTruthy();
    expect(screen.getByTestId('deposit-conversion-preview').textContent).toContain('$5.00');
  });
});

describe('§359 synthetic ZMW normalization at the daily rate', () => {
  function stubJourney(currency: string) {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.useFakeTimers();
    const fetch = stubDailyRate();
    vi.mocked(postDeposit).mockClear();
    localStorage.setItem('hedgr.simulation.display-currency', currency);
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams('journey=class-a-val-002') as ReturnType<typeof useSearchParams>,
    );
    vi.mocked(useLatestFx).mockReturnValue({ status: 'error', retry: vi.fn() });
    return fetch;
  }

  test('normalizes new synthetic ZMW deposit rows at the daily rate without changing the live API boundary', async () => {
    const oldRow = {
      txn_ref: 'old-20-row', type: 'deposit' as const, status: 'settled' as const,
      amount_zmw: 100, amount_usd: 5, fx_rate: 20, created_at: 1, updated_at: 1,
    };
    useLedgerStore.getState().append(oldRow);
    const oldBefore = JSON.stringify(useLedgerStore.getState().getByTxnRef('old-20-row'));
    depositStateMocks.append.mockClear();
    const fetchSpy = stubJourney('ZMW');
    render(<DepositPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    expect(screen.getByTestId('deposit-fx-block').textContent).toContain('1 USD = 21.16 ZMW');
    fireEvent.change(screen.getByTestId('deposit-amount'), { target: { value: '105.79' } });
    expect(screen.getByTestId('deposit-balance-change').textContent).toContain('shows ZMW 105.79 as +$5.00');
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    expect(depositStateMocks.append).toHaveBeenCalledTimes(1);
    expect(depositStateMocks.append).toHaveBeenCalledWith(expect.objectContaining({
      type: 'deposit', amount_usd: 5, amount_zmw: 105.79, fx_rate: 21.15759,
    }));
    expect(postDeposit).not.toHaveBeenCalled();
    expect(fetchSpy).toHaveBeenCalledExactlyOnceWith('/api/live-rate', expect.objectContaining({ credentials: 'omit' }));
    await act(async () => { await vi.advanceTimersByTimeAsync(1600); });
    expect(screen.getByTestId('deposit-confirmation-region').textContent).toContain('You added $5.00 to your simulated balance');
    // The seeded old row stays byte-identical.
    expect(JSON.stringify(useLedgerStore.getState().getByTxnRef('old-20-row'))).toBe(oldBefore);
    // Live/API boundary unchanged.
    expect(getFixedRate('ZMW')).toBe(20);
    expect(FX_RATE_ZMW_PER_USD_DEFAULT).toBe(20);
  });

  test('default non-journey simulated deposit keeps its backend 20 rate (boundary control)', async () => {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'fixed');
    vi.useFakeTimers();
    vi.mocked(postDeposit).mockClear();
    vi.mocked(useLatestFx).mockReturnValue({ status: 'success', data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: vi.fn() });
    render(<DepositPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    expect(depositStateMocks.append).toHaveBeenCalledWith(expect.objectContaining({
      amount_usd: 5, amount_zmw: 100, fx_rate: 20,
    }));
    expect(postDeposit).not.toHaveBeenCalled();
  });

  test.each([
    ['KES', '130.18', '650.92'],
    ['NGN', '1,366.17', '6830.87'],
    ['GHS', '11.89', '59.46'],
    ['PHP', '64.13', '320.67'],
  ])('normalizes non-ZMW synthetic deposit ZMW legs from the same response (%s)', async (currency, rate, input) => {
    stubJourney(currency);
    render(<DepositPage />);
    await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    expect(screen.getByTestId('deposit-fx-block').textContent).toContain(`1 USD = ${rate} ${currency}`);
    expect(screen.getByText(`Amount to simulate (${currency})`)).toBeTruthy();
    fireEvent.change(screen.getByTestId('deposit-amount'), { target: { value: input } });
    expect(screen.getByTestId('deposit-balance-change').textContent).toContain(`shows ${currency} ${Number(input).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} as +$5.00`);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Confirm' })); });
    expect(depositStateMocks.append).toHaveBeenCalledTimes(1);
    expect(depositStateMocks.append).toHaveBeenCalledWith(expect.objectContaining({
      type: 'deposit', amount_usd: 5, amount_zmw: 105.79, fx_rate: 21.15759,
    }));
    expect(postDeposit).not.toHaveBeenCalled();
  });
});

// RELEASE-GATE-FIX-003: successful/loading/error FX cannot escape the scenario panel.
describe('RELEASE-GATE-FIX-003 continuity', () => {
  test.each(['loading', 'success', 'error'] as const)('scenario %s FX stays on locked panel', async (status) => {
    vi.useFakeTimers(); vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock'); vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams('journey=class-a-val-002&scenario=unavailable-data') as ReturnType<typeof useSearchParams>);
    vi.mocked(useLatestFx).mockReturnValue({ status, data: { pair: 'USDZMW', rate: 20, ts: 1 }, retry: vi.fn() });
    render(<DepositPage />); await act(async () => { await vi.advanceTimersByTimeAsync(350); });
    expect(screen.getByTestId('deposit-market-data-continuity').textContent).toContain("The example rate didn't load. This simulation uses a fixed example rate, not market data.");
    expect(screen.queryByTestId('deposit-fx-block')).toBeNull();
  });
});
