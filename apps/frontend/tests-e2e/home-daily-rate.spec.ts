import { expect, test, type Page } from '@playwright/test';
import {
  DAILY_DATE, DAILY_RATE, REFERENCE_RATE_AS_OF, REFERENCE_RATE_NOW, REFERENCE_RATE_RESPONSE,
  dailyRateLine, routeReferenceRate, useReferenceRateWithNativeTiming,
} from './helpers/reference-rate';

const HOME = '/dashboard-synthetic-journey';
const JOURNEY = '?journey=class-a-val-002';
const SNAPSHOT = REFERENCE_RATE_RESPONSE;
const LEGACY = { txn_ref: 'original-deposit', type: 'deposit', status: 'settled', amount_zmw: 135, amount_usd: 5, fx_rate: 27, created_at: 1000, updated_at: 1000 };
const CREDIT = 'Rates By Exchange Rate API';
const CREDIT_URL = 'https://www.exchangerate-api.com';
const twoDecimals = (value: number) => value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ledger = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('hedgr:ledger')!).transactions);

async function containRequests(page: Page) {
  await page.route('**/*', route => ['127.0.0.1', 'localhost', '::1'].includes(new URL(route.request().url()).hostname)
    ? route.fallback() : route.abort());
}

async function seed(page: Page, currency = 'ZMW') {
  await page.goto('/login');
  await page.getByPlaceholder('you@example.com').fill('daily-rate@hedgr.test');
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.goto('/api/policy');
  await page.evaluate(({ currency, row }) => {
    localStorage.clear();
    sessionStorage.clear();
    localStorage.setItem('hedgr.simulation.display-currency', currency);
    localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [row] }));
  }, { currency, row: LEGACY });
}

for (const code of ['ZMW', 'KES', 'NGN', 'GHS', 'PHP'] as const) {
  test(`H2/H3/H8/H10 ${code} uses the dated rate for figures, what-if stops, and receipts`, async ({ page }) => {
    await containRequests(page);
    await routeReferenceRate(page);
    await page.clock.setFixedTime(REFERENCE_RATE_NOW);
    await seed(page, code);
    const rate = SNAPSHOT.rates[code];
    const earlierRate = +(rate * 0.93).toFixed(6);
    await page.evaluate(rates => {
      const visit = Date.parse('2026-12-03T01:02:32.000Z');
      localStorage.setItem('hedgr:last-home-visit', String(visit));
      localStorage.setItem('hedgr:reference-rate-history', JSON.stringify({
        visit, rates, asOf: '2026-12-03T00:02:32.000Z', provider: 'ExchangeRate-API',
      }));
    }, { ...SNAPSHOT.rates, [code]: earlierRate });
    await page.goto(HOME);
    await expect(page.getByTestId('local-balance-figure')).toHaveText(`≈ ${code} ${twoDecimals(5 * rate)}`);
    await expect(page.getByTestId('local-balance-caption')).toHaveText(`Shown at the daily rate for ${DAILY_DATE}.`);
    const glance = page.locator('[data-component="RateLine"]');
    await expect(glance).toHaveText(dailyRateLine(code));
    await expect(glance.getByRole('link', { name: CREDIT })).toHaveAttribute('href', CREDIT_URL);
    await page.getByRole('button', { name: 'Currency context', exact: true }).click();
    const sheet = page.getByRole('dialog', { name: 'Currency context' });
    const rateLine = `1 USD = ${DAILY_RATE[code]} ${code}`;
    await expect(sheet.getByText(rateLine, { exact: true })).toBeVisible();
    await expect(sheet.getByText(`As of ${DAILY_DATE}. Not a live rate.`, { exact: true })).toBeVisible();
    await expect(sheet.getByRole('link', { name: CREDIT })).toHaveAttribute('href', CREDIT_URL);
    const paired = `The same $5.00 shows as ${code} ${twoDecimals(5 * earlierRate)} at the 3 December 2026 rate and ${code} ${twoDecimals(5 * rate)} at the 4 December 2026 rate. The US dollar amount hasn't changed; only the rate has.`;
    await expect(sheet.getByText(paired, { exact: true })).toBeVisible();
    const slider = sheet.getByRole('slider', { name: 'What if the daily rate moved?' });
    await expect(slider).toHaveValue('1');
    const figure = sheet.getByTestId('currency-rate-figure');
    await expect(figure).toHaveText(`≈ ${code} ${twoDecimals(5 * rate)}`);
    await slider.press('Home');
    await expect(figure).toHaveText(`≈ ${code} ${twoDecimals(5 * rate * 0.9)}`);
    await slider.press('End');
    await expect(figure).toHaveText(`≈ ${code} ${twoDecimals(5 * rate * 1.1)}`);
    await expect(sheet.getByText(paired, { exact: true })).toBeVisible();
    expect(await ledger(page)).toEqual([LEGACY]);

    await page.goto('/deposit' + JOURNEY);
    await expect(page.getByTestId('deposit-fx-block')).toContainText(rateLine);
    await page.getByTestId('deposit-amount').fill((5 * rate).toFixed(2));
    await expect(page.getByTestId('deposit-balance-change')).toContainText('+$5.00');
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    const deposit = page.getByTestId('deposit-confirmation-region');
    await expect(deposit).toContainText(rateLine);
    await expect(deposit).toContainText(`Rate as of ${DAILY_DATE}, recorded with this deposit.`);
    await expect(deposit.getByRole('link', { name: CREDIT })).toHaveAttribute('href', CREDIT_URL);
    expect(await ledger(page)).toEqual([LEGACY, expect.objectContaining({
      type: 'deposit', status: 'settled', amount_usd: 5, source_local_currency: code, fx_rate: 21.15759, amount_zmw: 105.79,
    })]);

    await page.goto('/withdraw' + JOURNEY);
    await expect(page.getByTestId('withdraw-fx-block')).toContainText(rateLine);
    await expect(page.getByTestId('local-balance')).toContainText(`≈ ${code} ${twoDecimals(10 * rate)}`);
    await page.getByTestId('withdraw-amount').fill('2');
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    const withdrawal = page.getByTestId('withdraw-status-region');
    await expect(withdrawal).toHaveAttribute('data-status', 'SUCCESS');
    await expect(withdrawal).toContainText(rateLine);
    await expect(withdrawal).toContainText(`Estimate at the daily rate for ${DAILY_DATE}.`);
    await expect(withdrawal.getByRole('link', { name: CREDIT })).toHaveAttribute('href', CREDIT_URL);
    expect((await ledger(page)).at(-1)).toMatchObject({ type: 'withdrawal', amount_usd: 2, fx_rate: 0, amount_zmw: 0 });
  });
}

test('H4/H4a/H3c a date becomes stale in place at 48 hours and stops pairing', async ({ page }) => {
  await containRequests(page);
  await routeReferenceRate(page);
  const boundary = Date.parse(REFERENCE_RATE_AS_OF) + 48 * 3_600_000;
  await page.clock.install({ time: boundary - 60_000 });
  await seed(page);
  await page.goto(HOME);
  await expect(page.getByTestId('local-balance-caption')).toHaveText(`Shown at the daily rate for ${DAILY_DATE}.`);
  await page.clock.pauseAt(boundary - 5_000);
  await page.clock.runFor(5_000);
  await expect(page.getByTestId('local-balance-caption')).toHaveText(`Shown at the last known daily rate, from ${DAILY_DATE}.`);
  await expect(page.locator('[data-component="RateLine"]')).toContainText(`Not updated since ${DAILY_DATE}.`);
  await page.getByRole('button', { name: 'Currency context', exact: true }).click();
  await expect(page.getByRole('dialog').getByText(/^Daily rate on /)).toHaveCount(0);
  await expect(page.getByRole('dialog').getByText('Last known rate', { exact: true })).toBeVisible();
});

test('H4b/H4d unavailable rates show no local figure and record a USD-only deposit', async ({ page }) => {
  await containRequests(page);
  await page.route('**/api/live-rate', route => route.fulfill({ json: { available: false, rates: null, asOf: null } }));
  await seed(page);
  await page.goto(HOME);
  const unavailableCopy = "The daily rate isn't available right now. Figures are shown in US dollars only.";
  await expect(page.getByTestId('local-balance-caption')).toHaveText(unavailableCopy);
  const glance = page.locator('[data-component="RateLine"]');
  await expect(glance).toHaveText(unavailableCopy);
  await expect(glance.getByRole('link', { name: CREDIT })).toHaveCount(0);
  await expect(page.getByText(/last known (?:daily )?rate|not updated since/i)).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Currency context', exact: true })).toHaveCount(0);
  await expect(page.getByRole('dialog', { name: 'Currency context', exact: true })).toHaveCount(0);
  await expect(page.getByTestId('usd-balance')).toHaveText('$5.00');
  await expect(page.getByTestId('local-balance-figure')).toHaveCount(0);
  await expect(page.getByRole('slider')).toHaveCount(0);
  await page.goto('/deposit' + JOURNEY);
  await expect(page.getByTestId('deposit-fx-block')).toHaveText("The daily rate isn't available right now, so this deposit is entered in US dollars.");
  await page.getByTestId('deposit-amount').fill('7');
  await page.getByRole('button', { name: 'Confirm', exact: true }).click();
  const receipt = page.getByTestId('deposit-confirmation-region');
  await expect(receipt).toContainText('You added $7.00 to your simulated balance');
  await expect(receipt).not.toContainText('1 USD =');
  expect(await ledger(page)).toEqual([LEGACY, expect.objectContaining({
    amount_usd: 7, fx_rate: 0, amount_zmw: 0, source_local_currency: 'USD', source_local_amount: 7, status: 'settled',
  })]);
});

for (const outcome of ['available', 'in flight', 'unavailable'] as const) {
  test(`H9 reuses one ${outcome} rate request across Own, Daniel and Own in one document`, async ({ page }) => {
    await containRequests(page);
    await page.clock.setFixedTime(REFERENCE_RATE_NOW);
    await seed(page);
    const attempts: Array<[string, string]> = [];
    let release = () => {};
    const pending = new Promise<void>(resolve => { release = resolve; });
    const response = outcome === 'unavailable' ? { available: false, asOf: null, rates: null } : SNAPSHOT;
    await page.route('**/api/live-rate', async route => {
      const request = route.request();
      attempts.push([request.url(), request.method()]);
      if (outcome === 'in flight') await pending;
      await route.fulfill({ json: response });
    });

    try {
      const firstResponse = page.waitForResponse(response => new URL(response.url()).pathname === '/api/live-rate');
      await page.goto(HOME);
      const rateUrl = new URL('/api/live-rate', page.url()).href;
      await expect.poll(() => attempts).toEqual([[rateUrl, 'GET']]);
      await page.evaluate(() => { Reflect.set(document, 'hedgrRateProbe', 'original document'); });
      if (outcome !== 'in flight') await firstResponse;

      const picker = page.locator('#dashboard-example-picker');
      await picker.selectOption('daniel');
      await expect(page.getByTestId('dashboard-daniel-read')).toBeVisible();
      expect(await page.evaluate(() => Reflect.get(document, 'hedgrRateProbe'))).toBe('original document');
      await picker.selectOption('own');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Your simulation');
      release();
      await firstResponse;
      if (outcome === 'unavailable') {
        await expect(page.getByTestId('local-balance-figure')).toHaveCount(0);
      } else {
        await expect(page.getByTestId('local-balance-figure')).toHaveText('≈ ZMW 105.79');
      }
      await page.waitForLoadState('networkidle');
      expect(await page.evaluate(() => Reflect.get(document, 'hedgrRateProbe'))).toBe('original document');
      expect(attempts).toEqual([[rateUrl, 'GET']]);

      const reloadResponse = page.waitForResponse(response => new URL(response.url()).pathname === '/api/live-rate');
      await page.reload();
      await reloadResponse;
      expect(await page.evaluate(() => Reflect.has(document, 'hedgrRateProbe'))).toBe(false);
      expect(attempts).toEqual([[rateUrl, 'GET'], [rateUrl, 'GET']]);
    } finally {
      release();
    }
  });
}

test('H5/H5b/H9 isolated study sessions on different days use the same snapshot and make no rate request', async ({ browser, baseURL }) => {
  const figures: string[] = [];
  for (const now of [REFERENCE_RATE_NOW, new Date('2027-01-04T05:00:00Z')]) {
    const context = await browser.newContext({ baseURL });
    try {
      const page = await context.newPage();
      await containRequests(page);
      await routeReferenceRate(page);
      await page.clock.setFixedTime(now);
      const requests: string[] = [];
      page.on('request', request => requests.push(request.url()));
      await seed(page, 'KES');
      await page.goto(HOME + '?study=1');
      await expect(page.getByTestId('local-balance-figure')).toHaveText('≈ KES 650.92');
      await expect(page.getByTestId('local-balance-caption')).toHaveText(
        `Rates fixed at the daily rate for ${DAILY_DATE}, so everyone in this study sees the same figures. Not a live rate.`,
      );
      await expect(page.locator('[data-component="RateLine"]').getByRole('link', { name: CREDIT })).toBeVisible();
      figures.push(await page.getByTestId('local-balance-figure').innerText());
      await page.getByRole('button', { name: 'Currency context', exact: true }).click();
      await expect(page.getByRole('dialog').getByText(/^Daily rate on /)).toHaveCount(0);
      await page.goto('/deposit' + JOURNEY);
      await expect(page.getByTestId('deposit-fx-block')).toContainText('this deposit is entered in US dollars');
      await page.goto('/withdraw' + JOURNEY);
      await expect(page.getByTestId('withdraw-fx-block')).toContainText('1 USD = 130.18 KES');
      const origin = new URL(page.url()).origin;
      expect(requests.filter(url => new URL(url).origin !== origin || new URL(url).pathname === '/api/live-rate')).toEqual([]);
    } finally {
      await context.close();
    }
  }
  expect(figures).toEqual(['≈ KES 650.92', '≈ KES 650.92']);
});

test('H11 reload retains captured rate, date and mode when the current response changes', async ({ page }) => {
  await containRequests(page);
  await useReferenceRateWithNativeTiming(page);
  await seed(page, 'KES');
  await page.goto('/deposit' + JOURNEY);
  await expect(page.getByTestId('deposit-fx-block')).toContainText('1 USD = 130.18 KES');
  await page.getByTestId('deposit-amount').fill('650.92');
  await page.getByRole('button', { name: 'Confirm', exact: true }).click();
  const receipt = page.getByTestId('deposit-confirmation-region');
  await expect(receipt).toContainText('You added $5.00 to your simulated balance');
  const before = await ledger(page);
  await routeReferenceRate(page, { ...SNAPSHOT, rates: { ...SNAPSHOT.rates, KES: 150, ZMW: 25 }, asOf: '2026-12-04T00:07:32.000Z' });
  const updated = page.waitForResponse(response => new URL(response.url()).pathname === '/api/live-rate');
  await page.reload();
  await updated;
  await expect(receipt).toContainText('1 USD = 130.18 KES');
  await expect(receipt).toContainText(`Rate as of ${DAILY_DATE}, recorded with this deposit.`);
  await expect(receipt).not.toContainText('150.00');
  expect(await page.evaluate(() => JSON.parse(sessionStorage.getItem('hedgr:simulation-receipt')!).view.provenance)).toEqual({
    code: 'KES', rate: 130.18491, asOf: REFERENCE_RATE_AS_OF, provider: 'ExchangeRate-API', mode: 'live',
  });
  expect(await ledger(page)).toEqual(before);
});
