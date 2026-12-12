import { PROVIDER, type ReferenceRate } from './reference-rate';

export const FROZEN_RESEARCH_RATE = Object.freeze({
  mode: 'frozen',
  provider: PROVIDER,
  asOf: '2026-12-04T00:02:32.000Z',
  rates: Object.freeze({ ZMW: 21.15759, KES: 130.18491, NGN: 1366.173231, GHS: 11.892557, PHP: 64.134547 }),
} satisfies ReferenceRate);
