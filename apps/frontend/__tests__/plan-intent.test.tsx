// @vitest-environment jsdom
import React from 'react';
import snapshot from './fixtures/reference-rate-snapshot.json';
import { act, cleanup, render, screen, fireEvent, within, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

(globalThis as typeof globalThis & { React: typeof React }).React = React;
vi.mock('next/navigation', () => ({ usePathname: vi.fn(), useSearchParams: vi.fn() }));
vi.mock('../lib/defi', () => ({ defiAdapter: { getNetApy: () => Promise.resolve(0.05) } }));
vi.mock('../lib/policy/usePolicy', () => ({ usePolicy: () => ({ isFeatureEnabled: () => false }) }));
vi.mock('../lib/fx/FxRateContext', () => ({ useFxRate: () => ({ rate: 20, status: 'ready' }), isFxRateAvailable: () => true }));

import { usePathname, useSearchParams } from 'next/navigation';
import { PLAN_INTENT_COPY as copy } from '../lib/copy/plan-intent-copy';
import { SIMULATION_INTENT_KEY } from '../lib/state/simulation-intent';

let DashboardPage: typeof import('../app/(app)/dashboard/page').default;
let PlanningReadCard: typeof import('../app/(app)/dashboard/PlanningReadCard').PlanningReadCard;
let useLedgerStore: typeof import('../lib/state/ledger').useLedgerStore;
let getSimulationIntent: typeof import('../lib/state/simulation-intent').getSimulationIntent;
let setSimulationIntent: typeof import('../lib/state/simulation-intent').setSimulationIntent;

beforeEach(async () => {
  vi.resetModules();
  ({ default: DashboardPage } = await import('../app/(app)/dashboard/page'));
  ({ PlanningReadCard } = await import('../app/(app)/dashboard/PlanningReadCard'));
  ({ useLedgerStore } = await import('../lib/state/ledger'));
  ({ getSimulationIntent, setSimulationIntent } = await import('../lib/state/simulation-intent'));
  vi.stubEnv('NEXT_PUBLIC_AUTH_MODE', 'mock');
  vi.stubEnv('NEXT_PUBLIC_FX_MODE', 'stub');
  vi.stubEnv('NEXT_PUBLIC_APP_ENV', 'prod');
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  localStorage.clear(); sessionStorage.clear(); setSimulationIntent(null);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

async function home(route = '/dashboard-synthetic-journey') {
  const url = new URL(route, 'http://localhost');
  window.history.replaceState(null, '', url.pathname + url.search);
  vi.mocked(usePathname).mockReturnValue(url.pathname);
  vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(url.search) as ReturnType<typeof useSearchParams>);
  await act(async () => { await useLedgerStore.persist.rehydrate(); });
  const view = render(<DashboardPage />);
  await act(async () => { await Promise.resolve(); });
  return view;
}

const reasons = {
  reserve: { answer: 'Something unexpected', why: "Reserve: you'd keep this in view for something unexpected." },
  purchase: { answer: 'A planned purchase', why: "Reserve: you'd keep this in view for something you're planning to buy." },
} as const;
const skipped = 'This portion could be for something unexpected or a planned purchase. A planning view, not money set aside.';
function checkCard() {
  const card = screen.getByTestId('planning-read-card');
  const text = card.textContent!;
  expect(text.split(copy.limits)).toHaveLength(2);
  expect(text).not.toMatch(/\d|[$£€%]|\b(?:USD|ZMW|KES|NGN|GHS|PHP|yield|first|then|before|priority|ready|covered|enough|safe|protected|locked|growth|earnings|returns)\b|your money|emergency fund|will be there/i);
  expect(within(card).queryByRole('switch')).toBeNull();
  expect(within(card).queryByRole('checkbox')).toBeNull();
  expect(text).not.toMatch(/You told us|Nothing has moved/);
  return card;
}
function expectChooser() {
  checkCard();
  expect(screen.getByRole('group', { name: copy.question })).not.toBeNull();
  expect(screen.getAllByRole('radio')).toHaveLength(2);
  expect(screen.getByRole('radio', { name: reasons.reserve.answer, exact: true })).toBe(screen.getAllByRole('radio')[0]);
  expect(screen.getByRole('radio', { name: reasons.purchase.answer, exact: true })).toBe(screen.getAllByRole('radio')[1]);
  for (const removed of ['Reserve', 'A regular cost', 'A payment on a date', 'Regular costs', 'Goals']) {
    expect(screen.queryByRole('radio', { name: removed, exact: true })).toBeNull();
  }
  expect(screen.getByRole('button', { name: copy.answers.skip })).not.toBeNull();
  expect(screen.queryByRole('button', { name: copy.changeAccessibleName })).toBeNull();
  expect(screen.queryByTestId('planning-read-stance')).toBeNull();
  expect(screen.queryByTestId('planning-read-why')).toBeNull();
  expect(document.querySelectorAll('input:checked')).toHaveLength(0);
}

test('PLAN-INTENT-001 fresh chooser has two Reserve reason radios and no echo', () => {
  render(<PlanningReadCard />); expectChooser();
});
for (const [purpose, reason] of Object.entries(reasons)) {
  test(`${purpose}: collapse, exact merged echo/Why, Change clears the remembered answer`, () => {
    render(<PlanningReadCard />);
    fireEvent.click(screen.getByRole('radio', { name: reason.answer, exact: true }));
    const card = checkCard();
    expect(screen.queryByRole('group')).toBeNull();
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    expect(screen.queryByRole('button', { name: copy.answers.skip })).toBeNull();
    expect(screen.getByTestId('planning-read-stance').textContent).toBe(copy.confirmation(reason.answer.toLowerCase()));
    expect(screen.getByTestId('planning-read-stance').textContent).toBe(`You said this portion is meant to support ${reason.answer.toLowerCase()}. A planning view, not money set aside.`);
    expect(screen.getByTestId('planning-read-why').textContent).toBe(reason.why);
    expect(screen.getAllByTestId('planning-read-why')).toHaveLength(1);
    for (const other of Object.values(reasons)) if (other !== reason) expect(screen.queryByText(other.why, { exact: true })).toBeNull();
    for (const sentence of Object.values(copy.sentences)) expect(screen.queryByText(sentence, { exact: true })).toBeNull();
    expect(within(card).queryByRole('list')).toBeNull();
    expect(screen.queryByTestId('planning-read-dated')).toBeNull();
    expect(localStorage.getItem(SIMULATION_INTENT_KEY)).toBe(purpose);
    fireEvent.click(screen.getByRole('button', { name: copy.changeAccessibleName }));
    expectChooser();
    expect(getSimulationIntent()).toBeNull();
    expect(localStorage.getItem(SIMULATION_INTENT_KEY)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: copy.answers.skip }));
    expect(screen.getByTestId('planning-read-stance').textContent).toBe(skipped);
    fireEvent.click(screen.getByRole('button', { name: copy.changeAccessibleName }));
    fireEvent.click(screen.getByRole('radio', { name: reason.answer, exact: true }));
    expect(getSimulationIntent()).toBe(purpose);
  });
}
test('Skip collapses to only the exact skipped line and Change, with no Why or definitions', () => {
  render(<PlanningReadCard />);
  fireEvent.click(screen.getByRole('button', { name: copy.answers.skip }));
  const card = checkCard();
  expect(card.textContent).toBe(skipped + copy.change);
  expect(screen.queryByRole('group')).toBeNull();
  expect(screen.queryByTestId('planning-read-why')).toBeNull();
  expect(screen.queryByTestId('planning-read-dated')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: copy.changeAccessibleName })); expectChooser();
});
test('device storage hydrates valid answers, ignores malformed values and retains a blocked-store fallback', () => {
  localStorage.setItem(SIMULATION_INTENT_KEY, 'purchase');
  const view = render(<PlanningReadCard />);
  expect(screen.getByTestId('planning-read-stance').textContent).toBe(copy.confirmation(reasons.purchase.answer.toLowerCase()));
  view.unmount(); localStorage.setItem(SIMULATION_INTENT_KEY, 'malformed'); render(<PlanningReadCard />); expectChooser();
  const write = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked fixture'); });
  fireEvent.click(screen.getByRole('radio', { name: reasons.reserve.answer, exact: true }));
  expect(getSimulationIntent()).toBe('reserve');
  fireEvent.click(screen.getByRole('button', { name: copy.changeAccessibleName })); expectChooser();
  write.mockRestore();
});
test('choice changes only intent; Restart cancel retains it and accepted Restart clears it', async () => {
  await home();
  const hero = screen.getByTestId('dashboard-balance').outerHTML;
  const activity = screen.getByTestId('dashboard-position-line').outerHTML;
  fireEvent.click(screen.getByRole('radio', { name: reasons.purchase.answer, exact: true }));
  expect(screen.getByTestId('dashboard-balance').outerHTML).toBe(hero);
  expect(screen.getByTestId('dashboard-position-line').outerHTML).toBe(activity);
  cleanup();
  const now = Date.now();
  localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [{ txn_ref:'intent-reset', type:'deposit', status:'settled', amount_zmw:100, amount_usd:5, fx_rate:20, created_at:now, updated_at:now }] }));
  await home();
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
  fireEvent.click(screen.getByRole('button', { name: 'Restart simulated journey' }));
  expect(getSimulationIntent()).toBe('purchase');
  confirm.mockReturnValue(true);
  fireEvent.click(screen.getByRole('button', { name: 'Restart simulated journey' }));
  expectChooser(); expect(localStorage.getItem(SIMULATION_INTENT_KEY)).toBeNull();
});
test('eligible reset URL clears intent, while Sarah and Daniel neither render nor clear it', async () => {
  setSimulationIntent('reserve');
  await home('/dashboard?reset=1');
  expect(getSimulationIntent()).toBe('reserve'); cleanup();
  for (const example of ['sarah','daniel']) {
    await home(`/dashboard-synthetic-journey?example=${example}`);
    expect(screen.queryByTestId('planning-read-card')).toBeNull(); expect(getSimulationIntent()).toBe('reserve'); cleanup();
  }
  await home('/dashboard-synthetic-journey?reset=1');
  expectChooser(); expect(getSimulationIntent()).toBeNull();
});
for (const route of ['/dashboard', '/dashboard?example=own', '/dashboard-synthetic-journey?example=sarah', '/dashboard-synthetic-journey?example=daniel', '/dashboard?journey=class-a-val-002&example=sarah', '/dashboard?journey=class-a-val-002&example=daniel']) {
  test(`no card on ${route}`, async () => { await home(route); expect(screen.queryByTestId('planning-read-card')).toBeNull(); });
}
test('the existing journey parameter also gates own simulation', async () => {
  await home('/dashboard?journey=class-a-val-002&example=own'); expectChooser();
});
test('locked copy is exact and includes no removed confirmation variant', () => {
  expect(copy.change).toBe('Change');
  expect(copy.question).toBe('What is this portion meant to support?');
  expect(copy.answers).toEqual({ reserve: reasons.reserve.answer, purchase: reasons.purchase.answer, skip: 'Skip for now' });
  expect(copy.labels).toEqual({ reserve: 'Reserve', purchase: 'Reserve' });
  expect(copy.skipped).toBe(skipped);
  expect(copy).not.toHaveProperty('dated');
  expect(copy.why).toEqual({ reserve: reasons.reserve.why, purchase: reasons.purchase.why });
  expect(copy.sentences).toEqual({ reserve: 'For something unexpected.', purchase: "For something you're planning to buy." });
  expect(Object.keys(copy).join(' ')).not.toMatch(/standalone|toggle/i);
});

test('PLAN-INTENT-001 hierarchy keeps movement above intent, currency and disclosures without Home targets', async () => {
  const asOf = new Date(snapshot.time_last_update_unix * 1000);
  vi.spyOn(Date, 'now').mockReturnValue(asOf.getTime() + 60 * 60 * 1000);
  vi.stubGlobal('fetch', vi.fn<typeof fetch>(async (resource) => {
    if (resource !== '/api/live-rate') throw new Error('Unexpected request in the daily-rate test');
    return Response.json({ rates: snapshot.rates, asOf: asOf.toISOString(), available: true });
  }));
  const view = await home();
  const regions = [
    view.container.querySelector('[data-component="HomeHero"]')!,
    screen.getByTestId('dashboard-current-status'),
    screen.getByTestId('dashboard-simulation-utilities'),
    screen.getByTestId('dashboard-position-line'),
    screen.getByTestId('planning-read-card'),
    screen.getByTestId('currency-insight'),
    screen.getByTestId('dashboard-disclosures'),
  ];
  for (let i = 1; i < regions.length; i++) {
    expect(regions[i - 1].compareDocumentPosition(regions[i]) & Node.DOCUMENT_POSITION_FOLLOWING).not.toBe(0);
  }
  expect(screen.queryByTestId('research-planning-targets')).toBeNull();
  const selector = '[data-component="RateLine"]';
  await waitFor(() => expect(view.container.querySelector(selector)?.textContent).toBe(
    'Daily rate: 1 USD = 21.16 ZMW, as of 4 December 2026. Not a live rate, a central-bank rate or a quote you could get. Rates By Exchange Rate API.'
  ));
  const rate = view.container.querySelector(selector)!;
  expect(screen.getByTestId('currency-insight').parentElement!.contains(rate)).toBe(true);
  expect(screen.getByTestId('dashboard-current-status').parentElement!.contains(rate)).toBe(false);
});


test('PLAN-INTENT-001 Change has the locked descriptive accessible name and keeps its visible label', () => {
  setSimulationIntent('reserve');
  render(<PlanningReadCard />);
  const change = screen.getByRole('button', { name: 'Change what this portion is meant to support', exact: true });
  expect(change.textContent).toBe(copy.change);
  fireEvent.click(change);
  expectChooser();
});
for (const reducedMotion of [true, false]) test(`VIS-SCALE-001 confirmed Restart resets the live balance; cancelled Restart retains it (reduced motion ${reducedMotion})`, async () => {
  vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
  let frame: FrameRequestCallback | undefined;
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { frame = callback; return 1; });
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
  localStorage.setItem('hedgr:last-home-visit', '500');
  localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [{ txn_ref: 'live-reset', type: 'deposit', status: 'settled', amount_usd: 500, amount_zmw: 13500, fx_rate: 27, created_at: 1000, updated_at: 1000 }] }));
  await home();
  if (!reducedMotion) await act(async () => { frame!(performance.now() + 2000); });
  const live = screen.getByTestId('dashboard-arrival-announcement');
  expect(live.textContent).toContain('$500.00');
  const before = live.textContent;
  const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
  fireEvent.click(screen.getByRole('button', { name: 'Restart simulated journey', exact: true }));
  expect(live.textContent).toBe(before);
  expect(screen.getByTestId('usd-balance').textContent).toBe('$500.00');
  confirm.mockReturnValue(true);
  fireEvent.click(screen.getByRole('button', { name: 'Restart simulated journey', exact: true }));
  await act(async () => { await Promise.resolve(); });
  expect(live.textContent).toBe('$0.00');
  expect(screen.getByTestId('usd-balance').textContent).toBe('$0.00');
});
