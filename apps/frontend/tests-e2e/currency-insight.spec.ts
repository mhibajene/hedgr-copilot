import { REFERENCE_RATE_NOW, REFERENCE_RATE_RESPONSE, routeReferenceRate, useReferenceRateFixture, useReferenceRateWithNativeTiming } from './helpers/reference-rate';
import { expect, test, type Page, type Request } from '@playwright/test';

const home = '/dashboard-synthetic-journey';
const key = 'hedgr.simulation.display-currency';

async function login(page: Page) {
  await page.goto('/login');
  await page.getByPlaceholder('you@example.com').fill('currency-context@hedgr.test');
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
}

async function seedPosition(page: Page, pending = false) {
  await login(page);
  await page.evaluate(pending => {
    localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [
      { txn_ref: 'insight-example', type: 'deposit', status: pending ? 'pending' : 'settled', amount_zmw: 6000, amount_usd: 300, fx_rate: 20, created_at: 1000, updated_at: 1000 },
    ] }));
    localStorage.setItem('hedgr:wallet', JSON.stringify({ state: { usdBalance: 300 }, version: 0 }));
  }, pending);
  await page.goto(home);
  await expect(page.getByTestId('usd-balance')).toHaveText('$300.00');
}

async function storedState(page: Page) {
  return page.evaluate(() => Object.fromEntries(
    ['hedgr:ledger', 'hedgr:wallet', 'hedgr.market', 'hedgr.simulation.display-currency'].map(key => [key, localStorage.getItem(key)]),
  ));
}

test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => ['localhost', '127.0.0.1', '::1'].includes(new URL(route.request().url()).hostname) ? route.continue() : route.abort());
});

for (const currency of ['ZMW', 'KES', 'NGN', 'GHS', 'PHP'] as const) {
  const rate = REFERENCE_RATE_RESPONSE.rates[currency];
  test(`${currency}: comparison preserves the complete $0 → $5 → $3 journey`, async ({ page }) => {
    test.setTimeout(60000);
    await useReferenceRateWithNativeTiming(page);
    await login(page);
    await page.goto('/orientation');
    await page.getByRole('combobox', { name: 'Display currency for this simulation' }).selectOption(currency);
    await page.getByTestId('orientation-continue').click();
    await expect(page.getByTestId('usd-balance')).toHaveText('$0.00');
    await expect(page.getByText('No position to compare yet.')).toBeVisible();
    await expect(page.getByTestId('currency-insight-direction')).toHaveCount(0);
    await page.getByRole('link', { name: 'Add simulated deposit', exact: true }).click();
    await expect(page.getByTestId('deposit-fx-block')).toContainText(`${rate.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`);
    await page.getByTestId('deposit-amount').fill((rate * 5).toFixed(2));
    await expect(page.getByTestId('deposit-balance-change')).toContainText('+$5.00');
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    await expect(page.getByTestId('deposit-confirmation-region')).toContainText('You added $5.00 to your simulated balance');
    await page.goto(home);
    await expect(page.getByRole('button', { name: 'Currency context', exact: true })).toHaveAccessibleDescription('What if the daily rate moved?');
    await expect(page.getByRole('button', { name: 'Currency context', exact: true })).toContainText('What if the daily rate moved?');
    await expect(page.getByRole('button', { name: 'Currency context', exact: true })).toHaveAttribute('aria-describedby', 'currency-context-description');
    await page.getByRole('button', { name: 'Currency context', exact: true }).click();
    await expect(page.getByTestId('currency-rate-figure')).toHaveText(`≈ ${currency} ${(5 * rate).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2})}`);
    await page.getByRole('button', { name: 'Back to Home' }).click();
    await expect(page.getByTestId('engine-posture-context')).toHaveText('Your first simulated position is now visible. This is your starting point.');
    await page.goto('/withdraw?journey=class-a-val-002');
    await expect(page.getByTestId('withdraw-fx-block')).toContainText(`${rate.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`);
    await page.getByTestId('withdraw-amount').fill('2');
    await expect(page.getByTestId('withdraw-balance-preview')).toContainText('What would remain: $3.00');
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    await expect(page.getByTestId('withdraw-status-region')).toHaveAttribute('data-status', 'SUCCESS');
    await page.getByRole('link', { name: 'Review Activity' }).click();
    await page.getByRole('link', { name: 'Back to your position' }).click();
    await expect(page.getByTestId('usd-balance')).toHaveText('$3.00');
    const local = (rate * 3).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    await expect(page.getByTestId('local-balance-figure')).toHaveText(`≈ ${currency} ${local}`);
    await expect(page.getByRole('button', { name: 'Currency context', exact: true })).toContainText('What if the daily rate moved?');
    await page.getByRole('button', { name: 'Currency context', exact: true }).click();
    await expect(page.getByTestId('currency-rate-figure')).toHaveText(`≈ ${currency} ${local}`);
    await page.getByRole('button', { name: 'Back to Home' }).click();
    await expect(page.getByTestId('engine-simulation-attention-answer')).toHaveCount(0);
    await expect(page.getByTestId('engine-posture-context')).toHaveCount(0);
    await expect(page.getByTestId('example-line-chart').locator('[data-chart-label]')).toHaveText('1 change since your last visit');
    const before = await storedState(page);
    const records = JSON.parse(before['hedgr:ledger']!).transactions;
    expect(records).toHaveLength(2);
    expect(records[0]).toMatchObject({ amount_usd: 5, amount_zmw: 105.79, fx_rate: 21.15759 });
    expect(records[1]).toMatchObject({ amount_usd: 2, type: 'withdrawal' });
    await page.waitForLoadState('networkidle');
    const requests: string[] = [];
    // Focus restoration can reveal links and trigger Next's local JavaScript prefetch.
    // Keep every data/service request in the assertion, excluding only built route assets.
    const onRequest = (request: { url(): string }) => {
      const url = new URL(request.url());
      if (url.origin === new URL(page.url()).origin && url.pathname.startsWith('/_next/static/')) return;
      requests.push(request.url());
    };
    page.on('request', onRequest);
    await page.getByRole('button', { name: 'Currency context', exact: true }).click();
    const summary = page.getByText('How this is calculated', { exact: true });
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText('Simulation · No real money', { exact: true })).toBeVisible();
    await page.keyboard.press('Space');
    await expect(page.locator('[data-testid="currency-insight"] details')).not.toHaveAttribute('open', '');
    await page.getByRole('button', { name: 'Back to Home' }).click();
    expect(await storedState(page)).toEqual(before);
    expect(requests).toEqual([]);
    page.off('request', onRequest);
    await page.goto('/dashboard?journey=class-a-val-002');
    await page.getByRole('button', { name: 'Currency context', exact: true }).click();
    await expect(page.getByTestId('currency-rate-figure')).toHaveText(`≈ ${currency} ${local}`);
    await page.getByRole('button', { name: 'Back to Home' }).click();
    await page.goto('/dashboard');
    await expect(page.getByTestId('currency-insight')).toHaveCount(0);
    await expect(page.getByTestId('currency-insight-inline')).toHaveCount(0);
    await expect(page.getByTestId('engine-simulation-attention-answer')).toHaveCount(0);
    await expect(page.getByTestId('engine-posture-context')).toHaveText(/^Nothing has changed since \d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\. Your position is still \$3\.00\.$/);
    await page.goto(`${home}?scenario=unavailable-data`);
    await expect(page.getByTestId('currency-insight')).toHaveCount(0);
    expect(await storedState(page)).toEqual(before);
    await page.goto(home);
    page.once('dialog', dialog => dialog.accept());
    await page.getByRole('button', { name: 'Restart simulated journey' }).click();
    await expect(page.getByTestId('usd-balance')).toHaveText('$0.00');
    await expect(page.getByText('No position to compare yet.')).toBeVisible();
    await expect(page.getByTestId('currency-insight-direction')).toHaveCount(0);
    await expect(page.getByTestId('currency-insight-inline')).toHaveCount(0);
    expect((await storedState(page))[key]).toBe(currency);
  });
}

test('pending position withholds direction and preserves the existing available/pending presentation', async ({ page }) => {
  await seedPosition(page, true);
  await expect(page.getByText('Waiting for the simulated position to settle.')).toBeVisible();
  await expect(page.getByTestId('currency-insight-direction')).toHaveCount(0);
  await expect(page.getByTestId('currency-insight-inline')).toHaveCount(0);
  await expect(page.getByTestId('dashboard-balance')).toContainText('Available in simulation: $0.00');
  await expect(page.getByTestId('dashboard-balance')).toContainText('Pending +300.00 USD');
});

test('preference fallback and hydration never display a stale direction or mismatched currency', async ({ page }) => {
  await useReferenceRateFixture(page);
  await seedPosition(page);
  await page.evaluate(key => localStorage.setItem(key, 'invalid'), key);
  await page.reload();
  await page.getByRole('button', { name: 'Currency context', exact: true }).click();
  await expect(page.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 6,347.28');
  await page.getByRole('button', { name: 'Back to Home' }).click();
  await page.evaluate(key => localStorage.setItem(key, 'KES'), key);
  // Observe every DOM commit before hydration, rather than only the settled screenshot.
  await page.addInitScript(() => {
    const mismatches: string[] = [];
    Object.assign(window, { currencyMismatches: mismatches });
    new MutationObserver(() => {
      const headline = document.querySelector('[data-testid="currency-rate-figure"]')?.textContent;
      const estimate = document.querySelector('[data-testid="local-balance"]')?.textContent;
      if (headline && (!headline.includes('KES') || !estimate?.includes('KES'))) mismatches.push(headline);
    }).observe(document, { childList: true, subtree: true, characterData: true });
  });
  await page.reload();
  await page.getByRole('button', { name: 'Currency context', exact: true }).click();
  await expect(page.getByTestId('currency-rate-figure')).toHaveText('≈ KES 39,055.47');
  await page.getByRole('button', { name: 'Back to Home' }).click();
  expect(await page.evaluate(() => (window as unknown as { currencyMismatches: string[] }).currencyMismatches)).toEqual([]);
  // The retained clean-start seam is tested by orientation's existing continue action.
  await page.goto('/orientation');
  await page.getByTestId('orientation-continue').click();
  await expect(page.getByText('No position to compare yet.')).toBeVisible();
});

test('blocked preference storage preserves a usable in-session comparison', async ({ page }) => {
  await useReferenceRateFixture(page);
  await seedPosition(page);
  await page.addInitScript(key => {
    const get = Storage.prototype.getItem;
    const set = Storage.prototype.setItem;
    Storage.prototype.getItem = function(name) {
      if (name === key) throw new Error('Storage unavailable');
      return get.call(this, name);
    };
    Storage.prototype.setItem = function(name, value) {
      if (name === key) throw new Error('Storage unavailable');
      return set.call(this, name, value);
    };
  }, key);
  await page.reload();
  await page.getByRole('button', { name: 'Currency context', exact: true }).click();
  await expect(page.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 6,347.28');
  await page.getByRole('button', { name: 'Back to Home' }).click();
  await page.getByRole('link', { name: 'Settings', exact: true }).first().click();
  await page.getByRole('button', { name: /Display currency/ }).click();
  await page.getByRole('radio', { name: 'PHP — Philippine peso' }).check();
  await page.getByRole('button', { name: 'Done', exact: true }).click();
  await page.getByRole('link', { name: 'Home', exact: true }).first().click();
  await page.getByRole('button', { name: 'Currency context', exact: true }).click();
  await expect(page.getByTestId('currency-rate-figure')).toHaveText('≈ PHP 19,240.36');
  await page.getByRole('button', { name: 'Back to Home' }).click();
  await expect(page.getByTestId('local-balance-figure')).toHaveText('≈ PHP 19,240.36');
  await expect(page.getByTestId('usd-balance')).toHaveText('$300.00');
});

test('inline insight is one keyboard launcher with a complete unchanged shelf and focus return', async ({ page }) => {
  await useReferenceRateFixture(page);
  await seedPosition(page);
  const before = await storedState(page);
  const launcher = page.getByRole('button', { name: 'Currency context', exact: true });
  await expect(launcher).toHaveAccessibleDescription('What if the daily rate moved?');
  await expect(launcher).toContainText('What if the daily rate moved?');
  await expect(page.getByTestId('currency-insight-inline')).toHaveCount(0);
  await launcher.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Currency context', exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByTestId('currency-rate-card')).toContainText('$300.00');
  await expect(dialog.getByRole('slider', {name:'What if the daily rate moved?'})).toHaveValue('1');
  await expect(dialog).not.toContainText('Day 0');
  await expect(dialog.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 6,347.28');
  await expect(dialog.getByText('Two what-if rates, 10% either side of the daily rate. Not a forecast and not a likely range.', { exact: true })).toHaveCount(1);
  await expect(dialog.getByText("The USD amount is shown at the daily rate for 4 December 2026.", { exact: true })).toBeVisible();
  await expect(dialog.getByText('Daily rate', { exact: true }).and(dialog.locator('span'))).toBeVisible();
  await expect(dialog.getByText('1 USD = 21.16 ZMW', { exact: true })).toBeVisible();
  await expect(dialog.getByText('As of 4 December 2026. Not a live rate.', { exact: true })).toHaveCount(1);
  await expect(dialog).not.toContainText('Day 30');
  await expect(dialog.locator('details')).toContainText('These figures use the daily rate from Exchange Rate API, which updates about once a day. Each US dollar amount is converted at that rate. A deposit keeps the rate from the day it was recorded. They are not your account history.');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(launcher).toBeFocused();
  expect(await storedState(page)).toEqual(before);
});

test('compact KES result retains the reference signal without restoring its full inline component', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await useReferenceRateFixture(page);
  await seedPosition(page);
  await page.evaluate(key => localStorage.setItem(key, 'KES'), key);
  await page.reload();
  const section = page.getByTestId('currency-insight');
  const launcher = page.getByRole('button', { name: 'Currency context', exact: true });
  await expect(page.getByTestId('local-balance-figure')).toHaveText('≈ KES 39,055.47');
  await expect(page.getByTestId('currency-insight-inline')).toHaveCount(0);
  await expect(launcher).toHaveAccessibleDescription('What if the daily rate moved?');
  await expect(launcher).toContainText('What if the daily rate moved?');
  await expect(launcher).not.toContainText('Your USD amount is held constant in this comparison.');
  await expect(section.locator('button [data-testid="currency-insight-direction"]')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
  await page.screenshot({ path: testInfo.outputPath('currency-inline-KES300-390.png'), fullPage: true });
});

for (const width of [320, 390, 700, 1280, 1440]) {
  test(`currency context reflows at ${width}px and 200% text with keyboard disclosure`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await useReferenceRateFixture(page);
    await seedPosition(page);
    for (const size of [100, 200]) {
      await page.addStyleTag({ content: `html { font-size: ${size}%; }` });
      const section = page.getByTestId('currency-insight');
      const launcher = page.getByRole('button', { name: 'Currency context', exact: true });
      await expect(launcher).toContainText('What if the daily rate moved?');
      await expect(page.getByRole('button', { name: 'Currency context', exact: true })).toContainText('What if the daily rate moved?');
      await expect(launcher).toHaveAccessibleDescription('What if the daily rate moved?');
      expect((await launcher.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
      expect(await launcher.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
      await page.screenshot({ path: testInfo.outputPath(`currency-inline-${width}-${size}.png`), fullPage: true });
      await page.getByRole('button', { name: 'Currency context', exact: true }).click();
      const dialog = page.getByRole('dialog', { name: 'Currency context', exact: true });
      const summary = dialog.locator('summary');
      for (const expanded of [false, true]) {
        if (expanded) {
          await summary.focus();
          await page.keyboard.press('Enter');
          await expect(section.locator('details')).toHaveAttribute('open', '');
          await expect(summary).toBeFocused();
          expect(await summary.evaluate(el => getComputedStyle(el).outlineStyle)).not.toBe('none');
        }
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1);
        const limit = dialog.getByText('Two what-if rates, 10% either side of the daily rate. Not a forecast and not a likely range.', { exact: true });
        await expect(limit).toHaveCount(1);
        await expect(limit).toBeVisible();
        const observation = (await page.getByTestId('dashboard-current-status').boundingBox())!;
        const utilities = (await page.getByTestId('dashboard-simulation-utilities').boundingBox())!;
        expect(utilities.y).toBeGreaterThanOrEqual(observation.y + observation.height);
        const overflow = await section.evaluate(el => Array.from(el.querySelectorAll('*')).filter(child => child.clientWidth > 0 && child.scrollWidth > child.clientWidth + 1).map(child => child.tagName));
        expect(overflow).toEqual([]);
        await page.screenshot({ path: testInfo.outputPath(`currency-${width}-${size}-${expanded ? 'expanded' : 'collapsed'}.png`), fullPage: true });
      }
      await page.keyboard.press('Space');
      await expect(section.locator('details')).not.toHaveAttribute('open', '');
      await page.getByRole('button', { name: 'Back to Home' }).click();
    }
    expect(errors).toEqual([]);
  });
}

test('JOURNEY-REVIEW-001 Step 3a advances one local marker per eligible visit and clears it on Restart', async ({ page }) => {
  const historyKey = 'hedgr:reference-rate-history';
  const markerKey = 'hedgr:last-home-visit';
  const readHistory = () => page.evaluate(({ historyKey, markerKey }) => ({
    history: JSON.parse(localStorage.getItem(historyKey) ?? 'null'),
    visit: Number(localStorage.getItem(markerKey)),
  }), { historyKey, markerKey });
  const fixture = REFERENCE_RATE_RESPONSE;
  const samples = [
    { ...fixture, asOf: '2026-12-02T00:02:32.000Z', rates: { ...fixture.rates, ZMW: 20.58 } },
    { ...fixture, asOf: '2026-12-03T00:02:32.000Z', rates: { ...fixture.rates, ZMW: 22.50 } },
    fixture,
  ];
  const visits = [
    { response: samples[0], day: '2 December 2026', local: '6,174.00', prior: null },
    { response: samples[1], day: '3 December 2026', local: '6,750.00', prior: 0 },
    { response: samples[1], day: '3 December 2026', local: '6,750.00', prior: null },
    { response: samples[2], day: '4 December 2026', local: '6,347.28', prior: 2 },
  ];
  let response = visits[0].response;
  await page.route('**/api/live-rate', route => route.fulfill({ json: response }));
  const visitAt = (index: number) => Date.parse(visits[index].response.asOf) + 3_600_000 + index * 60_000;
  await page.clock.setFixedTime(visitAt(0));
  await seedPosition(page);
  const original = await storedState(page);

  for (const [index, entry] of visits.entries()) {
    const visit = visitAt(index);
    response = entry.response;
    if (index) {
      await page.clock.setFixedTime(visit);
      await page.reload();
    }
    const launcher = page.getByRole('button', { name: 'Currency context', exact: true });
    await expect(launcher).toBeVisible();
    const recorded = { visit, asOf: response.asOf, rates: response.rates, provider: 'ExchangeRate-API' };
    await expect.poll(readHistory).toEqual({ history: recorded, visit });
    await launcher.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Currency context', exact: true });
    await expect(dialog.getByTestId('currency-rate-figure')).toHaveText(`≈ ZMW ${entry.local}`);
    if (entry.prior === null) {
      await expect(dialog.getByText(`The USD amount is shown at the daily rate for ${entry.day}.`, { exact: true })).toBeVisible();
      await expect(dialog.getByText(/^Daily rate on /)).toHaveCount(0);
    } else {
      const prior = visits[entry.prior];
      await expect(dialog.getByText(`Daily rate on ${prior.day}`, { exact: true })).toBeVisible();
      await expect(dialog.getByText(`Daily rate on ${entry.day}`, { exact: true })).toBeVisible();
      await expect(dialog.getByText(`The same $300.00 shows as ZMW ${prior.local} at the ${prior.day} rate and ZMW ${entry.local} at the ${entry.day} rate. The US dollar amount hasn't changed; only the rate has.`, { exact: true })).toBeVisible();
    }
    await dialog.getByRole('button', { name: 'Back to Home' }).click();
    await expect(launcher).toBeFocused();
    expect(await readHistory()).toEqual({ history: recorded, visit });
    expect(await storedState(page)).toEqual(original);
  }

  const restart = page.getByRole('button', { name: 'Restart simulated journey', exact: true });
  const beforeCancel = await readHistory();
  page.once('dialog', dialog => dialog.dismiss());
  await restart.click();
  expect(await readHistory()).toEqual(beforeCancel);
  expect(await storedState(page)).toEqual(original);
  page.once('dialog', dialog => dialog.accept());
  await restart.click();
  await expect.poll(readHistory).toEqual({ history: null, visit: 0 });
});

test('JOURNEY-REVIEW-001 Step 3a ignores stale, invalid and unavailable history', async ({ page }) => {
  const historyKey = 'hedgr:reference-rate-history';
  await page.addInitScript(historyKey => {
    if (!new URL(location.href).searchParams.has('block-history')) return;
    const read = Storage.prototype.getItem;
    const write = Storage.prototype.setItem;
    Storage.prototype.getItem = function (key) {
      if (key === historyKey) throw new Error('Test storage unavailable');
      return read.call(this, key);
    };
    Storage.prototype.setItem = function (key, value) {
      if (key === historyKey) throw new Error('Test storage unavailable');
      return write.call(this, key, value);
    };
  }, historyKey);
  await useReferenceRateFixture(page);
  await seedPosition(page);
  const original = await storedState(page);
  const previousVisit = Date.parse('2026-12-03T01:02:32.000Z');
  const valid = {
    visit: previousVisit, provider: 'ExchangeRate-API',
    rates: { ...REFERENCE_RATE_RESPONSE.rates, ZMW: 20.58 },
    asOf: '2026-12-03T00:02:32.000Z',
  };
  for (const [stored, query] of [
    ['not-json', ''],
    [JSON.stringify({ visit: previousVisit, rate: 20 }), ''],
    [JSON.stringify({ ...valid, visit: previousVisit - 1 }), ''],
    [JSON.stringify({ ...valid, provider: 'another-source' }), ''],
    [JSON.stringify(valid), '?block-history'],
  ]) {
    await page.goto('/api/policy');
    await page.evaluate(({ previousVisit, stored, historyKey }) => {
      localStorage.setItem('hedgr:last-home-visit', String(previousVisit));
      localStorage.setItem(historyKey, stored);
    }, { previousVisit, stored, historyKey });
    await page.goto(home + query);
    const launcher = page.getByRole('button', { name: 'Currency context', exact: true });
    await launcher.click();
    const dialog = page.getByRole('dialog', { name: 'Currency context', exact: true });
    await expect(dialog.getByText('The USD amount is shown at the daily rate for 4 December 2026.', { exact: true })).toBeVisible();
    await expect(dialog.getByText(/^Daily rate on /)).toHaveCount(0);
    await dialog.getByRole('button', { name: 'Back to Home' }).click();
    await expect(launcher).toBeFocused();
    expect(await storedState(page)).toEqual(original);
  }
  await page.goto(home + '?reset=1');
  await expect(page.getByTestId('usd-balance')).toHaveText('$0.00');
  await expect.poll(() => page.evaluate(key => localStorage.getItem(key), historyKey)).toBeNull();
});

test('JOURNEY-REVIEW-001 item 3 (d)/(d2): Home loads the daily rate through the same-origin route and sheet controls preserve Home', async ({ context }) => {
  const seedPage = await context.newPage();
  await seedPosition(seedPage);
  const origin = new URL(seedPage.url()).origin;
  await seedPage.close();

  const page = await context.newPage();
  await page.clock.setFixedTime(REFERENCE_RATE_NOW);
  await routeReferenceRate(page);
  const requests: Request[] = [];
  const describeRequest = (request: Request) => ({
    url: request.url(),
    type: request.resourceType(),
    method: request.method(),
    hasBody: request.postData() !== null,
    rsc: request.headers().rsc ?? null,
  });
  const recordWindow = (name: string, windowRequests: Request[]) =>
    test.info().attach(name, {
      body: JSON.stringify(windowRequests.map(describeRequest), null, 2),
      contentType: 'application/json',
    });
  const expectOwnOrigin = (windowRequests: Request[]) => {
    expect(windowRequests.filter(request => new URL(request.url()).hostname === 'open.er-api.com').map(describeRequest)).toEqual([]);
    expect(windowRequests.filter(request => new URL(request.url()).origin !== origin).map(describeRequest)).toEqual([]);
  };
  const isRateRequest = (request: Request) => new URL(request.url()).pathname === '/api/live-rate';
  const isApplicationFetch = (request: Request) => ['fetch', 'xhr'].includes(request.resourceType());
  const isBodylessGet = (request: Request) => request.method() === 'GET' && request.postData() === null;
  const startupClass = (request: Request) => {
    const url = new URL(request.url());
    if (!isBodylessGet(request) || url.origin !== origin) return null;
    if (request.url() === origin + '/api/fx?quote=ZMW') return '/api/fx?quote=ZMW';
    if (request.url() === origin + '/api/policy') return '/api/policy';
    const prefetchPaths = ['/deposit', '/withdraw', '/activity', '/dashboard-synthetic-journey', '/settings'];
    if (!prefetchPaths.includes(url.pathname) || request.headers().rsc !== '1') return null;

    const query = url.searchParams;
    const rsc = query.get('_rsc');
    const journey = query.get('journey');
    if (url.pathname === '/dashboard-synthetic-journey' && journey !== null) return null;
    const expectedKeys = journey === null ? ['_rsc'] : ['_rsc', 'journey'];
    const keys = [...query.keys()].sort();
    if (keys.length !== expectedKeys.length || keys.some((key, index) => key !== expectedKeys[index])) return null;
    if (!rsc || !/^[A-Za-z0-9_-]+$/.test(rsc) || (journey !== null && journey !== 'class-a-val-002')) return null;
    if (url.search !== '?' + query.toString()) return null;
    return url.pathname;
  };
  const startupChunkTimeout = 10_000;
  let lastStartupObservation = 'No cache and registry snapshot yet';

  async function finishStartupChunks(deadline: number) {
    const { readFile } = await import('node:fs/promises');
    const isRouteAsset = (asset: string) => /^static\/chunks\/(app|pages)\//.test(asset);
    async function readManifest(name: string) {
      const { pages } = JSON.parse(await readFile(`.next/${name}`, 'utf8')) as { pages?: unknown };
      if (!pages || typeof pages !== 'object' || Array.isArray(pages)) {
        throw new Error(`Malformed startup chunk manifest: ${name}`);
      }
      const entries = Object.entries(pages);
      if (entries.length === 0 || entries.some(([, assets]) =>
        !Array.isArray(assets) || assets.some(asset => typeof asset !== 'string'))) {
        throw new Error(`Malformed startup chunk manifest entries: ${name}`);
      }
      return new Map<string, string[]>(entries);
    }

    const [appPages, legacyPages] = await Promise.all([
      readManifest('app-build-manifest.json'),
      readManifest('build-manifest.json'),
    ]);
    const manifestScripts = new Set([...appPages.values(), ...legacyPages.values()].flat()
      .filter(asset => isRouteAsset(asset) && asset.endsWith('.js')));
    const idsByScript = new Map<string, string[]>();
    async function registrationIds(script: string) {
      if (!manifestScripts.has(script)) throw new Error(`Unknown startup route script: ${script}`);
      const ids = idsByScript.get(script);
      if (ids) return ids;
      const source = await readFile(`.next/${script}`, 'utf8');
      const marker = source.match(/^\(self\.webpackChunk_N_E=self\.webpackChunk_N_E\|\|\[\]\)\.push\(\[\[(\d+(?:,\d+)*)\],/);
      if (!marker) throw new Error(`Malformed Webpack registration for startup route script: ${script}`);
      const parsed = marker[1].split(',');
      idsByScript.set(script, parsed);
      return parsed;
    }

    // These prefetches include the route page module in their startup Flight
    // work. Every other cache entry is still awaited, and any route files it
    // requests also become registration obligations through the raw capture.
    const scheduledPages = await Promise.all(['/activity', '/withdraw', '/deposit'].map(async route => {
      const scripts = appPages.get(`/(app)${route}/page`)?.filter(asset =>
        asset.startsWith(`static/chunks/app/(app)${route}/page-`) && asset.endsWith('.js'));
      if (scripts?.length !== 1) throw new Error(`Missing or ambiguous startup page chunk for ${route}`);
      const [script] = scripts;
      return { route, script, ids: await registrationIds(script) };
    }));

    // Next queues the visible Links from IntersectionObserver. Include its
    // delivery after the funded Home mounts, then cross the next render frame.
    await page.evaluate(() => new Promise<void>(resolve => {
      const observer = new IntersectionObserver(() => {
        observer.disconnect();
        requestAnimationFrame(() => resolve());
      });
      observer.observe(document.documentElement);
    }));

    const observedScripts = new Set<string>();
    const prefetched = new Set<string>();
    let scanned = 0;
    function collectRouteScripts() {
      const previousSize = observedScripts.size;
      for (; scanned < requests.length; scanned += 1) {
        const request = requests[scanned];
        if (request.resourceType() !== 'script') continue;
        const pathname = new URL(request.url()).pathname;
        if (!pathname.startsWith('/_next/')) continue;
        const asset = pathname.slice('/_next/'.length);
        if (isRouteAsset(asset)) observedScripts.add(asset);
      }
      return observedScripts.size !== previousSize;
    }

    while (Date.now() < deadline) {
      collectRouteScripts();
      const observed = await Promise.all([...observedScripts].map(async script => ({
        script, ids: await registrationIds(script),
      })));
      const observation = await page.evaluate(async ({ observed, scheduledPages, previousRoutes }) => {
        await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
        type Fiber = {
          child?: Fiber;
          sibling?: Fiber;
          stateNode?: { current?: Fiber };
          memoizedProps?: { actionQueue?: { state?: { prefetchCache?: unknown } } };
        };
        const rootKey = Object.keys(document).find(key => key.startsWith('__reactContainer$'));
        const root = rootKey ? (document as unknown as Record<string, Fiber>)[rootKey] : undefined;
        const fibers = [root?.stateNode?.current];
        const routes = new Set(previousRoutes);
        while (fibers.length) {
          const fiber = fibers.pop();
          if (!fiber) continue;
          const queue = fiber.memoizedProps?.actionQueue;
          if (!queue?.state || !('prefetchCache' in queue.state)) {
            fibers.push(fiber.sibling, fiber.child);
            continue;
          }

          // Entries are created when Next enqueues work. Await their promises
          // even if the queue has yet to start a request. Re-read after each
          // await so another entry or promise cannot escape this snapshot.
          const settled = new Set<Promise<unknown>>();
          let scheduledCount = 0;
          for (;;) {
            const cache = queue.state?.prefetchCache;
            if (!(cache instanceof Map)) throw new Error('Startup route prefetch cache not readable as a Map');
            if (cache.size === 0) throw new Error('Startup route prefetch cache is empty');
            const pending: Promise<unknown>[] = [];
            scheduledCount = 0;
            for (const [key, entry] of cache as Map<unknown, { url?: unknown; data?: unknown } | null>) {
              if (typeof key !== 'string' || !key || !(entry?.url instanceof URL) || !(entry.data instanceof Promise)) {
                throw new Error('Malformed startup route prefetch cache entry');
              }
              if (entry.url.href === location.href) continue;
              scheduledCount += 1;
              routes.add(entry.url.pathname);
              if (!settled.has(entry.data)) {
                settled.add(entry.data);
                pending.push(entry.data);
              }
            }
            if (scheduledCount === 0 && observed.length > 0) {
              throw new Error('Startup route prefetch cache is empty despite observed route scripts');
            }
            if (pending.length === 0) break;
            await Promise.all(pending);
          }

          const bundle = (window as Window & { webpackChunk_N_E?: unknown }).webpackChunk_N_E;
          if (!Array.isArray(bundle) || bundle.length === 0 ||
              typeof bundle.push !== 'function' || bundle.push === Array.prototype.push) {
            throw new Error('Startup Webpack registry is missing, unreadable, or empty');
          }
          const registered = new Set<string>();
          for (const record of bundle) {
            if (!Array.isArray(record) || record.length < 2 || record.length > 3 ||
                !Array.isArray(record[0]) || record[0].length === 0 ||
                !record[0].every((id: unknown) => typeof id === 'number' && Number.isSafeInteger(id) && id >= 0) ||
                !record[1] || typeof record[1] !== 'object' ||
                (record.length === 3 && typeof record[2] !== 'function')) {
              throw new Error('Malformed startup Webpack registry entry');
            }
            for (const id of record[0]) registered.add(String(id));
          }
          const scheduled = scheduledPages.filter(({ route }) => routes.has(route));
          const obligations = new Map([...scheduled, ...observed].map(entry => [entry.script, entry]));
          if (obligations.size === 0) throw new Error('No startup route registration IDs to confirm');
          const missing = [...obligations.values()].filter(({ ids }) => ids.some(id => !registered.has(id)));
          return {
            prefetched: [...routes], scheduledCount, observed, scheduled, missing,
            pendingWebpackScript: !!document.querySelector('script[data-webpack]'),
          };
        }
        throw new Error('Startup route prefetch cache was not available');
      }, { observed, scheduledPages, previousRoutes: [...prefetched] });

      for (const route of observation.prefetched) prefetched.add(route);
      lastStartupObservation = JSON.stringify(observation);
      // No await between reconciling newly captured route scripts and sealing
      // the boundary. All raw requests are still assigned solely by position.
      const newObligations = collectRouteScripts();
      if (Date.now() >= deadline) break;
      if (!newObligations && observation.missing.length === 0 && !observation.pendingWebpackScript) {
        return { readyRequestCount: requests.length, observation };
      }
    }
    throw startupTimeoutError();
  }

  function startupTimeoutError() {
    return new Error(`Startup route chunks did not finish within 10 seconds. Last snapshot: ${lastStartupObservation}`);
  }

  expect(context.pages(), 'the measured page is the only open page').toEqual([page]);
  page.on('request', request => { requests.push(request); });
  await page.goto('/dashboard?journey=class-a-val-002');
  await expect(page.getByTestId('usd-balance')).toHaveText('$300.00');
  await expect(page.getByTestId('local-balance-figure')).toHaveText('≈ ZMW 6,347.28');

  const stored = await storedState(page);
  const homeFigures = await page.getByTestId('dashboard-balance').evaluate(node => node.outerHTML);
  const accordion = page.getByTestId('dashboard-disclosures');
  const attribution = accordion.getByText('Rates By Exchange Rate API', { exact: true });
  await expect(attribution).toHaveCount(1);
  const glanceCredit = page.locator('[data-component="RateLine"]').getByRole('link', { name: 'Rates By Exchange Rate API' });
  await expect(glanceCredit).toBeVisible();
  let startupTimeout: ReturnType<typeof setTimeout> | undefined;
  const startupDeadline = Date.now() + startupChunkTimeout;
  const startupDone = await Promise.race([
    finishStartupChunks(startupDeadline),
    new Promise<never>((_, reject) => {
      startupTimeout = setTimeout(() => reject(startupTimeoutError()), Math.max(0, startupDeadline - Date.now()));
    }),
  ]).finally(() => clearTimeout(startupTimeout));
  const { readyRequestCount, observation } = startupDone;
  await test.info().attach('Startup chunk completion', {
    body: JSON.stringify(observation),
    contentType: 'application/json',
  });
  const loadRequests = requests.slice(0, readyRequestCount);
  await recordWindow('Home load requests (all resource types)', loadRequests);
  expectOwnOrigin(loadRequests);
  expect(loadRequests.filter(request => !isBodylessGet(request)).map(describeRequest)).toEqual([]);
  const rateReads = loadRequests.filter(isRateRequest);
  expect(rateReads.map(request => [request.url(), request.method(), request.postData()])).toEqual([[origin + '/api/live-rate', 'GET', null]]);
  expect(rateReads[0].resourceType()).toBe('fetch');
  expect(await rateReads[0].headerValue('cookie') !== null, 'rate request has no cookie header').toBe(false);
  expect(await rateReads[0].headerValue('authorization') !== null, 'rate request has no authorization header').toBe(false);

  const startupCounts = new Map<string, number>();
  const documentUrl = origin + '/dashboard?journey=class-a-val-002';
  const logoUrl = origin + '/brand/hedgr_logo.svg';
  const buildAssetTypes = ['script', 'stylesheet', 'font', 'image'];
  const unmatched: Request[] = [];
  let documentCount = 0;
  let logoCount = 0;
  for (const request of loadRequests) {
    if (isRateRequest(request)) continue;
    if (isApplicationFetch(request)) {
      const key = startupClass(request);
      if (!key) {
        unmatched.push(request);
        continue;
      }
      const count = (startupCounts.get(key) ?? 0) + 1;
      startupCounts.set(key, count);
      if (count > 1) unmatched.push(request);
      continue;
    }

    const type = request.resourceType();
    const url = new URL(request.url());
    if (type === 'document' && request.url() === documentUrl) {
      documentCount += 1;
      if (documentCount > 1) unmatched.push(request);
      continue;
    }
    if (type === 'image' && request.url() === logoUrl && request.headers().rsc === undefined) {
      logoCount += 1;
      if (logoCount > 2) unmatched.push(request);
      continue;
    }
    if (buildAssetTypes.includes(type) && url.pathname.startsWith('/_next/static/') &&
        request.headers().rsc === undefined && !url.searchParams.has('_rsc')) continue;

    unmatched.push(request);
  }
  await test.info().attach('Recognized Home startup fetch counts', {
    body: JSON.stringify(Object.fromEntries(startupCounts), null, 2),
    contentType: 'application/json',
  });
  expect(unmatched.map(describeRequest), 'unmatched or duplicate Home-load requests').toEqual([]);
  expect(documentCount, 'Home load requests exactly one dashboard document').toBe(1);
  const initialDisclosure = await accordion.evaluate(node => node.outerHTML);

  await page.getByRole('button', { name: 'Currency context', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Currency context', exact: true });
  const calculation = dialog.locator('details');
  await calculation.locator('summary').click();
  const provenance = dialog.locator('dl');
  await expect(provenance.getByText('Daily rate', { exact: true })).toBeVisible();
  await expect(provenance.getByText('1 USD = 21.16 ZMW', { exact: true })).toBeVisible();
  const datedRate = 'As of 4 December 2026. Not a live rate.';
  await expect(provenance.getByText(datedRate, { exact: true })).toBeVisible();
  expect(await provenance.evaluate(node => node.nextElementSibling?.matches('details'))).toBe(true);
  await expect(calculation.locator('a')).toHaveCount(0);
  await expect(dialog.getByText('Daily rate', { exact: true }).and(dialog.locator('dt'))).toHaveCount(1);
  await expect(dialog.getByText(datedRate, { exact: true })).toHaveCount(1);
  await expect(dialog.getByText('Two what-if rates, 10% either side of the daily rate. Not a forecast and not a likely range.', { exact: true })).toHaveCount(1);

  expect(await accordion.evaluate(node => (node as HTMLDetailsElement).open)).toBe(false);
  await expect(attribution).toHaveCount(1);
  await expect(attribution).toHaveAttribute('href', 'https://www.exchangerate-api.com');
  await expect(attribution).toHaveAttribute('target', '_blank');
  await expect(attribution).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(attribution.locator('..')).toHaveText('The daily rate shown on Home is used for the figures in this simulation. Rates By Exchange Rate API.');

  const slider = dialog.getByRole('slider', { name: 'What if the daily rate moved?' });
  await expect(slider).toHaveValue('1');
  await expect(dialog.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 6,347.28');
  await slider.press('ArrowLeft');
  await expect(dialog.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 5,712.55');
  await slider.press('ArrowRight');
  await slider.press('ArrowRight');
  await expect(dialog.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 6,982.00');

  await page.getByRole('button', { name: 'Back to Home' }).click();
  await expect(attribution).toHaveCount(1);
  await expect(attribution).toHaveAttribute('href', 'https://www.exchangerate-api.com');
  await expect(attribution).toHaveAttribute('target', '_blank');
  await expect(attribution).toHaveAttribute('rel', 'noopener noreferrer');
  expect(await accordion.evaluate(node => node.outerHTML)).toBe(initialDisclosure);
  expect(await page.getByTestId('dashboard-balance').evaluate(node => node.outerHTML)).toBe(homeFigures);
  expect(await storedState(page)).toEqual(stored);
  await page.getByRole('button', { name: 'Currency context', exact: true }).click();
  await expect(provenance.getByText('Daily rate', { exact: true })).toHaveCount(1);
  await expect(attribution).toHaveCount(1);
  const sheetReopenRequestCount = requests.length;
  const interactionRequests = requests.slice(readyRequestCount, sheetReopenRequestCount);
  await recordWindow('Sheet interaction requests (all resource types)', interactionRequests);
  expectOwnOrigin(interactionRequests);
  expect(interactionRequests.filter(request => !isBodylessGet(request)).map(describeRequest)).toEqual([]);
  expect(interactionRequests.map(describeRequest)).toEqual([]);
  expect(requests.slice(0, sheetReopenRequestCount).filter(isRateRequest).map(describeRequest)).toHaveLength(1);

  for (const persona of ['daniel', 'sarah']) {
    const url = `/dashboard?journey=class-a-val-002&example=${persona}`;
    await page.goto(url);
    await expect(page.getByTestId(`dashboard-${persona}-read`)).toBeVisible();
    await expect(accordion.getByTestId('policy-disclosures')).toBeAttached();
    await expect(attribution).toHaveCount(0);
    const personaDisclosure = await accordion.evaluate(node => node.outerHTML);
    await page.unroute('**/api/live-rate');
    await page.reload();
    await expect(page.getByTestId(`dashboard-${persona}-read`)).toBeVisible();
    await expect(accordion.getByTestId('policy-disclosures')).toBeAttached();
    expect(await accordion.evaluate(node => node.outerHTML)).toBe(personaDisclosure);
    await page.route('**/api/live-rate', route => route.fulfill({
      json: REFERENCE_RATE_RESPONSE,
    }));
  }
  await recordWindow('Persona checks requests (all resource types)', requests.slice(sheetReopenRequestCount));
  expectOwnOrigin(requests);
  expect(requests.filter(isRateRequest).map(describeRequest)).toHaveLength(1);
});

test('JOURNEY-REVIEW-001 item 3 (d)/(d2): CI same-origin unavailability preserves USD and disclosure', async ({ page }) => {
  const requests: Array<{ url: string; method: string; headers: Record<string, string>; body: string | null }> = [];
  page.on('request', request => {
    if (new URL(request.url()).pathname === '/api/live-rate' || new URL(request.url()).hostname === 'open.er-api.com') {
      requests.push({ url: request.url(), method: request.method(), headers: request.headers(), body: request.postData() });
    }
  });
  const unavailableReply = page.waitForResponse(response => new URL(response.url()).pathname === '/api/live-rate');
  await seedPosition(page);
  expect(await (await unavailableReply).json()).toEqual({ rates: null, asOf: null, available: false });
  const accordion = page.getByTestId('dashboard-disclosures');
  const initialDisclosure = await accordion.evaluate(node => node.outerHTML);
  const before = await storedState(page);
  await expect(page.getByTestId('usd-balance')).toHaveText('$300.00');
  await expect(page.getByTestId('currency-insight-headline')).toHaveText('Currency comparison unavailable.');
  await expect(page.getByTestId('local-balance-figure')).toHaveCount(0);
  await expect(page.getByTestId('currency-rate-figure')).toHaveCount(0);
  await expect(page.getByRole('slider')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Rates By Exchange Rate API', exact: true })).toHaveCount(0);
  await accordion.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(accordion).toHaveAttribute('open', '');
  await expect(accordion.getByText('Rates By Exchange Rate API', { exact: true })).toHaveCount(0);
  await page.keyboard.press('Space');
  await expect(accordion).not.toHaveAttribute('open', '');
  expect(await accordion.evaluate(node => node.outerHTML)).toBe(initialDisclosure);
  expect(await storedState(page)).toEqual(before);
  expect(requests.map(request => [request.url, request.method, request.body])).toEqual([[new URL(page.url()).origin + '/api/live-rate', 'GET', null]]);
  expect(requests[0].headers.cookie).toBeUndefined();
  expect(requests[0].headers.authorization).toBeUndefined();
});

test('JOURNEY-REVIEW-001 item 3 (d): available and unavailable rates preserve equivalent USD and recorded provenance', async ({ page }) => {
  const fixture = REFERENCE_RATE_RESPONSE;
  await useReferenceRateWithNativeTiming(page);
  let response: { available: boolean; rates: typeof fixture.rates | null; asOf: string | null } = fixture;
  const requests: Array<{ url: string; method: string; headers: Record<string, string>; body: string | null }> = [];
  await page.route('**/api/live-rate', async route => {
    const request = route.request();
    requests.push({ url: request.url(), method: request.method(), headers: await request.allHeaders(), body: request.postData() });
    await route.fulfill({ json: response });
  });
  await seedPosition(page);
  const initial = await storedState(page);
  const originalRows = JSON.parse(initial['hedgr:ledger']!).transactions;
  const ledger = () => page.evaluate(() => JSON.parse(localStorage.getItem('hedgr:ledger')!).transactions);
  const receiptMarker = () => page.evaluate(() => JSON.parse(sessionStorage.getItem('hedgr:simulation-receipt')!));
  const samples: Array<{ credit: number; debit: number; remaining: string }> = [];
  const routeRead = (ordinal: number) => expect.poll(() => requests.length).toBe(ordinal);
  for (const available of [false, true]) {
    response = available ? fixture : { rates: null, asOf: null, available: false };
    let reads = requests.length;
    await page.goto('/api/policy');
    const startingState = { ...initial, [key]: 'KES' };
    await page.evaluate(record => {
      sessionStorage.clear();
      localStorage.removeItem('hedgr:reference-rate-last-known');
      localStorage.removeItem('hedgr:reference-rate-history');
      for (const [key, value] of Object.entries(record)) {
        if (value === null) localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      }
    }, startingState);
    await page.goto(home);
    await expect(page.getByTestId('usd-balance')).toHaveText('$300.00');
    await routeRead(++reads);
    const launcher = page.getByRole('button', { name: 'Currency context', exact: true });
    if (available) {
      await launcher.focus();
      await page.keyboard.press('Enter');
      const sheet = page.getByRole('dialog', { name: 'Currency context', exact: true });
      await sheet.locator('summary').press('Enter');
      await expect(sheet.getByText('1 USD = 130.18 KES', { exact: true })).toBeVisible();
      await expect(sheet.getByTestId('currency-rate-figure')).toHaveText('≈ KES 39,055.47');
      await sheet.getByRole('button', { name: 'Back to Home' }).click();
      await expect(launcher).toBeFocused();
    } else {
      await expect(launcher).toHaveCount(0);
      await expect(page.getByTestId('local-balance-figure')).toHaveCount(0);
    }
    expect(requests).toHaveLength(reads);
    expect(await storedState(page)).toEqual(startingState);

    await page.goto('/deposit?journey=class-a-val-002');
    await routeRead(++reads);
    await expect(page.getByText(available ? 'Amount to simulate (KES)' : 'Amount to simulate (USD)', { exact: true })).toBeVisible();
    await page.getByTestId('deposit-amount').fill(available ? '650.92' : '5');
    await expect(page.getByTestId('deposit-balance-change')).toContainText(available ? 'KES 650.92 as +$5.00' : 'USD 5.00 as +$5.00');
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    const depositReceipt = page.getByTestId('deposit-confirmation-region');
    await expect(depositReceipt).toContainText('You added $5.00 to your simulated balance');
    const afterDeposit = await ledger();
    expect(afterDeposit.slice(0, 1)).toEqual(originalRows);
    expect(afterDeposit).toHaveLength(2);
    expect(afterDeposit[1]).toMatchObject({
      type: 'deposit', status: 'settled', amount_usd: 5,
      source_local_currency: available ? 'KES' : 'USD', source_local_amount: available ? 650.92 : 5,
      fx_rate: available ? 21.15759 : 0, amount_zmw: available ? 105.79 : 0,
    });
    if (available) {
      await expect(depositReceipt.locator('dl')).toContainText('1 USD = 130.18 KES');
      await expect(depositReceipt).toContainText('Rate as of 4 December 2026, recorded with this deposit.');
      await expect.poll(async () => (await receiptMarker()).view.provenance).toEqual({
        provider: 'ExchangeRate-API', rate: fixture.rates.KES, code: 'KES', asOf: fixture.asOf, mode: 'live',
      });
      // Change the response and reload the transaction page. The original receipt is immutable.
      response = { ...fixture, asOf: '2026-12-04T00:12:32.000Z', rates: { ...fixture.rates, KES: 145, ZMW: 25 } };
      const restored = await receiptMarker();
      await page.reload();
      await routeRead(++reads);
      await expect(depositReceipt).toContainText('1 USD = 130.18 KES');
      await expect(depositReceipt).toContainText('Rate as of 4 December 2026, recorded with this deposit.');
      await expect(depositReceipt).not.toContainText('145.00');
      expect(await receiptMarker()).toEqual(restored);
      expect(await ledger()).toEqual(afterDeposit);
      response = fixture;
    } else {
      await expect(depositReceipt.getByText('Daily rate', { exact: true })).toHaveCount(0);
      await expect(depositReceipt.getByText('Rates By Exchange Rate API', { exact: true })).toHaveCount(0);
      await expect.poll(async () => (await receiptMarker()).view.provenance).toBeUndefined();
    }

    await page.goto('/withdraw?journey=class-a-val-002');
    await routeRead(++reads);
    if (available) await expect(page.getByTestId('withdraw-fx-block')).toContainText('1 USD = 130.18 KES');
    else await expect(page.getByTestId('withdraw-fx-block')).toContainText('Figures are shown in US dollars only.');
    await page.getByTestId('withdraw-amount').fill('2');
    const withdrawPreview = page.getByTestId('withdraw-balance-preview');
    await expect(withdrawPreview).toContainText('What would remain: $303.00');
    await page.getByRole('button', { name: 'Confirm', exact: true }).click();
    const withdrawReceipt = page.getByTestId('withdraw-status-region');
    await expect(withdrawReceipt).toHaveAttribute('data-status', 'SUCCESS');
    if (available) {
      await expect(withdrawReceipt.locator('dl')).toContainText('1 USD = 130.18 KES');
      await expect(withdrawReceipt).toContainText('Estimate at the daily rate for 4 December 2026.');
    } else {
      await expect(withdrawReceipt.getByText('Daily rate', { exact: true })).toHaveCount(0);
      await expect(withdrawReceipt.getByText('Rates By Exchange Rate API', { exact: true })).toHaveCount(0);
    }
    const afterWithdraw = await ledger();
    expect(afterWithdraw).toHaveLength(3);
    expect(afterWithdraw.slice(0, 2)).toEqual(afterDeposit);
    expect(afterWithdraw[2]).toMatchObject({ type: 'withdrawal', status: 'settled', amount_usd: 2, amount_zmw: 0, fx_rate: 0 });
    samples.push({ credit: afterDeposit[1].amount_usd, debit: afterWithdraw[2].amount_usd, remaining: await page.getByTestId('withdraw-balance-reconciliation').innerText() });
    expect(requests).toHaveLength(reads);
  }
  expect(samples).toEqual(Array.from({ length: 2 }, () => ({ credit: 5, debit: 2, remaining: '$303.00' })));
  for (const request of requests) {
    expect([request.url, request.method, request.body]).toEqual([new URL(page.url()).origin + '/api/live-rate', 'GET', null]);
    expect(request.headers.cookie).toBeUndefined();
    expect(request.headers.authorization).toBeUndefined();
  }
});
