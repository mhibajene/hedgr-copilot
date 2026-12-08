// @vitest-environment jsdom
import React from 'react';
import { act, cleanup, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import snapshot from './fixtures/reference-rate-snapshot.json';
import { FROZEN_RESEARCH_RATE } from '../lib/live-rate/frozen-research-rate';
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
  expect(within(screen.getByText(/a central-bank rate or a quote/)).getByRole('link', { name: 'Rates By Exchange Rate API' }).getAttribute('href')).toBe('https://www.exchangerate-api.com');
});

test('H4c own Home never renders a fixed example figure or rate', async () => {
  const view = render(<DashboardPage />);
  expect(screen.getByTestId('usd-balance').textContent).toBe('$5.00');
  await screen.findByText(/a central-bank rate or a quote/);
  for (const { code, fixed, rate } of table) {
    act(() => setSimulationDisplayCurrency(code));
    const balance = screen.getByTestId('dashboard-balance').textContent;
    const glance = view.container.querySelector('[data-component="RateLine"]')?.textContent;
    expect.soft(balance, `${code} hero`).not.toContain(`≈ ${code} ${fixed}`);
    expect.soft(glance, `${code} glance`).not.toContain(`1 USD = ${rate} ${code}`);
  }
});

test('H5c frozen research rate matches all five values and the snapshot date', () => {
  expect(FROZEN_RESEARCH_RATE).toEqual({
    mode: 'frozen', provider: 'ExchangeRate-API', rates: snapshot.rates, asOf: asOf.toISOString(),
  });
});

const source = (path: string) => readFileSync(resolve(__dirname, '..', path), 'utf8');

test('H7 own route code supplies only reference rates to its figures', () => {
  const dashboard = source('app/(app)/dashboard/page.tsx');
  const deposit = source('app/(app)/deposit/page.tsx');
  const withdraw = source('app/(app)/withdraw/page.tsx');
  const fixed = /\b(?:getSimulationDisplayRate|formatSimulationDisplayFigure|formatSimulationDisplayEstimate|getSyntheticJourneyRate|ZMW_EXAMPLE_RATES)\b/;
  for (const route of [deposit, withdraw]) expect(route).not.toMatch(fixed);
  const ownHome = dashboard
    .replace('getSimulationDisplayRate, setSimulationDisplayCurrency', 'setSimulationDisplayCurrency')
    .replace("usdAmount={DANIEL_HOME_READ.declaredHolding.amount}\n      currency=\"ZMW\"\n      latestDisplayRate={getSimulationDisplayRate('ZMW')}", '');
  expect(ownHome).not.toMatch(fixed);
  expect(dashboard).toMatch(/<HomeHero[\s\S]*?ownSimulation[\s\S]*?referenceRate=\{referenceRate\}/);
  expect(dashboard).toMatch(/<CurrencyInsight[\s\S]*?referenceRate=\{referenceRate\}/);

  const hero = source('app/(app)/dashboard/HomeHero.tsx');
  expect(hero).toContain('computeOwnFigure(usdAmount, currency, referenceRate)');
  expect(hero).toMatch(/\{ownSimulation \? <>[\s\S]*?<\/> : <>\s*<span data-testid="local-balance-figure">\{formatSimulationDisplayFigure/);

  const insight = source('app/(app)/dashboard/CurrencyInsight.tsx');
  expect(insight).toContain('referenceRate ? computeOwnFigure(usdAmount, currency, referenceRate, delta)');
  expect(insight).toMatch(/const selectedRate = referenceRate\s*\?[\s\S]*?: currency === 'ZMW' \? ZMW_EXAMPLE_RATES/);
});
