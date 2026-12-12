'use client';

import { useEffect, useState } from 'react';
import { FROZEN_RESEARCH_RATE } from './frozen-research-rate';
import { isFrozenSession } from './reference-rate-history';
import { readLastKnownRate, saveLastKnownRate } from './reference-rate-last-known';
import {
  FRESH_MS, MAX_STALE_MS, resolveReferenceRate, validateRateSnapshot,
  type RateSnapshot, type ReferenceRate,
} from './reference-rate';

const LOADING: ReferenceRate = { mode: 'unavailable', reason: 'loading' };
type RateReading = { rate: ReferenceRate; currentResponse: RateSnapshot | null };
const INITIAL = { rate: LOADING, currentResponse: null } satisfies RateReading;

// Persona and route changes can unmount every reader without ending the document.
const documentAttempts = new WeakMap<Document, Promise<RateSnapshot | null>>();

async function requestReferenceRate(): Promise<RateSnapshot | null> {
  try {
    const response = await fetch('/api/live-rate', {
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
    });
    if (!response.ok) return null;
    const payload = await response.json();
    const now = Date.now();
    const snapshot = payload?.available === true ? validateRateSnapshot(payload, now) : null;
    if (!snapshot || now - Date.parse(snapshot.asOf) >= FRESH_MS) return null;
    saveLastKnownRate(snapshot);
    return snapshot;
  } catch {
    return null;
  }
}

export function useReferenceRate(page: 'home' | 'deposit' | 'withdraw', enabled: boolean, studyEntry = false, ordinaryReset = false): RateReading {
  const [reading, setReading] = useState<RateReading>(INITIAL);

  useEffect(() => {
    if (!enabled) return;
    if (isFrozenSession(studyEntry, ordinaryReset)) {
      setReading({ rate: FROZEN_RESEARCH_RATE, currentResponse: null });
      return;
    }

    let attempt = documentAttempts.get(document);
    if (!attempt) {
      attempt = requestReferenceRate();
      documentAttempts.set(document, attempt);
    }
    let current = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const update = (response: RateSnapshot | null) => {
      if (!current) return;
      const now = Date.now();
      const validated = response && now - Date.parse(response.asOf) < FRESH_MS ? response : null;
      const snapshot = validated ?? readLastKnownRate(now) ?? response;
      const rate = resolveReferenceRate(snapshot, now);
      setReading({ rate, currentResponse: rate.mode === 'live' ? validated : null });
      if (rate.mode === 'live' || rate.mode === 'stale') {
        const boundary = Date.parse(rate.asOf) + (rate.mode === 'live' ? FRESH_MS : MAX_STALE_MS + 1);
        timer = setTimeout(() => update(response), Math.max(1, boundary - now));
      }
    };

    setReading(INITIAL);
    void attempt.then(update);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [enabled, ordinaryReset, page, studyEntry]);

  return enabled ? reading : INITIAL;
}
