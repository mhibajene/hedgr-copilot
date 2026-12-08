import { PROVIDER, validateRateSnapshot, type RateSnapshot, type ReferenceRate } from './reference-rate';

const KEY = 'hedgr:reference-rate-history';

export function readPreviousReferenceRate(previousVisit: number | null): RateSnapshot | null {
  if (previousVisit === null) return null;
  try {
    const stored = JSON.parse(window.localStorage.getItem(KEY) ?? 'null');
    if (stored?.visit !== previousVisit || stored.provider !== PROVIDER) return null;
    return validateRateSnapshot(stored, previousVisit);
  } catch {
    return null;
  }
}

export function recordReferenceRateVisit(visit: number, rate: ReferenceRate): void {
  if (rate.mode !== 'live') return;
  const { rates, asOf, provider } = rate;
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ visit, rates, asOf, provider }));
  } catch {
    // A previous visit without a validated reading has no comparison.
  }
}

export function clearReferenceRateHistory(): void {
  try {
    window.localStorage.removeItem(KEY);
    window.localStorage.removeItem('hedgr:example-rate-history');
  } catch {
    // Historic readings still have to match the previous visit marker.
  }
}

const STUDY_KEY = 'hedgr:simulation-frozen-reference-rate';
let frozenInDocument = false;

export function isFrozenSession(studyEntry: boolean, ordinaryReset: boolean): boolean {
  if (studyEntry || ordinaryReset) {
    frozenInDocument = studyEntry;
    try {
      if (studyEntry) window.sessionStorage.setItem(STUDY_KEY, '1');
      else window.sessionStorage.removeItem(STUDY_KEY);
    } catch { /* The current document still honors explicit study entry. */ }
  }
  try {
    return frozenInDocument || window.sessionStorage.getItem(STUDY_KEY) === '1';
  } catch {
    return frozenInDocument;
  }
}
