import type { Page } from '@playwright/test';
import snapshot from '../../__tests__/fixtures/reference-rate-snapshot.json';

export const REFERENCE_RATE_AS_OF = new Date(snapshot.time_last_update_unix * 1000).toISOString();
export const REFERENCE_RATE_NOW = new Date(snapshot.time_last_update_unix * 1000 + 60 * 60 * 1000);
export const REFERENCE_RATE_RESPONSE = { available: true, asOf: REFERENCE_RATE_AS_OF, rates: snapshot.rates };

export const DAILY_DATE = '4 December 2026';
export const DAILY_RATE = { ZMW: '21.16', KES: '130.18', NGN: '1,366.17', GHS: '11.89', PHP: '64.13' } as const;

export function dailyRateLine(code: keyof typeof DAILY_RATE) {
  return `Daily rate: 1 USD = ${DAILY_RATE[code]} ${code}, as of ${DAILY_DATE}. Not a live rate, a central-bank rate or a quote you could get. Rates By Exchange Rate API.`;
}

export async function routeReferenceRate(page: Page, response = REFERENCE_RATE_RESPONSE) {
  await page.route('https://open.er-api.com/**', route => route.abort());
  await page.route('**/api/live-rate', route => route.request().method() === 'GET'
    ? route.fulfill({ json: response })
    : route.abort());
}

export async function useReferenceRateFixture(page: Page) {
  await routeReferenceRate(page);
  await page.clock.setFixedTime(REFERENCE_RATE_NOW);
}

// Receipt reload checks need the browser's real PerformanceNavigationTiming.
export async function useReferenceRateWithNativeTiming(page: Page) {
  await routeReferenceRate(page);
  const offset = REFERENCE_RATE_NOW.getTime() - Date.now();
  await page.addInitScript(offset => {
    const NativeDate = window.Date;
    const now = () => NativeDate.now() + offset;
    window.Date = new Proxy(NativeDate, {
      get(target, key) {
        return key === 'now' ? now : Reflect.get(target, key);
      },
      construct(target, args, newTarget) {
        return Reflect.construct(target, args.length ? args : [now()], newTarget);
      },
      apply() {
        return new NativeDate(now()).toString();
      },
    });
  }, offset);
}
