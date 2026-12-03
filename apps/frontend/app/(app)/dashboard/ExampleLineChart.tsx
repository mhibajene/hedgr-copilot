'use client';

import { createContext, useEffect, useId, useImperativeHandle, useLayoutEffect, useRef, useState, type Ref } from 'react';

/** Optional presentation lookup supplied by Home; position and series facts stay unchanged. */
export const ChartSourceAmountsContext = createContext<ReadonlyMap<string, string>>(new Map());
import { useContext, useSyncExternalStore } from 'react';
import { VIS_SCALE_COPY } from '../../../lib/copy/vis-scale-copy';
import { balanceAt, type PositionEntry } from '../../../lib/state/last-visit';
import { activityText, formatEventDate, mergeDots, placeLabels, selectLabels, type BalanceSample, type ChartEvent } from './lineLabels';
import type { DanielRead } from '../../../lib/engine/daniel-read';
import home from './synthetic-home.module.css';

// Internal own-journey calibration; never a deposit limit or participant label.
const OWN_SCALE_KEY = 'hedgr.simulation.chart-scale';
const ownScaleListeners = new Set<() => void>();
let memoryScale = 1000;
let scaleMemoryOnly = false;
const scaleFloor = () => 1000;

function journeyTier(maximum: number): number {
  let decade = 1000;
  while (maximum > decade * 5) decade *= 10;
  return maximum <= decade ? decade : maximum <= decade * 2 ? decade * 2 : decade * 5;
}
function readOwnSimulationScale(): number {
  if (typeof window === 'undefined') return 1000;
  if (scaleMemoryOnly) return memoryScale;
  try {
    const stored = Number(window.localStorage.getItem(OWN_SCALE_KEY));
    return Number.isFinite(stored) && stored >= 1000 && journeyTier(stored) === stored ? stored : 1000;
  } catch { return memoryScale; }
}
function subscribeOwnSimulationScale(listener: () => void): () => void {
  ownScaleListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === OWN_SCALE_KEY || event.key === null) {
      scaleMemoryOnly = false;
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => { ownScaleListeners.delete(listener); window.removeEventListener('storage', onStorage); };
}
function rememberOwnSimulationScale(value: number): void {
  const next = Math.max(readOwnSimulationScale(), value);
  if (!Number.isFinite(next) || next === readOwnSimulationScale()) return;
  memoryScale = next;
  try { window.localStorage.setItem(OWN_SCALE_KEY, String(next)); scaleMemoryOnly = false; }
  catch { scaleMemoryOnly = true; }
  ownScaleListeners.forEach(listener => listener());
}
export function resetOwnSimulationScale(): void {
  memoryScale = 1000;
  try { window.localStorage.removeItem(OWN_SCALE_KEY); scaleMemoryOnly = false; }
  catch { scaleMemoryOnly = true; }
  ownScaleListeners.forEach(listener => listener());
}

/** §389: decorative reading-derived geometry; the consumer supplies the text alternative. */
function ReadingsLine({ reads }: { reads: readonly Pick<DanielRead, 'asOf' | 'localAmountZmwMinor'>[] }) {
  if (reads.length === 0 || reads.some(read => !Number.isFinite(read.localAmountZmwMinor) || !Number.isFinite(Date.parse(read.asOf)))) {
    throw new RangeError('ExampleLineChart needs non-empty finite readings');
  }
  const values = reads.map(read => read.localAmountZmwMinor);
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  // Normalize geometry before padding so even extreme finite readings stay finite.
  const scale = Math.max(Math.abs(minimum), Math.abs(maximum), 1);
  const low = minimum / scale;
  const high = maximum / scale;
  const padding = high === low ? Math.max(Math.abs(low) * 0.1, 1 / scale) : (high - low) * 0.1;
  const lower = low - padding;
  const span = high + padding - lower;
  const first = Date.parse(reads[0].asOf);
  const elapsed = Date.parse(reads[reads.length - 1].asOf) - first;
  const points = reads.map(read => ({
    x: elapsed === 0 ? 6 : 6 + (Date.parse(read.asOf) - first) / elapsed * 288,
    y: 94 - (read.localAmountZmwMinor / scale - lower) / span * 88,
  }));
  const path = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  return (
    <div className={home.exampleLineChart} aria-hidden="true" data-testid="example-line-chart">
      <svg className={home.exampleLinePlot} viewBox="0 0 300 100" preserveAspectRatio="none" focusable="false">
        <path d={path} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        {points.map((point, index) => <circle key={index} cx={point.x} cy={point.y} r="3" fill="currentColor" />)}
      </svg>
    </div>
  );
}

// §391: exact default Home compatibility; same geometry, markup and settle inputs.
const WIDTH = 1000;
const HEIGHT = 160;
const TOP = 24;
const BOTTOM = 8;

/** Centre the label on the marker, but keep it inside the plot near either edge. */
function visitLabelStyle(ratio: number) {
  if (ratio < 0.2) return { left: `${ratio * 100}%`, transform: 'none' };
  if (ratio > 0.8) return { right: `${(1 - ratio) * 100}%`, transform: 'none' };
  return { left: `${ratio * 100}%` };
}

type LineEvent = { kind: 'entry'; entry: PositionEntry } | { kind: 'visit'; at: number };

/**
 * HOME-EXPERIENCE-001 T3 position line, with HOME-SMALL-FIXES-001 (§355):
 * no max guide, max label, or axis dates. Derived only from completed ledger
 * entries (Activity order) and the last-visit value. Events are evenly spaced;
 * the line after the last visit uses the emphasis colour. Decorative for
 * assistive technology: the Observation states the same facts in words.
 */
function LegacyLine({ entries, lastVisit, settle = 1, visitLabel = 'Your last visit' }: LegacyProps) {
  if (entries.length === 0) {
    return (
      <div className={home.positionLineEmpty} data-testid="dashboard-position-line" data-state="empty">
        <span className={home.positionLineRing} aria-hidden="true" />
        <p>Your line starts with your first deposit</p>
      </div>
    );
  }

  const events: LineEvent[] = entries.map((entry) => ({ kind: 'entry', entry }));
  if (lastVisit !== null) {
    const index = events.findIndex((event) => event.kind === 'entry' && event.entry.at > lastVisit);
    events.splice(index === -1 ? events.length : index, 0, { kind: 'visit', at: lastVisit });
  }

  const max = Math.max(...entries.map((entry) => entry.balanceAfter), 0);
  const seen = lastVisit !== null ? balanceAt(entries, lastVisit) : 0;
  const level = (entry: PositionEntry) =>
    lastVisit !== null && entry.at > lastVisit ? seen + (entry.balanceAfter - seen) * settle : entry.balanceAfter;
  const y = (value: number) =>
    max === 0 ? HEIGHT - BOTTOM : TOP + (1 - value / max) * (HEIGHT - TOP - BOTTOM);
  const x = (index: number) => ((index + 1) / (events.length + 1)) * WIDTH;

  const before: string[] = [`M 0 ${y(0)}`];
  const after: string[] = [];
  const dots: { x: number; y: number }[] = [];
  let visitX: number | null = null;
  let current = 0;
  let target = before;

  events.forEach((event, index) => {
    const ex = x(index);
    if (event.kind === 'visit') {
      target.push(`H ${ex}`);
      visitX = ex;
      target = after;
      target.push(`M ${ex} ${y(current)}`);
      return;
    }
    target.push(`H ${ex}`, `V ${y(level(event.entry))}`);
    current = level(event.entry);
    dots.push({ x: ex, y: y(current) });
  });
  target.push(`H ${WIDTH}`);

  const area = `${[...before, ...after.filter((step) => !step.startsWith('M'))].join(' ')} V ${HEIGHT} H 0 Z`;
  const pct = (value: number, total: number) => `${(value / total) * 100}%`;

  return (
    <div className={home.positionLine} data-testid="dashboard-position-line" data-state="line" aria-hidden="true">
      <div className={home.positionLinePlot}>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" focusable="false">
          <path className={home.positionLineArea} d={area} />
          <path className={home.positionLineBefore} d={before.join(' ')} vectorEffect="non-scaling-stroke" />
          {after.length ? <path className={home.positionLineAfter} d={after.join(' ')} vectorEffect="non-scaling-stroke" /> : null}
          {visitX !== null ? (
            <line className={home.positionLineVisit} x1={visitX} x2={visitX} y1="0" y2={HEIGHT} vectorEffect="non-scaling-stroke" />
          ) : null}
        </svg>
        {dots.map((dot, index) => (
          <span
            key={index}
            className={index === dots.length - 1 ? home.positionLineDotCurrent : home.positionLineDot}
            style={{ left: pct(dot.x, WIDTH), top: pct(dot.y, HEIGHT) }}
          />
        ))}
        {visitX !== null ? (
          <span
            className={home.positionLineVisitLabel}
            style={visitLabelStyle(visitX / WIDTH)}
            data-testid="dashboard-position-line-visit"
          >
            {visitLabel}
          </span>
        ) : null}
      </div>
    </div>
  );
}


export type ChartActions = { focusNewest(): void; openAll(): void };

type ChartProps =
  | { mode?: 'readings'; reads: readonly Pick<DanielRead, 'asOf' | 'localAmountZmwMinor'>[] }
  | ({ mode: 'legacy' } & LegacyProps)
  | { mode: 'step'; series: readonly BalanceSample[]; events: readonly ChartEvent[]; lastVisit?: number | null; settle?: number; example?: boolean; heroAmount?: number; actionsRef?: Ref<ChartActions> };

type OwnSimulationEntries = readonly Pick<PositionEntry, 'id' | 'balanceBefore' | 'balanceAfter'>[];
type OwnSimulationChartProps = Extract<ChartProps, { mode: 'step' }> & { ownSimulation?: OwnSimulationEntries };
const OwnSimulationEntriesContext = createContext<OwnSimulationEntries | undefined>(undefined);

type LegacyProps = { entries: PositionEntry[]; lastVisit: number | null; settle?: number; visitLabel?: string };

/** One shared chart entry point; new interactions are explicitly journey-only. */
export function ExampleLineChart(props: ChartProps | OwnSimulationChartProps) {
  if (props.mode === 'step') {
    return (
      <OwnSimulationEntriesContext.Provider value={'ownSimulation' in props ? props.ownSimulation : undefined}>
        <ActivityLine {...props} />
      </OwnSimulationEntriesContext.Provider>
    );
  }
  if (props.mode === 'legacy') return <LegacyLine {...props} />;
  return <ReadingsLine reads={props.reads} />;
}

function ActivityLine({ series, events, lastVisit = null, settle = 1, example = false, actionsRef }: Extract<ChartProps, { mode: 'step' }>) {
  const ownSimulation = useContext(OwnSimulationEntriesContext);
  const fixedOwn = !example && ownSimulation !== undefined;
  const storedScale = useSyncExternalStore(subscribeOwnSimulationScale, fixedOwn ? readOwnSimulationScale : scaleFloor, scaleFloor);
  const maximum = fixedOwn ? ownSimulation.reduce((high, entry) => Math.max(high,
    Number.isFinite(entry.balanceBefore) ? entry.balanceBefore : 0,
    Number.isFinite(entry.balanceAfter) ? entry.balanceAfter : 0), 1000) : 1000;
  const journeyScale = Math.max(storedScale, journeyTier(maximum));
  useEffect(() => { if (fixedOwn) rememberOwnSimulationScale(journeyScale); }, [fixedOwn, journeyScale]);
  const plot = useRef<HTMLDivElement>(null);
  const listId = useId();
  const [size, setSize] = useState({ plot: 300, screen: 1440, gutter: 12 });
  const [opened, setOpened] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [windowEnd, setWindowEnd] = useState(series.length - 1);
  const [touchHint, setTouchHint] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const selectedCard = useRef<HTMLDivElement>(null);
  const allChanges = useRef<HTMLButtonElement>(null);
  const [focusTarget, setFocusTarget] = useState<'newest' | 'all' | null>(null);
  useImperativeHandle(actionsRef, () => ({
    focusNewest() { setOpened(false); setSelectedId(null); setFocusTarget('newest'); },
    openAll() { setOpened(true); setFocusTarget('all'); },
  }), []);
  useLayoutEffect(() => {
    if (!actionsRef || !focusTarget) return;
    const target = focusTarget === 'newest' ? selectedCard.current : allChanges.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'center' });
    setFocusTarget(null);
  }, [actionsRef, focusTarget]);
  useEffect(() => {
    const coarse = window.matchMedia?.('(pointer: coarse)');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const update = () => setTouchHint(Boolean(coarse?.matches && !reduced?.matches));
    const dismiss = () => setHintDismissed(true);
    update();
    coarse?.addEventListener?.('change', update); reduced?.addEventListener?.('change', update);
    window.addEventListener('keydown', dismiss);
    return () => {
      coarse?.removeEventListener?.('change', update); reduced?.removeEventListener?.('change', update);
      window.removeEventListener('keydown', dismiss);
    };
  }, []);
  useEffect(() => {
    const measure = () => {
      const next = {
        plot: plot.current?.getBoundingClientRect().width || 300,
        screen: window.innerWidth,
        gutter: (parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16) * 0.75,
      };
      setSize(previous => previous.plot === next.plot && previous.screen === next.screen && previous.gutter === next.gutter ? previous : next);
    };
    measure(); window.addEventListener('resize', measure);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    if (plot.current) observer?.observe(plot.current);
    return () => { window.removeEventListener('resize', measure); observer?.disconnect(); };
  }, []);
  if (!series.length || series.some(point => !Number.isFinite(Date.parse(point.at)) || (!fixedOwn && !Number.isFinite(point.value)))) {
    throw new RangeError('ExampleLineChart needs non-empty finite readings');
  }
  if (fixedOwn && ownSimulation.length !== series.length) {
    throw new RangeError('ExampleLineChart needs non-empty finite readings');
  }
  const firstDeposit = events.find(event => event.kind === 'deposit');
  const cards = [...events].filter(event => event.kind !== 'reading').sort((a, b) => b.at - a.at || events.indexOf(b) - events.indexOf(a));
  const selectedIndex = Math.max(0, cards.findIndex(event => event.id === selectedId));
  const selected = cards[selectedIndex];
  const capacity = size.plot >= 768 ? 8 : size.plot >= 240 ? 4 : 2;
  const selectedRealIndex = fixedOwn ? ownSimulation.findIndex(entry => entry.id === selected?.id) : -1;
  let end = Math.min(series.length - 1, Math.max(0, windowEnd));
  let start = Math.max(0, end - capacity + 1);
  // Resize and newly appended entries keep the real selected event in view.
  if (selectedRealIndex < start && selectedRealIndex >= 0) { start = selectedRealIndex; end = Math.min(series.length - 1, start + capacity - 1); }
  else if (selectedRealIndex > end) { end = selectedRealIndex; start = Math.max(0, end - capacity + 1); }
  const firstIndex = series.findIndex(point => lastVisit !== null && Date.parse(point.at) > lastVisit);
  const visitIndex = lastVisit === null ? -1 : firstIndex < 0 ? series.length : firstIndex;
  const slots = series.length + (lastVisit === null ? 0 : 1);
  // Keep the complete 1.5rem tap target inside the plot, including enlarged text.
  const gutter = Math.min(size.plot / 2, size.gutter) / size.plot * 300;
  const x = (index: number) => slots <= 1 ? gutter : gutter + index / (slots - 1) * (300 - gutter * 2);
  const seen = series.filter(point => lastVisit !== null && Date.parse(point.at) <= lastVisit).at(-1)?.value ?? 0;
  const values = series.map(point => lastVisit !== null && Date.parse(point.at) > lastVisit ? seen + (point.value - seen) * settle : point.value);
  // The unopted step modes retain their reading-derived domain exactly.
  const scale = Math.max(...series.map(point => Math.abs(point.value)), 1);
  const low = Math.min(...series.map(point => point.value / scale), ...(lastVisit === null ? [] : [seen / scale]));
  const high = Math.max(...series.map(point => point.value / scale), ...(lastVisit === null ? [] : [seen / scale]));
  const padding = high === low ? Math.max(Math.abs(low) * 0.1, 1 / scale) : (high - low) * 0.1;
  const y = (value: number) => fixedOwn ? 94 - value / journeyScale * 88 : 94 - (value / scale - low + padding) / (high - low + padding * 2) * 88;
  const allPoints = series.map((point, index) => ({ ...point, x: fixedOwn ? 300 - gutter - (end - index) * (300 - 2 * gutter) / capacity : x(index + (visitIndex >= 0 && index >= visitIndex ? 1 : 0)), y: y(values[index]) }));
  const points = fixedOwn ? allPoints.slice(start, end + 1) : allPoints;
  const boundary = fixedOwn ? ownSimulation[start].balanceBefore : 0;
  const rangeValues = fixedOwn ? [boundary, ...ownSimulation.slice(start, end + 1).map(entry => entry.balanceBefore), ...series.slice(start, end + 1).map(point => point.value), ...values.slice(start, end + 1)] : [];
  const fallback = fixedOwn && (!Number.isFinite(journeyScale) || rangeValues.some(value => value < 0 || !Number.isFinite(value)));
  const path = fixedOwn
    ? `M ${gutter} ${y(boundary)} ${points.map(point => `H ${point.x} V ${point.y}`).join(' ')}`
    : points.map((point, index) => index === 0 ? `M ${point.x} ${point.y}` : `H ${point.x} V ${point.y}`).join(' ');
  const occurrences = new Map<number, number>();
  const allLocated = events.filter(event => event.kind !== 'reading').map(event => {
    const occurrence = occurrences.get(event.at) ?? 0;
    occurrences.set(event.at, occurrence + 1);
    const ownIndex = fixedOwn ? ownSimulation.findIndex(entry => entry.id === event.id) : -1;
    const point = fixedOwn ? allPoints[ownIndex] : allPoints.filter(point => Date.parse(point.at) === event.at)[occurrence];
    if (!point) throw new RangeError('ExampleLineChart needs non-empty finite readings');
    return { ...event, x: (point.x / 300) * size.plot, y: point.y };
  });
  const visibleIds = fixedOwn ? new Set(ownSimulation.slice(start, end + 1).map(entry => entry.id)) : null;
  const located = visibleIds ? allLocated.filter(event => visibleIds.has(event.id)) : allLocated;
  const groups = mergeDots(located);
  const noChange = !example && lastVisit !== null && !cards.some(event => event.at > lastVisit);
  const labelAnchor = fixedOwn ? located.filter(event => lastVisit !== null && event.at > lastVisit).at(-1) : null;
  const labelInputs = selectLabels(allLocated, lastVisit, size.screen);
  const labels = example || lastVisit === null ? [] : placeLabels(fixedOwn ? (labelAnchor ? labelInputs.map(label => ({ ...label, id: labelAnchor.id, x: labelAnchor.x })) : []) : labelInputs, size.plot);
  const summaryVisible = labels.length > 0 && size.screen > 360;
  const since = (event: ChartEvent) => lastVisit !== null && event.at > lastVisit && !summaryVisible;
  const eventText = new Map(cards.map(event => [event.id, activityText(event, firstDeposit?.id, example, since(event))]));
  const text = (event: ChartEvent) => eventText.get(event.id)!;
  const title = example ? 'All changes · example dates' : 'All changes';
  // The stack starts newest; the alternative retains the existing history order.
  const listEvents = events.filter(event => event.kind !== 'reading' || event.suffix !== ' · shown above');
  const move = (offset: number) => {
    const next = cards[selectedIndex + offset];
    if (next) {
      setSelectedId(next.id); setHintDismissed(true);
      if (fixedOwn) {
        const q = ownSimulation.findIndex(entry => entry.id === next.id);
        setWindowEnd(q < start ? Math.min(series.length - 1, q + capacity - 1) : q > end ? q : end);
      }
    }
  };
  const selectedPoint = located.find(event => event.id === selected?.id);
  return (
    <div className={home.visualiser} data-testid="example-line-chart" data-vis-scale-state={fixedOwn ? fallback ? 'activity-only' : 'plot' : undefined} data-vis-scale-start={fixedOwn ? start : undefined} data-vis-scale-end={fixedOwn ? end : undefined} data-vis-scale-slots={fixedOwn ? capacity : undefined} data-vis-scale-boundary={fixedOwn ? boundary : undefined}>
      <div ref={plot} className={home.visualiserPlot}>
        {fallback ? <p data-testid="vis-scale-fallback">{VIS_SCALE_COPY.fallback}</p> : <>
        <svg className={home.visualiserSvg} aria-hidden="true" viewBox="0 0 300 100" preserveAspectRatio="none" focusable="false">
          <path className={home.visualiserWash} data-chart-wash d={`${path} V 100 H ${fixedOwn ? gutter : points[0].x} Z`} />
          <path d={path} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          {points.map((point, index) => <g key={index} transform={`translate(${point.x} ${point.y})`} data-series-at={point.at} data-series-value={point.value} data-series-y={point.y} data-series-currency={point.currency} data-event-id={fixedOwn ? ownSimulation[start + index].id : undefined} />)}
        </svg>
        {groups.map(group => <span key={group.events[0].id} aria-hidden="true" data-testid="chart-event-dot" className={home.visualiserPoint} style={{ left: `${group.x / size.plot * 100}%`, top: `${group.events[0].y}%` }} />)}
        {(fixedOwn || !noChange) && selectedPoint ? <span aria-hidden="true" data-chart-selected data-event-id={fixedOwn ? selected?.id : undefined} className={home.visualiserLatest} style={{ left: `${selectedPoint.x / size.plot * 100}%`, top: `${selectedPoint.y}%` }} /> : null}
        {labels.map(label => <span key={label.id} className={home.visualiserLabel} data-chart-label data-placement={label.placement} style={{ left: `${label.left / size.plot * 100}%`, maxWidth: `${label.width}px`, top: `${located.find(event => event.id === label.id)?.y ?? 50}%`, transform: label.placement === 'below' ? `translateY(${1 + label.lane * 3}rem)` : undefined }}>{label.text}</span>)}
        </>}
      </div>
      {!opened && selected ? <div
        className={home.activityStack} data-testid="activity-stack" data-depth={cards.length > 1 ? 'stack' : 'single'}
        onKeyDown={event => {
          setHintDismissed(true);
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? 1 : -1); }
        }}
        onTouchStart={event => { const touch = event.touches[0]; touchStart.current = { x: touch.clientX, y: touch.clientY }; }}
        onTouchEnd={event => {
          const start = touchStart.current; touchStart.current = null;
          const end = event.changedTouches[0];
          if (start && end && Math.abs(end.clientX - start.x) > 40 && Math.abs(end.clientX - start.x) > Math.abs(end.clientY - start.y)) move(end.clientX < start.x ? 1 : -1);
        }}
      >
        <div id={`${listId}-selected`} ref={actionsRef ? selectedCard : undefined} className={actionsRef ? `${home.activityCard} focus-visible:outline focus-visible:outline-2 focus-visible:outline-hedgr-500` : home.activityCard} {...(actionsRef ? { tabIndex: -1, 'aria-label': text(selected).spoken } : {})}>
          {since(selected) ? <p className={home.activityEyebrow} aria-hidden="true">Since your last visit</p> : null}
          <p data-testid="activity-card" aria-hidden="true">{text(selected).visible}</p>
          <p className={`sr-only ${home.activityAnnouncement}`} role="status" aria-live="polite" aria-atomic="true" data-testid="activity-announcement">{text(selected).spoken}</p>
        </div>
        <div className={home.activityControls}>
          <button type="button" aria-controls={`${listId}-selected`} aria-disabled={selectedIndex === cards.length - 1} onClick={() => move(1)}>Earlier change</button>
          <button type="button" aria-controls={`${listId}-selected`} aria-disabled={selectedIndex === 0} onClick={() => move(-1)}>Later change</button>
        </div>
        {touchHint && !hintDismissed && selectedIndex < cards.length - 1 ? <p className={home.activityHint}>Swipe to see earlier changes</p> : null}
      </div> : null}
      <div className={home.visualiserHeading}><button ref={actionsRef ? allChanges : undefined} type="button" className={home.visualiserToggle} aria-expanded={opened} aria-controls={listId} onClick={() => setOpened(!opened)}>{title}</button></div>
      <ol id={listId} data-testid="chart-event-list" aria-label={title} className={home.visualiserList} hidden={!opened}>
        {listEvents.map(event => <li key={event.id} id={`${listId}-${event.id}`} data-testid={event.testId} aria-label={event.kind === 'reading' ? undefined : text(event).spoken}>
          {event.kind === 'reading' ? <>{event.prefix}<time dateTime={new Date(event.at).toISOString()}>{formatEventDate(event.at, example)}</time>{event.suffix}</> : <span aria-hidden="true">{text(event).type} · <time dateTime={new Date(event.at).toISOString()}>{text(event).date}</time> · {text(event).sign}{text(event).visibleAmount}</span>}
        </li>)}
      </ol>
    </div>
  );
}
