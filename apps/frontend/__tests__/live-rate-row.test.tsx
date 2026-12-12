// @vitest-environment jsdom
import React from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { CurrencyInsight } from '../app/(app)/dashboard/CurrencyInsight';

import { RateAttribution } from '../app/(app)/dashboard/RateAttribution';
import { useReferenceRate } from '../lib/live-rate/useReferenceRate';
import { REFERENCE_RATE_NOW, REFERENCE_RATE_RESPONSE } from '../tests-e2e/helpers/reference-rate';

(globalThis as typeof globalThis & { React: typeof React }).React = React;
const own = { usdAmount: 300, currency: 'ZMW' as const, ready: true };
const calculation = 'These figures use the daily rate from Exchange Rate API, which updates about once a day. Each US dollar amount is converted at that rate. A deposit keeps the rate from the day it was recorded. They are not your account history.';
const originalShowModal = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal');
const originalClose = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'close');
let readRoute: ReturnType<typeof vi.fn<typeof fetch>>;

beforeEach(() => {
  localStorage.clear(); sessionStorage.clear();
  vi.spyOn(Date, 'now').mockReturnValue(REFERENCE_RATE_NOW.getTime());
  readRoute = vi.fn<typeof fetch>(async resource => {
    if (resource !== '/api/live-rate') throw new Error('Unexpected request in the daily-rate row test');
    return Response.json(REFERENCE_RATE_RESPONSE);
  });
  vi.stubGlobal('fetch', readRoute);
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { configurable: true, value(this: HTMLDialogElement) { this.open = true; } });
  Object.defineProperty(HTMLDialogElement.prototype, 'close', { configurable: true, value(this: HTMLDialogElement) { this.open = false; this.dispatchEvent(new Event('close')); } });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
  for (const [key, descriptor] of [['showModal', originalShowModal], ['close', originalClose]] as const) {
    if (descriptor) Object.defineProperty(HTMLDialogElement.prototype, key, descriptor);
    else Reflect.deleteProperty(HTMLDialogElement.prototype, key);
  }
});

function openSheet() {
  fireEvent.click(screen.getByRole('button', { name: 'Currency context' }));
  return within(screen.getByRole('dialog'));
}

function OwnHome() {
  const { rate } = useReferenceRate('home', true);
  return <main>
    <CurrencyInsight {...own} referenceRate={rate} />
    <details data-testid="dashboard-disclosures">
      <summary>Important disclosures</summary>
      {rate.mode !== 'unavailable' ? <RateAttribution /> : null}
    </details>
  </main>;
}

describe('JOURNEY-REVIEW-001 item 3 (d) Daily rate row', () => {
  test('the locked calculation is available with a dated rate and makes no request on its own', async () => {
    render(<CurrencyInsight {...own} referenceRate={{ ...REFERENCE_RATE_RESPONSE, mode: 'live', provider: 'ExchangeRate-API' }} />);
    const sheet = openSheet();
    expect(sheet.getByText(calculation, { exact: true })).toBeDefined();
    expect(sheet.getByText('1 USD = 21.16 ZMW', { exact: true })).toBeDefined();
    expect(sheet.getByText('As of 4 December 2026. Not a live rate.', { exact: true })).toBeDefined();
    await act(async () => {});
    expect(readRoute).not.toHaveBeenCalled();
  });

  test('one validated response supplies all three what-if figures and their provenance', async () => {
    render(<OwnHome />);
    await screen.findByRole('button', { name: 'Currency context' });
    const setItem = vi.spyOn(Storage.prototype, 'setItem');
    const sheet = openSheet();
    const label = sheet.getByText('Daily rate', { selector: 'dt', exact: true });
    const row = label.closest('dl')!;
    expect(within(row).getByText('1 USD = 21.16 ZMW', { exact: true })).toBeDefined();
    expect(within(row).getByText('As of 4 December 2026. Not a live rate.', { exact: true })).toBeDefined();
    expect(within(row).getByRole('link', { name: 'Rates By Exchange Rate API' }).getAttribute('href')).toBe('https://www.exchangerate-api.com');
    expect(sheet.getByText('How this is calculated').closest('details')!.querySelector('a')).toBeNull();
    expect(sheet.getByText('Two what-if rates, 10% either side of the daily rate. Not a forecast and not a likely range.', { exact: true })).toBeDefined();
    const slider = sheet.getByRole('slider', { name: 'What if the daily rate moved?' });
    for (const [stop, figure] of [['0', '≈ ZMW 5,712.55'], ['1', '≈ ZMW 6,347.28'], ['2', '≈ ZMW 6,982.00']]) {
      fireEvent.change(slider, { target: { value: stop } });
      expect(sheet.getByTestId('currency-rate-figure').textContent).toBe(figure);
    }
    expect(setItem).not.toHaveBeenCalled();
    fireEvent.click(sheet.getByRole('button', { name: 'Back to Home' }));
    expect(screen.queryByText('Daily rate', { selector: 'dt', exact: true })).toBeNull();
    const disclosures = screen.getByTestId('dashboard-disclosures') as HTMLDetailsElement;
    expect(disclosures.open).toBe(false);
    expect(disclosures.querySelector('a')).not.toBeNull();
    expect(openSheet().getByText('Daily rate', { selector: 'dt', exact: true })).toBeDefined();
    expect(readRoute).toHaveBeenCalledTimes(1);
  });
});
