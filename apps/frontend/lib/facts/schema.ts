// Owned and versioned by the Stability Engine (ADR 0028 decision 2).
// Any field or source change bumps FACT_SCHEMA_VERSION.
export const FACT_SCHEMA_VERSION = 'fact-schema-v1' as const;

export const FACT_SOURCES = ['fixture', 'user-declared'] as const;
export type FactSource = (typeof FACT_SOURCES)[number];

/** An ISO 4217 alpha-3 currency code. */
export type CurrencyCode = Uppercase<string>;

export type Money = {
  /** Integer minor units. */
  readonly amountMinor: number;
  readonly currency: CurrencyCode;
};

export type Fact<T> = {
  readonly value: T;
  readonly source: FactSource;
  /** Observation time. */
  readonly asOf: string;
  readonly access: 'read-only';
  readonly schemaVersion: typeof FACT_SCHEMA_VERSION;
};
