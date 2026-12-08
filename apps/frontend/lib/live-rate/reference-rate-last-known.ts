import { MAX_STALE_MS, validateRateSnapshot, type RateSnapshot } from './reference-rate';

const KEY = 'hedgr:reference-rate-last-known';

export function readLastKnownRate(now: number): RateSnapshot | null {
  try {
    const snapshot = validateRateSnapshot(JSON.parse(window.localStorage.getItem(KEY) ?? 'null'), now);
    return snapshot && now - Date.parse(snapshot.asOf) <= MAX_STALE_MS ? snapshot : null;
  } catch {
    return null;
  }
}

export function saveLastKnownRate(snapshot: RateSnapshot): void {
  try {
    const existing = readLastKnownRate(Date.now());
    if (!existing || existing.asOf <= snapshot.asOf) {
      window.localStorage.setItem(KEY, JSON.stringify(snapshot));
    }
  } catch {
    // The current response is still usable when the browser blocks storage.
  }
}
