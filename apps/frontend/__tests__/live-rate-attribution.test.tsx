// @vitest-environment jsdom
import React from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { CurrencyInsight } from '../app/(app)/dashboard/CurrencyInsight';

import { RateAttribution } from '../app/(app)/dashboard/RateAttribution';
import { resolveReferenceRate } from '../lib/live-rate/reference-rate';
import { REFERENCE_RATE_NOW, REFERENCE_RATE_RESPONSE } from '../tests-e2e/helpers/reference-rate';

(globalThis as typeof globalThis & { React: typeof React }).React = React;
const props = { usdAmount: 300, currency: 'ZMW' as const, ready: true };
const now = REFERENCE_RATE_NOW.getTime();
const fresh = REFERENCE_RATE_RESPONSE;
const unavailable = { rates: null, asOf: null, available: false };
const disclosure = 'The daily rate shown on Home is used for the figures in this simulation. Rates By Exchange Rate API.';
const originalShowModal = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal');
let readRoute: ReturnType<typeof vi.fn<typeof fetch>>;

let useReferenceRate: typeof import('../lib/live-rate/useReferenceRate').useReferenceRate;

beforeEach(async () => {
  vi.resetModules();
  ({ useReferenceRate } = await import('../lib/live-rate/useReferenceRate'));
  localStorage.clear(); sessionStorage.clear();
  vi.spyOn(Date, 'now').mockReturnValue(now);
  readRoute = vi.fn<typeof fetch>(async resource => {
    if (resource !== '/api/live-rate') throw new Error('Unexpected request in the rate attribution test');
    return Response.json(fresh);
  });
  vi.stubGlobal('fetch', readRoute);
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value(this: HTMLDialogElement) { this.open = true; } });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
  if (originalShowModal) Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShowModal);
  else Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal');
});

function Home({ enabled }: { enabled: boolean }) {
  const { rate } = useReferenceRate('home', enabled);
  return <main>
    <CurrencyInsight {...props} referenceRate={rate} />
    <details data-testid="dashboard-disclosures">
      <summary>Important disclosures</summary>
      <div><p>Existing disclosure</p>{rate.mode !== 'unavailable' ? <RateAttribution /> : null}</div>
    </details>
  </main>;
}

function home(enabled = true) {
  render(<Home enabled={enabled} />);
  const disclosures = screen.getByTestId('dashboard-disclosures') as HTMLDetailsElement;
  expect(disclosures.open).toBe(false);
  expect(disclosures.textContent).toBe('Important disclosuresExisting disclosure');
  return disclosures;
}

function openSheet() {
  fireEvent.click(screen.getByRole('button', { name: 'Currency context' }));
}

describe('JOURNEY-REVIEW-001 item 3 (d2) disclosure and co-presence', () => {
  test('success mounts exact attribution in the collapsed accordion, with the exact safe link', async () => {
    const disclosures = home();
    await screen.findByRole('button', { name: 'Currency context' });
    openSheet();
    expect(screen.getByText('Daily rate', { selector: 'dt', exact: true })).toBeDefined();
    expect(disclosures.open).toBe(false);
    expect(disclosures.textContent).toBe('Important disclosuresExisting disclosure' + disclosure);
    const link = within(disclosures).getByText('Rates By Exchange Rate API', { exact: true });
    expect(link.tagName).toBe('A');
    expect(link.getAttribute('href')).toBe('https://www.exchangerate-api.com');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    expect(readRoute).toHaveBeenCalledExactlyOnceWith('/api/live-rate', expect.objectContaining({ credentials: 'omit' }));
  });

  const failures: [string, () => Promise<Response>][] = [
    ['network error', async () => { throw new TypeError('offline'); }],
    ['429', async () => new Response(null, { status: 429 })],
    ['timeout', async () => { throw new DOMException('timeout', 'TimeoutError'); }],
    ['out-of-band', async () => Response.json({ ...fresh, rates: { ...fresh.rates, ZMW: 60.01 } })],
    ['stale', async () => Response.json({ ...fresh, asOf: new Date(now - 172_800_000).toISOString() })],
    ['CI unavailable', async () => Response.json(unavailable)],
  ];
  test.each(failures)('%s preserves the closed accordion bytes and adds neither row nor attribution', async (_, response) => {
    readRoute.mockImplementationOnce(response);
    const disclosures = home();
    const preserved = disclosures.outerHTML;
    await act(async () => {});
    expect(readRoute).toHaveBeenCalledTimes(1);
    expect(disclosures.outerHTML).toBe(preserved);
    expect(screen.queryByText('Daily rate', { exact: true })).toBeNull();
    expect(screen.queryByTestId('currency-rate-figure')).toBeNull();
    expect(screen.queryByRole('slider')).toBeNull();
    expect(screen.queryByText('Rates By Exchange Rate API')).toBeNull();
  });

  test('without a mounted attribution neither surface appears and no request starts', async () => {
    home(false);
    await act(async () => {});
    expect(screen.queryByText('Daily rate', { exact: true })).toBeNull();
    expect(screen.queryByText('Rates By Exchange Rate API', { exact: true })).toBeNull();
    expect(readRoute).not.toHaveBeenCalled();
  });

  test('the provider date becomes stale in place and expires after seven days', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const providerTime = Date.parse(fresh.asOf);
    const horizon = 48 * 60 * 60 * 1000;
    const expiry = 7 * 24 * 60 * 60 * 1000;
    vi.spyOn(Date, 'now').mockReturnValue(providerTime + horizon - 1000);
    const disclosures = home();
    await act(async () => {});
    openSheet();
    expect(screen.getByText('As of 4 December 2026. Not a live rate.', { exact: true })).toBeDefined();
    expect(disclosures.querySelector('a')).not.toBeNull();
    vi.spyOn(Date, 'now').mockReturnValue(providerTime + horizon);
    await act(async () => { await vi.advanceTimersByTimeAsync(1000); });
    expect(screen.getByText(/Last known rate\. Not updated since 4 December 2026\./)).toBeDefined();
    expect(screen.getByTestId('currency-rate-figure').textContent).toBe('≈ ZMW 6,347.28');
    expect(disclosures.querySelector('a')).not.toBeNull();
    vi.spyOn(Date, 'now').mockReturnValue(providerTime + expiry);
    await act(async () => { await vi.advanceTimersByTimeAsync(expiry - horizon); });
    const sheet = within(screen.getByRole('dialog', { name: 'Currency context' }));
    expect(sheet.getByText('Last known rate. Not updated since 4 December 2026. Not a live rate.', { exact: true })).toBeDefined();
    expect(sheet.getByTestId('currency-rate-figure').textContent).toBe('≈ ZMW 6,347.28');
    expect(sheet.getByRole('link', { name: 'Rates By Exchange Rate API' }).getAttribute('href')).toBe('https://www.exchangerate-api.com');
    expect(disclosures.querySelector('a')).not.toBeNull();
    expect(screen.queryByText(/Currency comparison unavailable\.|Figures are shown in US dollars only\./)).toBeNull();
    expect(resolveReferenceRate(fresh, Date.now()).mode).toBe('stale');

    vi.spyOn(Date, 'now').mockReturnValue(providerTime + expiry + 1);
    await act(async () => { await vi.advanceTimersByTimeAsync(1); });
    expect(screen.queryByText('Daily rate', { selector: 'dt', exact: true })).toBeNull();
    expect(screen.queryByTestId('currency-rate-figure')).toBeNull();
    expect(disclosures.querySelector('a')).toBeNull();
    expect(readRoute).toHaveBeenCalledTimes(1);
  });
});
