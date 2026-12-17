import { expect, test, type Page } from '@playwright/test';
import { DAILY_DATE, REFERENCE_RATE_NOW, REFERENCE_RATE_RESPONSE, dailyRateLine, routeReferenceRate } from './helpers/reference-rate';
import { SIMULATION_INTENT_KEY } from '../lib/state/simulation-intent';

const home = '/dashboard-synthetic-journey';
const previousDate = '3 December 2026';
const glanceDifferent = "This portion is shown at today's daily rate, compared with the daily rate at your last visit.";
const glanceSame = "This portion is shown at today's daily rate, the same daily rate as at your last visit.";
const purpose = 'You chose a reason for this portion.';
const sameRate = 'The same $5.00 shows as ZMW 105.79 at the 3 December 2026 rate and at the 4 December 2026 rate, because the two daily rates are the same.';
const launcher = (page: Page) => page.getByRole('button', { name: 'Currency context', exact: true });
const line = (page: Page) => page.locator('[data-component="RateLine"]');
const dialog = (page: Page) => page.getByRole('dialog', { name: 'Currency context', exact: true });
const meaning = (page: Page) => dialog(page).locator('section').filter({ has: page.getByRole('heading', { name: 'What this means', exact: true }) });

async function visitAndReturn(page: Page, prior: number) {
  const day = 24 * 60 * 60 * 1000;
  await page.clock.setFixedTime(new Date(REFERENCE_RATE_NOW.getTime() - day));
  await routeReferenceRate(page, {
    ...REFERENCE_RATE_RESPONSE,
    asOf: new Date(Date.parse(REFERENCE_RATE_RESPONSE.asOf) - day).toISOString(),
    rates: { ...REFERENCE_RATE_RESPONSE.rates, ZMW: prior },
  });
  await page.goto(home);
  await expect(page.getByTestId('usd-balance')).toHaveText('$5.00');
  await expect(line(page)).toContainText(previousDate);
  await expect(page.getByText(glanceDifferent, { exact: true })).toHaveCount(0);
  await expect(page.getByText(glanceSame, { exact: true })).toHaveCount(0);
  await page.clock.setFixedTime(REFERENCE_RATE_NOW);
  await routeReferenceRate(page);
  await page.goto(home);
  await expect(line(page)).toHaveText(dailyRateLine('ZMW'));
}

test.beforeEach(async ({ context, page }) => {
  await context.route('**/*', route => ['localhost', '127.0.0.1', '::1'].includes(new URL(route.request().url()).hostname) ? route.continue() : route.abort());
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/login');
  await page.getByPlaceholder('you@example.com').fill('purpose-currency-read@hedgr.test');
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.evaluate(() => {
    localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [{
      txn_ref: 'purpose-currency-deposit', type: 'deposit', status: 'settled',
      amount_zmw: 100, amount_usd: 5, fx_rate: 20, created_at: 1000, updated_at: 1000,
    }] }));
  });
});

for (const [choice, width] of [['Something unexpected', 1440], ['A planned purchase', 390]] as const) {
  test(`R1 ${choice}: shared text is immediate, adjacent and accessible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await visitAndReturn(page, 21);
    await expect(page.getByText(glanceDifferent, { exact: true })).toHaveCount(0);
    await page.getByRole('radio', { name: choice, exact: true }).click();
    const read = line(page).locator('+ p');
    await expect(read).toHaveText(glanceDifferent);
    expect(await read.evaluate(node => ({
      live: node.closest('[aria-live]')?.getAttribute('aria-live') ?? null,
      describedBy: [...document.querySelectorAll('[aria-describedby]')].some(element =>
        node.id && (element.getAttribute('aria-describedby') ?? '').split(/\s+/).includes(node.id)),
    }))).toEqual({ live: null, describedBy: false });
    await expect(launcher(page)).toHaveAccessibleDescription('What if the daily rate moved?');
    await expect(launcher(page)).toHaveAttribute('aria-describedby', 'currency-context-description');
    await launcher(page).focus();
    await page.keyboard.press('Enter');
    await expect(dialog(page)).toBeVisible();
    await expect(meaning(page).locator('p').first()).toHaveText(purpose);
    await expect(meaning(page).locator('p')).toHaveText([
      purpose, `Daily rate on ${previousDate}`, `Daily rate on ${DAILY_DATE}`,
      "The same $5.00 shows as ZMW 105.00 at the 3 December 2026 rate and ZMW 105.79 at the 4 December 2026 rate. The US dollar amount hasn't changed; only the rate has.",
    ]);
    expect((await dialog(page).innerText()).split('Not a live rate')).toHaveLength(2);
    expect((await line(page).innerText()).split('Not a live rate')).toHaveLength(2);
    await page.keyboard.press('Escape');
    await expect(launcher(page)).toBeFocused();
    const [rateBox, readBox] = [await line(page).boundingBox(), await read.boundingBox()];
    expect(readBox!.y).toBeGreaterThanOrEqual(rateBox!.y + rateBox!.height);
    expect(readBox!.x + readBox!.width).toBeLessThanOrEqual(width);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

for (const [label, prior, copy] of [
  ['exactly equal', REFERENCE_RATE_RESPONSE.rates.ZMW, glanceSame],
  ['different but display alike', 21.15758, glanceDifferent],
] as const) {
  test(`R1 paired text for stored rates that are ${label} stays isolated from slider movement`, async ({ page }) => {
    await visitAndReturn(page, prior);
    await page.getByRole('radio', { name: 'A planned purchase', exact: true }).click();
    // Both stored rates render as 21.16 and both derived figures as ZMW 105.79.
    await expect(line(page).locator('+ p')).toHaveText(copy);
    await launcher(page).click();
    const slider = dialog(page).getByRole('slider', { name: 'What if the daily rate moved?' });
    const paired = label === 'exactly equal' ? sameRate :
      "The same $5.00 shows as ZMW 105.79 at the 3 December 2026 rate and ZMW 105.79 at the 4 December 2026 rate. The US dollar amount hasn't changed; only the rate has.";
    const paragraphs = meaning(page).locator('p');
    await expect(paragraphs).toHaveText([purpose, `Daily rate on ${previousDate}`, `Daily rate on ${DAILY_DATE}`, paired]);
    await expect(slider).toHaveAttribute('aria-valuetext', 'Example rate: 1 USD = 21.16 ZMW.');
    await slider.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(slider).toHaveAttribute('aria-valuetext', '10% lower: 1 USD = 19.04 ZMW.');
    await expect(dialog(page).getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 95.21');
    await expect(paragraphs).toHaveText([purpose, `Daily rate on ${previousDate}`, `Daily rate on ${DAILY_DATE}`, paired]);
    await page.keyboard.press('Escape');
    await expect(line(page).locator('+ p')).toHaveText(copy);
  });
}

test('R1 follows a second tab through both reasons and Skip while dialog and slider focus stay in place', async ({ context, page }) => {
  await visitAndReturn(page, REFERENCE_RATE_RESPONSE.rates.ZMW);
  await page.getByRole('button', { name: 'Skip for now', exact: true }).click();
  await launcher(page).click();
  const slider = dialog(page).getByRole('slider');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(meaning(page).getByText(purpose, { exact: true })).toHaveCount(0);

  const other = await context.newPage();
  try {
    await other.goto('/dashboard');
    for (const intent of ['reserve', 'purchase', 'skip'] as const) {
      await other.evaluate(({ key, value }) => localStorage.setItem(key, value), { key: SIMULATION_INTENT_KEY, value: intent });
      await expect(meaning(page).getByText(purpose, { exact: true })).toHaveCount(intent === 'skip' ? 0 : 1);
      await expect(meaning(page).getByText(sameRate, { exact: true })).toHaveCount(intent === 'skip' ? 0 : 1);
      await expect(page.getByText(glanceSame, { exact: true })).toHaveCount(intent === 'skip' ? 0 : 1);
      await expect(dialog(page)).toBeVisible();
      await expect(slider).toBeFocused();
      await expect(slider).toHaveValue('2');
    }
  } finally {
    await other.close();
  }
});
