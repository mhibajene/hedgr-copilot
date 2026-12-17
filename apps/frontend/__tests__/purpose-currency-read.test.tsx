// @vitest-environment jsdom
import React from 'react';
import { createHash } from 'node:crypto';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import DashboardPage from '../app/(app)/dashboard/page';
import snapshot from './fixtures/reference-rate-snapshot.json';
import { setSimulationDisplayCurrency } from '../lib/state/simulation-display-currency';
import { SIMULATION_INTENT_KEY, setSimulationIntent, type SimulationIntent } from '../lib/state/simulation-intent';
import { useLedgerStore } from '../lib/state/ledger';
import type { ReferenceRate } from '../lib/live-rate/reference-rate';

(globalThis as typeof globalThis & { React: typeof React }).React = React;

const fixture = vi.hoisted(() => ({ pathname: '/dashboard-synthetic-journey', query: 'example=own', rate: null as ReferenceRate | null }));
vi.mock('next/navigation', () => ({
  usePathname: () => fixture.pathname,
  useSearchParams: () => new URLSearchParams(fixture.query),
}));
vi.mock('../lib/live-rate/useReferenceRate', () => ({ useReferenceRate: () => ({ rate: fixture.rate }) }));
vi.mock('../lib/defi', () => ({ defiAdapter: { getNetApy: async () => 0.05 } }));
vi.mock('../lib/policy/usePolicy', () => ({ usePolicy: () => ({ isFeatureEnabled: () => false }) }));
vi.mock('../lib/fx/FxRateContext', () => ({
  useFxRate: () => ({ rate: 20, status: 'ready' }),
  isFxRateAvailable: () => true,
}));

const today = '2026-12-04T12:00:00.000Z';
const earlier = '2026-12-03T12:00:00.000Z';
const sameDay = '2026-12-04T00:00:00.000Z';
const glanceDifferent = "This portion is shown at today's daily rate, compared with the daily rate at your last visit.";
const glanceSame = "This portion is shown at today's daily rate, the same daily rate as at your last visit.";
const dialogFirst = 'You chose a reason for this portion.';
const pairedSame = 'The same $5.00 shows as ZMW 105.79 at the 3 December 2026 rate and at the 4 December 2026 rate, because the two daily rates are the same.';

function rate(asOf = today, zmw = snapshot.rates.ZMW, mode: 'live' | 'stale' | 'frozen' = 'live'): ReferenceRate {
  return { mode, provider: 'ExchangeRate-API', rates: { ...snapshot.rates, ZMW: zmw }, asOf };
}

async function position(status: 'settled' | 'pending' | 'empty' = 'settled') {
  const at = Date.parse(earlier);
  localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: status === 'empty' ? [] : [{
    txn_ref: 'purpose-position', type: 'deposit', status, amount_usd: 5, amount_zmw: 100,
    fx_rate: 20, created_at: at, updated_at: at,
  }] }));
  await act(async () => { await useLedgerStore.persist.rehydrate(); });
}

async function previousVisit(asOf = earlier, zmw = 21) {
  fixture.rate = rate(asOf, zmw);
  vi.setSystemTime(Date.parse(asOf) + 3600_000);
  await act(async () => { render(<DashboardPage />); });
  expect(screen.getByTestId('usd-balance').textContent).toBe('$5.00');
  cleanup();
  fixture.rate = rate();
  vi.setSystemTime(Date.parse(today) + 3600_000);
}

beforeEach(async () => {
  localStorage.clear();
  sessionStorage.clear();
  fixture.pathname = '/dashboard-synthetic-journey';
  fixture.query = 'example=own';
  window.history.replaceState(null, '', fixture.pathname);
  fixture.rate = rate();
  vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
  vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
  vi.stubEnv('NEXT_PUBLIC_APP_ENV', 'prod');
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
    configurable: true,
    value(this: HTMLDialogElement) { this.open = true; },
  });
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(Date.parse(today) + 3600_000);
  setSimulationDisplayCurrency('ZMW');
  await position();
});

afterEach(() => {
  cleanup();
  Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const launcher = () => screen.getByRole('button', { name: 'Currency context', exact: true });

function openDialog() {
  fireEvent.click(launcher());
  return screen.getByRole('dialog', { name: 'Currency context' });
}

function meaning(dialog: HTMLElement) {
  const heading = within(dialog).getByRole('heading', { name: 'What this means' });
  return Array.from(heading.parentElement!.querySelectorAll('p'), sentence => sentence.textContent);
}

test.each(['reserve', 'purchase'] as const)('R1 %s renders the shared read directly under the daily rate and first in the dialog', async intent => {
  await previousVisit();
  setSimulationIntent(intent);
  const view = render(<DashboardPage />);
  const line = view.container.querySelector('[data-component="RateLine"]');
  expect(line?.nextElementSibling?.textContent).toBe(glanceDifferent);
  expect(line?.nextElementSibling?.tagName).toBe('P');
  expect(line?.nextElementSibling?.getAttribute('aria-live')).toBeNull();
  expect(launcher().getAttribute('aria-describedby')).toBe('currency-context-description');
  expect(within(launcher()).queryByText(glanceDifferent)).toBeNull();
  expect(meaning(openDialog())).toEqual([
    dialogFirst, 'Daily rate on 3 December 2026', 'Daily rate on 4 December 2026',
    "The same $5.00 shows as ZMW 105.00 at the 3 December 2026 rate and ZMW 105.79 at the 4 December 2026 rate. The US dollar amount hasn't changed; only the rate has.",
  ]);
});

test.each([
  { label: 'exactly equal', prior: 21.15759, glance: glanceSame, paired: pairedSame },
  {
    label: 'distinct but round alike', prior: 21.15758, glance: glanceDifferent,
    paired: "The same $5.00 shows as ZMW 105.79 at the 3 December 2026 rate and ZMW 105.79 at the 4 December 2026 rate. The US dollar amount hasn't changed; only the rate has.",
  },
])('R1 uses stored ZMW rates when they are $label and ignores the slider stop', async ({ prior, glance, paired }) => {
  await previousVisit(earlier, prior);
  setSimulationIntent('purchase');
  const view = render(<DashboardPage />);
  const dialog = openDialog();
  const slider = within(dialog).getByRole('slider', { name: 'What if the daily rate moved?' });
  expect(slider.getAttribute('aria-valuetext')).toBe('Example rate: 1 USD = 21.16 ZMW.');
  const expected = [dialogFirst, 'Daily rate on 3 December 2026', 'Daily rate on 4 December 2026', paired];
  expect.soft(meaning(dialog)).toEqual(expected);
  fireEvent.change(slider, { target: { value: '2' } });
  expect(slider.getAttribute('aria-valuetext')).toBe('10% higher: 1 USD = 23.27 ZMW.');
  expect(meaning(dialog)).toEqual(expected);
  expect(screen.getByText(glance, { exact: true })).toBeDefined();
  expect(dialog.textContent?.split('Not a live rate')).toHaveLength(2);
  expect(view.container.querySelector('[data-component="RateLine"]')?.textContent?.split('Not a live rate')).toHaveLength(2);
});

test('R1 follows local and cross-tab intent updates in the open dialog without moving focus', async () => {
  await previousVisit();
  render(<DashboardPage />);
  const dialog = openDialog();
  const slider = within(dialog).getByRole('slider');
  slider.focus();
  expect(meaning(dialog)).not.toContain(dialogFirst);
  act(() => setSimulationIntent('reserve'));
  expect.soft(meaning(dialog)[0]).toBe(dialogFirst);
  expect.soft(screen.queryByText(glanceDifferent)).not.toBeNull();
  act(() => {
    localStorage.setItem(SIMULATION_INTENT_KEY, 'purchase');
    window.dispatchEvent(new StorageEvent('storage', { key: SIMULATION_INTENT_KEY, newValue: 'purchase' }));
  });
  expect.soft(meaning(dialog)[0]).toBe(dialogFirst);
  act(() => {
    localStorage.removeItem(SIMULATION_INTENT_KEY);
    window.dispatchEvent(new StorageEvent('storage', { key: SIMULATION_INTENT_KEY, newValue: null }));
  });
  expect(meaning(dialog)).not.toContain(dialogFirst);
  expect(screen.queryByText(glanceDifferent)).toBeNull();
  expect(document.activeElement).toBe(slider);
  expect(dialog.open).toBe(true);
});

type Fence = {
  label: string;
  intent?: SimulationIntent;
  prior?: 'none' | 'same date' | 'future date' | 'mismatch';
  mode?: 'stale' | 'frozen' | 'failed';
  currency?: 'KES';
  status?: 'empty' | 'pending';
  route?: 'daniel' | 'sarah' | 'default' | 'live';
};

const fences: Fence[] = [
  { label: 'nothing chosen', intent: null },
  { label: 'Skip', intent: 'skip' },
  { label: 'no prior visit', prior: 'none' },
  { label: 'prior visit at the same daily rate date', prior: 'same date' },
  { label: 'prior visit with a newer daily rate date', prior: 'future date' },
  { label: 'prior rate not linked to the last visit', prior: 'mismatch' },
  { label: 'stale daily rate', mode: 'stale' },
  { label: 'frozen research', mode: 'frozen' },
  { label: 'unavailable daily rate', mode: 'failed' },
  { label: 'empty position', status: 'empty' },
  { label: 'pending position', status: 'pending' },
  { label: 'non-ZMW', currency: 'KES' },
  { label: 'Daniel', route: 'daniel' },
  { label: 'Sarah', route: 'sarah' },
  { label: 'default Home', route: 'default' },
  { label: 'live Home', route: 'live' },
];

const baseDomHashes: Record<string, string> = {
  "nothing chosen": "72583e07fcc6d7f0cce911e55a9419fd8f5924234fab4e9cb417a2113391bbf9",
  "Skip": "5a6ee44d6feaf83ddbb53972edde2e10e9813cb8fa18c5f87e8ec2de54752651",
  "no prior visit": "15a57324504e9af12ff5da0c6b3a8bbcdc898d77d5e68a417985238edb5a578e",
  "prior visit at the same daily rate date": "b7569fcf65dfb649dae9ff5da9e3bf1e59d70961bb7b6acb8febb386de81835c",
  "prior visit with a newer daily rate date": "b7569fcf65dfb649dae9ff5da9e3bf1e59d70961bb7b6acb8febb386de81835c",
  "prior rate not linked to the last visit": "b7569fcf65dfb649dae9ff5da9e3bf1e59d70961bb7b6acb8febb386de81835c",
  "stale daily rate": "a2b8ada13ee3739bd64f7e5bfb925a19ac1f9f0eebc5e82451532107db7cf9e4",
  "frozen research": "ecc57afae2e1fa945bbf07b1da4c5a1bb77a39b760b5f326c58e631951ce9ff6",
  "unavailable daily rate": "30cd3ea2935229c549996993a92d79b2379f50ef8d9d4512ad4c641f024608a9",
  "empty position": "6b74b39c1e75ba9a9a54a05ef898cd10af7ef1c7ad04aeab580b2bd9e8b9b622",
  "pending position": "b955ef551ed1e8b8d6587ffc4bcc7f84fec8b1ca3b4932edb34cc5b162f3d24c",
  "non-ZMW": "11ea56a96c74967445627fb59f1f90b433eb2e5b23c8961e6aa4cca8eb942d47",
  "Daniel": "1930029445a1e730f6a4b95266708e9efb699cf145d186d8caca399cebdbd306",
  "Sarah": "fad6d98af7726dce78e7ccdbb7c49295977c4cce2243b235aeacef036900a870",
  "default Home": "09bc1ce6e5d3ef4b49adc6fab2e3ec93b7ded9440f38400ce9fbb41edd4bf45f",
  "live Home": "3fa5ad0c746886e27617cdf7c24fe8de206d125be4b0d38c5bac8d667d9bc13d"
};

test.each(fences)('R1 preserves the fetched-main DOM bytes for $label', async fence => {
  if (fence.prior !== 'none') {
    const asOf = fence.prior === 'same date' ? sameDay : fence.prior === 'future date' ? '2026-12-05T12:00:00.000Z' : earlier;
    await previousVisit(asOf);
  }
  if (fence.prior === 'mismatch') localStorage.setItem('hedgr:last-home-visit', String(Date.parse(earlier)));
  if (fence.mode) fixture.rate = fence.mode === 'failed' ? { mode: 'unavailable', reason: 'failed' } : rate(earlier, 21, fence.mode);
  if (fence.currency) setSimulationDisplayCurrency(fence.currency);
  if (fence.status) await position(fence.status);
  if (fence.route === 'daniel' || fence.route === 'sarah') fixture.query = `example=${fence.route}`;
  if (fence.route === 'default' || fence.route === 'live') {
    fixture.pathname = '/dashboard';
    fixture.query = '';
    window.history.replaceState(null, '', fixture.pathname);
  }
  if (fence.route === 'live') {
    vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'magic');
    vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'live');
  }
  setSimulationIntent(fence.intent === undefined ? 'reserve' : fence.intent);
  const view = render(<DashboardPage />);
  const closed = view.container.innerHTML;
  const trigger = screen.queryByRole('button', { name: 'Currency context', exact: true });
  if (trigger) fireEvent.click(trigger);
  const open = view.container.innerHTML;
  expect(open).not.toContain(glanceDifferent);
  expect(open).not.toContain(glanceSame);
  expect(open).not.toContain(dialogFirst);
  // Only React's process-dependent ID token is normalised. All rendered nodes,
  // copy, attributes, and the relationship between repeated IDs stay in the digest.
  const ids = new Map<string, number>();
  const html = (closed + '\0' + open).replace(/(?:«r[0-9a-z]+»|:r[0-9a-z]+:)/g, id => {
    if (!ids.has(id)) ids.set(id, ids.size);
    return `react-id-${ids.get(id)}`;
  });
  expect(createHash('sha256').update(html).digest('hex')).toBe(baseDomHashes[fence.label]);
});
