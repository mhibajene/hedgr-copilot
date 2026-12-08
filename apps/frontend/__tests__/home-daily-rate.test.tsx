// @vitest-environment jsdom
import React from 'react';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import snapshot from './fixtures/reference-rate-snapshot.json';
import DashboardPage from '../app/(app)/dashboard/page';
import { useLedgerStore } from '../lib/state/ledger';
import { setSimulationDisplayCurrency } from '../lib/state/simulation-display-currency';

(globalThis as typeof globalThis & { React: typeof React }).React = React;

vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard-synthetic-journey',
  useSearchParams: () => new URLSearchParams('example=own'),
}));
vi.mock('../lib/defi', () => ({ defiAdapter: { getNetApy: async () => 0.05 } }));
vi.mock('../lib/policy/usePolicy', () => ({ usePolicy: () => ({ isFeatureEnabled: () => false }) }));
vi.mock('../lib/fx/FxRateContext', () => ({
  useFxRate: () => ({ rate: 20, status: 'ready' }),
  isFxRateAvailable: () => true,
}));

const table = [
  { code: 'ZMW', fixed: '135.00', rate: '27.00' },
  { code: 'KES', fixed: '650.00', rate: '130.00' },
  { code: 'NGN', fixed: '7,500.00', rate: '1,500.00' },
  { code: 'GHS', fixed: '75.00', rate: '15.00' },
  { code: 'PHP', fixed: '280.00', rate: '56.00' },
] as const;
const asOf = new Date(snapshot.time_last_update_unix * 1000);
const formatAmount = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

beforeEach(async () => {
  localStorage.clear();
  sessionStorage.clear();
  window.history.replaceState(null, '', '/dashboard-synthetic-journey?example=own');
  vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
  vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
  vi.stubEnv('NEXT_PUBLIC_APP_ENV', 'prod');
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(asOf.getTime() + 60 * 60 * 1000);
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.stubGlobal('fetch', vi.fn<typeof fetch>(async (resource) => {
    if (resource !== '/api/live-rate') throw new Error('Unexpected request in the daily-rate test');
    return Response.json({ rates: snapshot.rates, asOf: asOf.toISOString(), available: true });
  }));
  const at = asOf.getTime();
  localStorage.setItem('hedgr:ledger', JSON.stringify({
    version: 2,
    transactions: [{
      txn_ref: 'test-position',
      type: 'deposit',
      status: 'settled',
      amount_usd: 5,
      amount_zmw: 100,
      fx_rate: 20,
      created_at: at,
      updated_at: at,
    }],
  }));
  await act(async () => { await useLedgerStore.persist.rehydrate(); });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test.each(table)('H1 own $code hero uses the recorded daily rate with provenance', async ({ code, fixed }) => {
  setSimulationDisplayCurrency(code);
  render(<DashboardPage />);
  expect(screen.getByTestId('usd-balance').textContent).toBe('$5.00');
  const figure = `≈ ${code} ${formatAmount.format(5 * snapshot.rates[code])}`;
  await waitFor(() => expect(screen.getByTestId('local-balance-figure').textContent).toBe(figure));
  expect(screen.queryByText(`≈ ${code} ${fixed}`, { exact: true })).toBeNull();
  expect(screen.getByTestId('dashboard-balance').textContent).toContain('Shown at the daily rate for 4 December 2026.');
  expect(screen.getByRole('link', { name: 'Rates By Exchange Rate API' }).getAttribute('href')).toBe('https://www.exchangerate-api.com');
});

test('H4c own Home never renders a fixed example figure or rate', async () => {
  const view = render(<DashboardPage />);
  expect(screen.getByTestId('usd-balance').textContent).toBe('$5.00');
  for (const { code, fixed, rate } of table) {
    act(() => setSimulationDisplayCurrency(code));
    const balance = screen.getByTestId('dashboard-balance').textContent;
    const glance = view.container.querySelector('[data-component="RateLine"]')?.textContent;
    expect.soft(balance, `${code} hero`).not.toContain(`≈ ${code} ${fixed}`);
    expect.soft(glance, `${code} glance`).not.toContain(`1 USD = ${rate} ${code}`);
  }
});
