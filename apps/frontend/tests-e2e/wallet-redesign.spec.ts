import { useReferenceRateFixture } from './helpers/reference-rate';
import { expect, test, type Page } from '@playwright/test';

const home = '/dashboard-synthetic-journey';
async function seed(page: Page) {
  await page.goto('/login');
  await page.getByPlaceholder('you@example.com').fill('wallet-redesign@hedgr.test');
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
  await page.evaluate(() => {
    const now = Date.now();
    localStorage.setItem('hedgr:ledger', JSON.stringify({ version: 2, transactions: [
      { txn_ref: 'redesign-deposit', type: 'deposit', status: 'settled', amount_zmw: 10000, amount_usd: 500, fx_rate: 20, created_at: now - 2000, updated_at: now - 2000 },
      { txn_ref: 'redesign-withdraw', type: 'withdrawal', status: 'settled', amount_zmw: 0, amount_usd: 200, fx_rate: 20, created_at: now - 1000, updated_at: now - 1000 },
    ] }));
    localStorage.setItem('hedgr:wallet', JSON.stringify({ state: { usdBalance: 300 }, version: 0 }));
    localStorage.setItem('hedgr.simulation.display-currency', 'ZMW');
    // HOME-EXPERIENCE-001 T3: a known last Home visit after the seeded entries.
    localStorage.setItem('hedgr:last-home-visit', String(now));
  });
  await page.goto(home);
  await expect(page.getByTestId('usd-balance')).toHaveText('$300.00');
}
async function financialState(page: Page) {
  return page.evaluate(() => ['hedgr:ledger', 'hedgr:wallet'].map(key => localStorage.getItem(key)));
}
test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => ['localhost', '127.0.0.1', '::1'].includes(new URL(route.request().url()).hostname) ? route.continue() : route.abort());
});

test('research baseline: navigation, dialog focus, currency and event reconciliation preserve financial state', async ({ page }, testInfo) => {
  await useReferenceRateFixture(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await seed(page);
  const before = await financialState(page);
  await expect(page.getByRole('heading', { name: 'Your simulation', exact: true })).toBeVisible();
  await expect(page.getByTestId('engine-posture-context')).toHaveText('No changes since your last visit');
  await expect(page.getByRole('link', { name: 'See the activity', exact: true })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'View Activity', exact: true })).toHaveAttribute('href', '/activity?journey=class-a-val-002');
  await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Activity', exact: true })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('home-390.png'), fullPage: true });
  await page.setViewportSize({ width: 458, height: 956 });
  await page.screenshot({ path: testInfo.outputPath('home-reference.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  const trigger = page.getByRole('button', { name: 'Currency context', exact: true });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: 'Currency context', exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByTestId('currency-rate-card')).toContainText('$300.00');
  await expect(dialog.getByTestId('currency-rate-figure')).toHaveText('≈ ZMW 6,347.28');
  await page.screenshot({ path: testInfo.outputPath('currency-390.png') });
  await page.setViewportSize({ width: 458, height: 956 });
  await page.screenshot({ path: testInfo.outputPath('currency-reference.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await dialog.getByText('How this is calculated', { exact: true }).click();
  await expect(dialog).toContainText('Each US dollar amount is converted at that rate.');
  await dialog.getByText('How this is calculated', { exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Back to Home' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByText('How this is calculated', { exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await page.getByRole('combobox', { name: 'Display currency for this simulation' }).selectOption('KES');
  await expect(page.getByTestId('local-balance')).toContainText('KES 39,055.47');
  expect(await financialState(page)).toEqual(before);
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Activity', exact: true }).click();
  await expect(page).toHaveURL(/activity\?journey=class-a-val-002/);
  await expect(page.getByTestId('activity-reconciliation-remaining')).toHaveText('$300.00');
  await page.getByTestId('activity-row-withdraw').click();
  const detail = page.locator('details[open]');
  await expect(detail).toContainText('Before$500.00');
  await expect(detail).toContainText('After$300.00');
  await page.screenshot({ path: testInfo.outputPath('activity-390.png'), fullPage: true });
  await page.setViewportSize({ width: 458, height: 956 });
  await page.screenshot({ path: testInfo.outputPath('activity-reference.png') });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByTestId('filter-withdrawals').click();
  await expect(page.getByTestId('activity-row-deposit')).toHaveCount(0);
  await expect(page.getByTestId('activity-day-balance').first()).toHaveText('Balance $300.00');
  expect(await financialState(page)).toEqual(before);
  await page.goto('/dashboard');
  // HOME-EXPERIENCE-001 T1: default Home shares the canonical title; currency context stays journey-only.
  await expect(page.getByRole('heading', { name: 'Your position', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Currency context', exact: true })).toHaveCount(0);
  await page.goto(`${home}?scenario=unavailable-data`);
  await expect(page.getByRole('button', { name: 'Currency context', exact: true })).toHaveCount(0);
});

test('polished Home accordions preserve keyboard operation, planning and research disclosures', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seed(page);
  const before = await financialState(page);
  await expect(page.getByTestId('research-planning-targets')).toHaveCount(0);
  const disclosures = page.getByTestId('dashboard-disclosures');
  await expect(disclosures).not.toHaveAttribute('open');
  await disclosures.locator(':scope > summary').focus();
  await page.keyboard.press('Enter');
  await expect(disclosures).toHaveAttribute('open', '');
  await expect(disclosures.locator(':scope > summary')).toBeFocused();
  await expect(disclosures).toContainText('This research prototype is not a live service. The display currency preference changes illustrative simulation estimates only.');
  await expect(disclosures).toContainText('This research walkthrough creates no real financial exposure. It does not hold assets, accept real deposits, or move money.');
  await expect(disclosures).toContainText('This research prototype is not a bank account and does not accept deposits. No real money is held or moved.');
  await page.screenshot({ path: testInfo.outputPath('home-accordions-open-390.png'), fullPage: true });
  for (const accordion of [disclosures]) {
    const summary = accordion.locator(':scope > summary');
    await summary.focus();
    await page.keyboard.press('Space');
    await expect(accordion).not.toHaveAttribute('open');
    await expect(summary).toBeFocused();
  }
  await expect(disclosures.locator('[data-disclosure-key="risk-warning"]')).not.toBeVisible();
  // Preserve planning copy and keyboard behaviour on ordinary Home.
  await page.goto('/dashboard');
  const planning = page.getByTestId('dashboard-planning-targets');
  const planningSummary = planning.locator(':scope > summary');
  await expect(planningSummary).toContainText('Targets only · No money moved');
  for (const accordion of [planning]) {
    await expect(accordion).not.toHaveAttribute('open');
    const summary = accordion.locator(':scope > summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(accordion).toHaveAttribute('open', '');
    await expect(summary).toBeFocused();
  }
  for (const label of ['Now', 'Reserve', 'Growth']) {
    await expect(planning.getByText(label, { exact: true }).first()).toBeVisible();
  }
  await expect(planning.getByTestId('engine-allocation-boundary')).toHaveText('These are planning purposes, not separate balances. They do not divide or move simulated money.');
  const values = planning.getByTestId('engine-allocation-values-details');
  await values.locator(':scope > summary').focus();
  await page.keyboard.press('Space');
  await expect(values).toHaveAttribute('open', '');
  await expect(values).toContainText('The percentages show how the plan is divided in this example. No real money is split or moved.');
  for (const key of ['coreTargetPct', 'liquidityTargetPct', 'yieldCapPct']) {
    await expect(values.getByTestId(`engine-allocation-band-${key}`)).toBeVisible();
  }
  await planningSummary.focus();
  await page.keyboard.press('Space');
  await expect(planning).not.toHaveAttribute('open');
  await expect(planningSummary).toBeFocused();
  await expect(planning.getByTestId('engine-allocation-boundary')).not.toBeVisible();
  await page.goto(home);
  expect(await financialState(page)).toEqual(before);
});

test('Shared baseline supports both journeys while preserving query-route eligibility', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await seed(page);
  const before = await financialState(page);
  await page.goto('/dashboard?journey=class-a-val-002');
  await expect(page.getByRole('heading', { name: 'Your simulation', exact: true })).toBeVisible();
  await expect(page.getByRole('main')).toHaveCSS('background-color', 'rgb(250, 248, 245)');
  await expect(page.getByTestId('usd-balance')).toHaveText('$300.00');
  await expect(page.getByTestId('research-planning-targets')).toHaveCount(0);
  await expect(page.getByTestId('planning-read-card')).toBeVisible();
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Activity', exact: true }).click();
  await expect(page).toHaveURL(/activity\?journey=class-a-val-002/);
  await expect(page.getByRole('main')).toHaveCSS('background-color', 'rgb(250, 248, 245)');
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Settings', exact: true }).click();
  await expect(page).toHaveURL(/settings\?journey=class-a-val-002/);
  await expect(page.getByRole('main')).toHaveCSS('background-color', 'rgb(250, 248, 245)');
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page.getByRole('main')).toHaveCSS('background-color', 'rgb(250, 248, 245)');
  for (const route of ['/dashboard', `${home}?scenario=unavailable-data`]) {
    await page.goto(route);
    await expect(page.getByRole('main')).toHaveCSS('background-color', 'rgb(250, 248, 245)');
    await expect(page.getByTestId('research-planning-targets')).toHaveCount(0);
    await expect(page.getByTestId('dashboard-planning-targets')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Your position', exact: true })).toBeVisible();
  }
  expect(await financialState(page)).toEqual(before);
});

test('research Home, Activity and dialog reflow at narrow/enlarged and desktop widths', async ({ page }, testInfo) => {
  await useReferenceRateFixture(page);
  await seed(page);
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const size of ['100%', '200%']) {
      await page.evaluate(size => { document.documentElement.style.fontSize = size; }, size);
      for (const id of ['dashboard-disclosures']) {
        const details = page.getByTestId(id);
        if (!(await details.evaluate(el => (el as HTMLDetailsElement).open))) {
          await details.locator(':scope > summary').click();
        }
        await expect(details).toHaveAttribute('open', '');
      }
      const balance = await page.getByTestId('dashboard-balance').boundingBox();
      const observation = await page.getByTestId('dashboard-current-status').boundingBox();
      expect(balance).not.toBeNull();
      expect(observation).not.toBeNull();
      if (width < 1024) {
        expect(observation!.y).toBeGreaterThan(balance!.y + balance!.height);
      } else {
        expect(observation!.y).toBeGreaterThan(balance!.y + balance!.height);
      }
      const overflow = await page.evaluate(() => Array.from(document.querySelectorAll('body *')).filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && (rect.right > window.innerWidth + 1 || rect.left < -1);
      }).map(el => ({ tag: el.tagName, class: el.className, text: el.textContent?.slice(0, 80) })));
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${width}px at ${size}: ${JSON.stringify(overflow)}`).toBe(true);
      await page.getByRole('button', { name: 'Currency context', exact: true }).click();
      expect(await page.getByRole('dialog').evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
      await page.getByRole('button', { name: 'Back to Home' }).click();
      await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Activity', exact: true }).click();
      await page.getByTestId('activity-row-withdraw').click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `Activity ${width}px at ${size}`).toBe(true);
      await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Home', exact: true }).click();
    }
    await page.evaluate(() => { document.documentElement.style.fontSize = '100%'; });
    await page.screenshot({ path: testInfo.outputPath(`home-${width}.png`), fullPage: true });
  }
});

test('Posture and percentage regions identify illustrative values before the reading', async ({ page }) => {
  await seed(page);
  const label = 'Illustrative example values, not live targets or advice';
  for (const route of [home, '/dashboard?journey=class-a-val-002', '/dashboard']) {
    await page.goto(route);
    if (route !== '/dashboard') {
      await expect(page.getByTestId('research-planning-targets')).toHaveCount(0);
      await expect(page.getByTestId('planning-read-card')).toBeVisible();
      await page.goto('/dashboard');
    }
    // The native planning disclosure remains the visibility and keyboard boundary.
    const planning = page.getByTestId('dashboard-planning-targets');
    const summary = planning.locator(':scope > summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    const details = page.getByTestId('engine-allocation-values-details');
    await expect(details.getByText(label, { exact: true })).not.toBeVisible();
    await details.locator(':scope > summary').focus();
    await page.keyboard.press('Enter');
    await expect(details.getByText(label, { exact: true })).toBeVisible();
    await expect(details.getByText(label, { exact: true })).toHaveCount(1);
    expect(await details.getByText(label, { exact: true }).evaluate(el => Boolean(el.compareDocumentPosition(document.querySelector('[data-testid="engine-allocation-structure"]')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
    await expect(details.getByTestId('engine-allocation-structure')).toHaveText(/Now\s*50%\s*Reserve\s*30%\s*Growth\s*20%/);
    await expect(page.getByTestId('dashboard-current-status').getByText(label, { exact: true })).toHaveCount(0);
  }
});

test('Review snapshot removes authored freshness and preserves local-view facts', async ({ page }) => {
  await seed(page);
  await page.goto('/dashboard');
  const education = page.getByTestId('dashboard-education');
  await education.locator(':scope > summary').focus();
  await page.keyboard.press('Enter');
  const snapshot = page.getByTestId('engine-stability-review-snapshot');
  const label = 'Illustrative example values, not live targets or advice';
  await expect(snapshot.getByText(label, { exact: true })).toBeVisible();
  await expect(snapshot.getByText(label, { exact: true })).toHaveCount(1);
  await expect(snapshot.getByText('Simulation date', { exact: true })).toHaveCount(0);
  await expect(snapshot.getByTestId('engine-stability-review-snapshot-updated-at')).toHaveCount(0);
  await expect(snapshot.getByText('Last viewed locally', { exact: true })).toBeVisible();
  const details = snapshot.getByTestId('engine-stability-review-details');
  await expect(details).not.toHaveAttribute('open', '');
  await details.locator(':scope > summary').focus();
  await page.keyboard.press('Enter');
  await expect(snapshot).not.toContainText('Snapshot reflects current system targets as of');
  await expect(snapshot.getByTestId('engine-stability-review-snapshot-stance')).toHaveText('Where things stand: within the usual range');
  await expect(snapshot.getByTestId('engine-stability-review-last-viewed-locally')).not.toBeEmpty();
});
