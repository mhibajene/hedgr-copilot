import { z } from 'zod';
import { estimateCents, formatRateCents } from '../narrative/simulation-currency-insight';

export const REFERENCE_CURRENCIES = ['ZMW', 'KES', 'NGN', 'GHS', 'PHP'] as const;
export type ReferenceCurrency = typeof REFERENCE_CURRENCIES[number];
export const PROVIDER = 'ExchangeRate-API';
export const FRESH_MS = 48 * 60 * 60 * 1000;
export const MAX_STALE_MS = 7 * 24 * 60 * 60 * 1000;

// Shared by the provider adapter, browser response and stored-snapshot parsers.
// Both edges of each band are inclusive.
export const referenceRatesSchema = z.object({
  ZMW: z.number().finite().min(10).max(60),
  KES: z.number().finite().min(50).max(400),
  NGN: z.number().finite().min(300).max(5000),
  GHS: z.number().finite().min(3).max(60),
  PHP: z.number().finite().min(20).max(150),
});

const snapshotSchema = z.object({ rates: referenceRatesSchema, asOf: z.string() });
export type RateSnapshot = z.infer<typeof snapshotSchema>;
export type ReferenceRate =
  | (RateSnapshot & { mode: 'live' | 'stale' | 'frozen'; provider: typeof PROVIDER })
  | { mode: 'unavailable'; reason: 'loading' | 'failed' };
export type RateProvenance = {
  rate: number;
  code: ReferenceCurrency;
  asOf: string;
  mode: Exclude<ReferenceRate['mode'], 'unavailable'>;
  provider: typeof PROVIDER;
};

export function validateRateSnapshot(input: unknown, now: number): RateSnapshot | null {
  const parsed = snapshotSchema.safeParse(input);
  if (!parsed.success) return null;
  const time = Date.parse(parsed.data.asOf);
  if (!Number.isFinite(time) || time > now || new Date(time).toISOString() !== parsed.data.asOf) return null;
  return parsed.data;
}

export function resolveReferenceRate(snapshot: RateSnapshot | null, now: number): ReferenceRate {
  if (!snapshot) return { mode: 'unavailable', reason: 'failed' };
  const age = now - Date.parse(snapshot.asOf);
  if (age < 0 || age > MAX_STALE_MS) return { mode: 'unavailable', reason: 'failed' };
  return { ...snapshot, mode: age < FRESH_MS ? 'live' : 'stale', provider: PROVIDER };
}

export function provenanceOf(rate: ReferenceRate, code: ReferenceCurrency): RateProvenance | null {
  if (rate.mode === 'unavailable') return null;
  return { rate: rate.rates[code], code, asOf: rate.asOf, mode: rate.mode, provider: rate.provider };
}

export function computeOwnFigure(usd: number, code: ReferenceCurrency, rate: ReferenceRate, step: -1 | 0 | 1 = 0): string | null {
  if (rate.mode === 'unavailable' || !Number.isFinite(usd)) return null;
  const cents = estimateCents(Math.abs(usd), rate.rates[code], step);
  return `${code} ${usd < 0 && cents !== 0n ? '-' : ''}${formatRateCents(cents)}`;
}

export function validateRateProvenance(input: unknown, now: number): RateProvenance | null {
  if (!input || typeof input !== 'object' || !('code' in input) || !('rate' in input) ||
      !('asOf' in input) || !('mode' in input) || !('provider' in input)) return null;
  const { code, rate, asOf, mode, provider } = input;
  const currency = REFERENCE_CURRENCIES.find(candidate => candidate === code);
  if (!currency || (mode !== 'live' && mode !== 'stale' && mode !== 'frozen') || provider !== PROVIDER ||
      typeof rate !== 'number' || !referenceRatesSchema.shape[currency].safeParse(rate).success ||
      typeof asOf !== 'string') return null;
  const time = Date.parse(asOf);
  if (!Number.isFinite(time) || time > now || new Date(time).toISOString() !== asOf) return null;
  return { code: currency, rate, asOf, mode, provider };
}
