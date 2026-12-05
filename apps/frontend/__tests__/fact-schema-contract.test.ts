import { expect, test } from 'vitest';
import { FACT_SCHEMA_VERSION, FACT_SOURCES, type Fact, type Money } from '../lib/facts/schema';

test('FACT-SCHEMA-01 exports the engine-owned fact schema version and closed source set', () => {
  expect(FACT_SCHEMA_VERSION).toBe('fact-schema-v1');
  expect(FACT_SOURCES).toStrictEqual(['fixture', 'user-declared']);
});

test('FACT-SCHEMA-02 Money and Fact require currency and provenance', () => {
  const money = { amountMinor: 100, currency: 'XTS' } satisfies Money;
  const fact = {
    value: money,
    source: 'fixture',
    asOf: '2026-12-01T00:00:00.000Z',
    access: 'read-only',
    schemaVersion: FACT_SCHEMA_VERSION,
  } satisfies Fact<Money>;

  expect(({ ...fact, source: 'user-declared' } satisfies Fact<Money>).value).toBe(money);

  // @ts-expect-error Money requires a currency tag.
  void ({ amountMinor: 100 } satisfies Money);
  // @ts-expect-error Currency codes must be uppercase.
  void ({ amountMinor: 100, currency: 'usd' } satisfies Money);
  // @ts-expect-error Facts require an observation time.
  void ({ value: money, source: 'fixture', access: 'read-only', schemaVersion: FACT_SCHEMA_VERSION } satisfies Fact<Money>);
  // @ts-expect-error FactSource is closed.
  void ({ ...fact, source: 'provider' } satisfies Fact<Money>);
});
