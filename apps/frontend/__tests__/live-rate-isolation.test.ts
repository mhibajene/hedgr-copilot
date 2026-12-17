import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import * as preservation from './journey-quality-preservation';

const root = resolve(__dirname, '..');
const source = (name: string) => readFileSync(resolve(root, name), 'utf8');
const adapter = 'lib/live-rate/exchange-rate-api.ts';
const route = 'app/api/live-rate/route.ts';
const row = 'app/(app)/dashboard/LiveRateRow.tsx';
const credit = 'app/(app)/dashboard/RateAttribution.tsx';
const sheet = 'app/(app)/dashboard/CurrencyInsight.tsx';
const dashboard = 'app/(app)/dashboard/page.tsx';
const deposit = 'app/(app)/deposit/page.tsx';
const withdraw = 'app/(app)/withdraw/page.tsx';
const hook = 'lib/live-rate/useReferenceRate.ts';

function sourceFiles(directory: string): string[] {
  return readdirSync(resolve(root, directory), { withFileTypes: true }).flatMap(entry => {
    const name = `${directory}/${entry.name}`;
    return entry.isDirectory() ? sourceFiles(name) : /\.tsx?$/.test(name) ? [name] : [];
  });
}

test('JOURNEY-REVIEW-001 item 3 (e) provider, route and storage stay isolated from ordinary and live paths', () => {
  const production = ['app', 'lib', 'components', 'pages', 'src', 'config'].flatMap(directory => {
    return readdirSync(root).includes(directory) ? sourceFiles(directory) : [];
  });
  const references = (text: RegExp) => production.filter(file => text.test(source(file))).sort();
  expect(references(/open\.er-api\.com/)).toEqual([adapter]);
  expect(references(/live-rate\/exchange-rate-api/)).toEqual([route]);
  expect(references(/['"]\/api\/live-rate['"]/)).toEqual([hook]);
  expect(references(/from ['"][^'"]*useReferenceRate['"]/)).toEqual([dashboard, deposit, withdraw].sort());
  expect(references(/from ['"][^'"]*LiveRateRow['"]/)).toEqual([sheet, dashboard, deposit, withdraw].sort());
  expect(references(/from ['"][^'"]*RateAttribution['"]/)).toEqual([dashboard, deposit, row, withdraw].sort());
  expect(references(/hedgr:reference-rate-(?:last-known|history)|hedgr:simulation-frozen-reference-rate/)).toEqual([
    'lib/live-rate/reference-rate-history.ts', 'lib/live-rate/reference-rate-last-known.ts',
  ]);
  for (const file of sourceFiles('lib/live-rate').filter(name => !/reference-rate-(?:last-known|history)\.ts$/.test(name))) {
    expect(source(file)).not.toMatch(/localStorage|sessionStorage/);
  }
  expect(source(route)).toContain("export const dynamic = 'force-dynamic';");
  expect(source(credit)).toContain('href="https://www.exchangerate-api.com" target="_blank" rel="noopener noreferrer"');
  expect(source(adapter)).toContain("from 'node:process'");
  expect(source(adapter)).not.toMatch(/next:\s*\{|revalidate|Bank of Zambia/);
  expect(source(row)).not.toMatch(/localStorage|sessionStorage|lib\/(?:engine|state|fx|defi)/);
});

test('JOURNEY-REVIEW-001 item 3 rejects missing, duplicated and unrelated source changes before the historical pins', () => {
  const helper = source('__tests__/journey-quality-preservation.ts');
  const editsRaw = helper.match(/const ITEM_3_EDITS: [^\n]+ = (\{[\s\S]*?\n\});/)?.[1];
  expect(editsRaw, 'item 3 exact source reversal map').toBeDefined();
  const edits = JSON.parse(editsRaw!) as Record<string, [string, string][]>;
  expect(Object.keys(edits).sort()).toEqual([dashboard, sheet].sort());
  expect(edits[sheet]).toHaveLength(4);
  expect(edits[dashboard]).toHaveLength(2);
  const reverse = (preservation as Partial<{ reverseDailyRate: (path: string, value: string) => string }>).reverseDailyRate;
  expect(reverse).toBeTypeOf('function');
  const hashes = {
    [sheet]: '89d50ad679391dee40fa99bb916a18de180d77990c4e8e4004c31af7e2786daf',
    [dashboard]: '0dc28d7fda3688e85744b7bf0c01421923734f1854f9e6136ea0ddf0b1d5e537',
  };
  for (const [path, hash] of Object.entries(hashes)) {
    const current = preservation.reversePlanIntentDashboard(path, preservation.reverseReferenceRateRuntime(path, preservation.reversePurposeReadRuntime(path, source(path))));
    expect(createHash('sha256').update(reverse!(path, current)).digest('hex')).toBe(hash);
    for (const [before, after] of edits[path]) {
      expect(() => reverse!(path, current.replace(after, () => before))).toThrow(`Item 3 literal count mismatch: ${path}`);
      expect(() => reverse!(path, current + after)).toThrow(`Item 3 literal count mismatch: ${path}`);
    }
    expect(() => reverse!(path, current + '\n')).toThrow(`Item 3 unrelated source drift: ${path}`);
  }
  expect(() => preservation.assertJourneySourceReversals()).not.toThrow();
});

test('PLAN-INTENT-001 Dashboard reversal is exact before the JOURNEY-REVIEW-001 pins', () => {
  const { PLAN_INTENT_DASHBOARD_EDITS: edits, reversePlanIntentDashboard: reverse } = preservation;
  expect(Object.keys(edits).sort()).toEqual([
    'app/(app)/dashboard/ExampleLineChart.tsx',
    'app/(app)/dashboard/PositionLine.tsx',
    dashboard,
    'app/(app)/dashboard/synthetic-home.module.css',
  ]);
  for (const [path, pairs] of Object.entries(edits)) {
    const raw = preservation.reverseReferenceRateRuntime(path, preservation.reversePurposeReadRuntime(path, source(path)));
    const countMismatch = `PLAN-INTENT-001 literal count mismatch: ${path}`;
    const drift = `PLAN-INTENT-001 unrelated Dashboard drift: ${path}`;
    expect(reverse(path, raw)).not.toBe(raw);

    for (const [index, [before, after]] of pairs.entries()) {
      expect(before, `before literal ${index + 1} in ${path}`).not.toBe('');
      expect(after, `after literal ${index + 1} in ${path}`).not.toBe('');
      expect(raw.split(after)).toHaveLength(2);
      expect(() => reverse(path, raw.replace(after, () => before))).toThrow(countMismatch);
      expect(() => reverse(path, raw + after)).toThrow(countMismatch);
      const wrong = pairs.map((pair, position) => position === index ? [before + '!', after] as const : pair);
      expect(() => reverse(path, raw, { ...edits, [path]: wrong })).toThrow(drift);
    }

    expect(() => reverse(path, raw + '\n')).toThrow(drift);
    expect(() => reverse(path, '/* drift */\n' + raw)).toThrow(drift);
  }
});

test('R1 reversal rejects missing, duplicated and unrelated source changes before the historical pins', () => {
  const { PURPOSE_READ_EDITS: edits, reversePurposeReadRuntime: reverse } = preservation;
  expect(Object.keys(edits).sort()).toEqual([dashboard, sheet].sort());
  for (const [path, pairs] of Object.entries(edits)) {
    const raw = source(path);
    expect(pairs).toHaveLength(2);
    expect(() => preservation.reverseReferenceRateRuntime(path, reverse(path, raw))).not.toThrow();
    for (const [before, after] of pairs) {
      expect(raw.split(after)).toHaveLength(2);
      expect(() => reverse(path, raw.replace(after, () => before))).toThrow(`PLAN-INTENT-READ-001 literal count mismatch: ${path}`);
      expect(() => reverse(path, raw + after)).toThrow(`PLAN-INTENT-READ-001 literal count mismatch: ${path}`);
    }
    expect(() => reverse(path, raw + '\n')).toThrow(`PLAN-INTENT-READ-001 unrelated source drift: ${path}`);
  }
});
