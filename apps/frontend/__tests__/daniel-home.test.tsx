// @vitest-environment jsdom

import React from "react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import type { EnginePosture, EngineState } from "../lib/engine/types";
import type { DanielRead, DanielReadInput } from "../lib/engine/daniel-read";

(globalThis as typeof globalThis & { React: typeof React }).React = React;

// §359 CLASS-A-VAL-002-STABILITY-DANIEL-HOME-001 — Daniel's Engine read on Home.
// §362 CLASS-A-VAL-002-HOME-EXAMPLE-PICKER-001 — Daniel only on the journey Home, by `example=daniel`.

const homeMocks = vi.hoisted(() => ({
  transactions: [] as Array<{
    txn_ref: string;
    type: "deposit" | "withdrawal";
    status: "pending" | "settled" | "failed";
    amount_zmw: number;
    amount_usd: number;
    fx_rate: number;
    created_at: number;
    updated_at: number;
  }>,
  clearLedger: vi.fn(),
  danielOverride: null as DanielRead | null,
  timelineOverride: null as readonly DanielRead[] | null,
}));

// Presentation boundary: tests may substitute a sentinel read to prove Home renders the
// Engine result verbatim (no parsing of localDisplay, no second conversion).
vi.mock("../lib/state/daniel-home-fixture", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../lib/state/daniel-home-fixture")>();
  return {
    ...actual,
    get DANIEL_HOME_READ() {
      return homeMocks.danielOverride ?? actual.DANIEL_HOME_READ;
    },
    get DANIEL_HOME_TIMELINE() {
      const timeline = (actual as typeof actual & { DANIEL_HOME_TIMELINE?: readonly DanielRead[] }).DANIEL_HOME_TIMELINE;
      return homeMocks.timelineOverride ?? (homeMocks.danielOverride ? timeline?.map((read, index) =>
        index === 2 ? homeMocks.danielOverride ?? read : read
      ) : timeline);
    },
  };
});

vi.mock("../lib/hooks/useBalance", () => ({ useBalance: vi.fn() }));
vi.mock("../lib/defi", () => ({
  defiAdapter: { getNetApy: vi.fn(() => Promise.resolve(0.05)) },
}));
vi.mock("../lib/state/ledger", () => ({
  useLedgerStore: vi.fn(
    (selector: (state: { transactions: unknown[]; clear: () => void }) => unknown) =>
      selector({ transactions: homeMocks.transactions, clear: homeMocks.clearLedger })
  ),
}));
vi.mock("../lib/engine/useEngineState", () => ({ useEngineState: vi.fn() }));
vi.mock("../lib/policy/usePolicy", () => ({
  usePolicy: vi.fn(() => ({ isFeatureEnabled: vi.fn(() => false) })),
}));
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/dashboard"),
  useSearchParams: vi.fn(() => new URLSearchParams()),
}));
vi.mock("../components", () => ({
  BalanceWithLocalEstimate: ({ usdAmount, ...props }: { usdAmount: number } & Record<string, unknown>) => {
    const rest = { ...props };
    delete rest.displayEstimate;
    delete rest.displayEstimateParts;
    return <div {...rest}>{usdAmount}</div>;
  },
  PolicyDisclosure: () => <div data-testid="policy-disclosure" />,
}));
vi.mock("@hedgr/ui", () => ({
  EmptyState: ({ title, ...props }: { title: string }) => <div {...props}>{title}</div>,
  ErrorState: ({ title }: { title: string }) => <div>{title}</div>,
}));

import DashboardPage from "../app/(app)/dashboard/page";
import { computeDanielRead, DANIEL_FIXTURE_RATE_ZMW_PER_USD } from "../lib/engine/daniel-read";
import { getMockEngineState } from "../lib/engine/mock";
import { ENGINE_NOTICE_COPY } from "../lib/engine/notices";
import { useBalance } from "../lib/hooks/useBalance";
import { useEngineState } from "../lib/engine/useEngineState";
import { usePathname, useSearchParams } from "next/navigation";
import { DANIEL_HOME_FIXTURE_INPUT, DANIEL_HOME_READ } from "../lib/state/daniel-home-fixture";
import * as homeFixture from "../lib/state/daniel-home-fixture";
import { SIMULATION_DISPLAY_CURRENCIES, SIMULATION_DISPLAY_CURRENCY_KEY } from "../lib/state/simulation-display-currency";
import { ENGINE_TRUST_INFORMATIONAL_DENYLIST } from "./engine-trust-framing-denylist";

const FIXTURE_AS_OF = "2026-10-09T00:00:00.000Z";
const RATE_ASSUMPTION = "Example rate: ZMW 27 per US dollar. Not a live rate.";
const ROUTES = ["default", "journey", "synthetic-path"] as const;
const JOURNEY_ROUTES = ["journey", "synthetic-path"] as const;
type Route = (typeof ROUTES)[number];
type JourneyRoute = (typeof JOURNEY_ROUTES)[number];
const POSTURES: EnginePosture[] = ["normal", "tightening", "tightened", "recovery"];
const PICKER = "Choose an example";
const OPTIONS = ["Your own simulation", "Daniel's reserve", "Sarah's course fee"];
// Founder lock, 11 Oct 2026: "Lock 1-6 as recommended"; character-exact assertions.
const LOCKED_COPY = {
  since: "Figures over time",
  visit: "Daniel’s last visit",
  currencyVisit: "At Daniel’s last visit",
  back: "Go to your own simulation",
  current: "Now",
  currentDate: "9 Oct 2026",
  lastDate: "25 Sep 2026",
};
const LIMITATION = "This is what happened in the example. It doesn’t tell you what will happen next.";
const expectedTimelineInputs: DanielReadInput[] = [
  { declaredHoldingUsd: 800, fixtureRateZmwPerUsd: 24.5, asOf: "2026-09-09T00:00:00.000Z" },
  { declaredHoldingUsd: 800, fixtureRateZmwPerUsd: 29.5, asOf: "2026-09-25T00:00:00.000Z" },
  DANIEL_HOME_FIXTURE_INPUT,
];
const expectedTimeline = expectedTimelineInputs.map(computeDanielRead);

type Tx = (typeof homeMocks.transactions)[number];
const tx = (ref: string, type: Tx["type"], status: Tx["status"], usd: number, at: number): Tx => ({
  txn_ref: ref,
  type,
  status,
  amount_zmw: type === "deposit" ? usd * 20 : 0,
  amount_usd: usd,
  fx_rate: type === "deposit" ? 20 : 0,
  created_at: at,
  updated_at: at,
});

const ACTIVITY: Record<string, { txs: Tx[]; total: number; available: number; pending: number; lastVisit?: string }> = {
  empty: { txs: [], total: 0, available: 0, pending: 0 },
  settled: { txs: [tx("d1", "deposit", "settled", 5, 1)], total: 5, available: 5, pending: 0 },
  withdrawn: {
    txs: [tx("d1", "deposit", "settled", 5, 1), tx("w1", "withdrawal", "settled", 2, 3)],
    total: 3, available: 3, pending: 0,
  },
  pending: {
    txs: [tx("d1", "deposit", "settled", 5, 1), tx("d2", "deposit", "pending", 4, 2)],
    total: 9, available: 5, pending: 4,
  },
  failed: {
    txs: [tx("d1", "deposit", "settled", 5, 1), tx("d2", "deposit", "failed", 4, 2)],
    total: 5, available: 5, pending: 0,
  },
  returning: {
    txs: [tx("d1", "deposit", "settled", 5, 1), tx("w1", "withdrawal", "settled", 2, 3)],
    total: 3, available: 3, pending: 0, lastVisit: "2",
  },
};

function searchFor(route: Route, example?: string): string {
  const params = new URLSearchParams(route === "journey" ? "journey=class-a-val-002" : "");
  if (example !== undefined) params.set("example", example);
  return params.toString();
}

function activate(route: Route, live = false, example?: string) {
  vi.stubEnv("NEXT_PUBLIC_AUTH_MODE", live ? "magic" : "mock");
  vi.stubEnv("NEXT_PUBLIC_FX_MODE", live ? "live" : "stub");
  vi.stubEnv("NEXT_PUBLIC_APP_ENV", "prod");
  vi.mocked(usePathname).mockReturnValue(route === "synthetic-path" ? "/dashboard-synthetic-journey" : "/dashboard");
  vi.mocked(useSearchParams).mockReturnValue(
    new URLSearchParams(searchFor(route, example)) as ReturnType<typeof useSearchParams>
  );
}

function arrange(state: keyof typeof ACTIVITY, posture: EnginePosture = "normal") {
  const s = ACTIVITY[state];
  homeMocks.transactions = s.txs;
  window.localStorage.removeItem("hedgr:last-home-visit");
  if (s.lastVisit) window.localStorage.setItem("hedgr:last-home-visit", s.lastVisit);
  vi.mocked(useBalance).mockReturnValue({
    total: s.total, available: s.available, pending: s.pending, asOf: 1000,
    isLoading: false, error: null, currency: "USD", refresh: vi.fn(),
  } as ReturnType<typeof useBalance>);
  vi.mocked(useEngineState).mockReturnValue(getMockEngineState(posture) as EngineState);
}

/** Your own simulation (or an unrecognised `example`) on any simulated Home route. */
async function renderHome(route: Route, state: keyof typeof ACTIVITY = "empty", posture: EnginePosture = "normal", example?: string) {
  activate(route, false, example);
  arrange(state, posture);
  const view = render(<DashboardPage />);
  await screen.findByTestId("dashboard-current-overview");
  return view;
}

/** Daniel's reserve (`example=daniel`) on a journey Home route. */
async function renderDaniel(route: JourneyRoute, state: keyof typeof ACTIVITY = "empty", posture: EnginePosture = "normal") {
  activate(route, false, "daniel");
  arrange(state, posture);
  const view = render(<DashboardPage />);
  await screen.findByTestId("dashboard-daniel-read");
  return view;
}

function pinDanielFixtureYear() {
  vi.useFakeTimers({ now: new Date("2026-10-15T12:00:00Z"), toFake: ["Date"] });
}

const panel = () => screen.getByTestId("dashboard-daniel-read");
const picker = () => screen.getByRole("combobox", { name: PICKER }) as HTMLSelectElement;
const OWN_SIMULATION_ONLY = [
  "dashboard-current-overview",
  "dashboard-balance",
  "dashboard-simulation-utilities",
  "dashboard-add-simulated-deposit",
  "dashboard-simulated-withdraw",
  "dashboard-view-activity",
  "dashboard-how-simulation-works",
  "dashboard-current-status",
  "engine-posture-context",
  "engine-posture-banner",
  "dashboard-restart-journey",
  "research-planning-targets",
  "dashboard-planning-targets",
  "dashboard-education",
  "daniel-read-coexistence",
];

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
  homeMocks.danielOverride = null;
  homeMocks.timelineOverride = null;
  homeMocks.transactions = [];
  homeMocks.clearLedger.mockClear();
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");
  vi.unstubAllEnvs();
});

describe("omits the picker and Daniel from default simulated Home", () => {
  test("omits the picker and Daniel from default simulated Home", async () => {
    for (const state of ["empty", "settled", "pending", "failed"] as const) {
      for (const example of [undefined, "daniel"]) {
        const view = await renderHome("default", state, "normal", example);
        expect(screen.queryByTestId("dashboard-daniel-read")).toBeNull();
        expect(screen.queryByRole("combobox", { name: PICKER })).toBeNull();
        expect(document.body.textContent).not.toMatch(/Daniel|K21,600|Your own simulation/);
        expect(screen.getByTestId("dashboard-balance")).toBeDefined();
        expect(screen.getByText(/Simulated Hedgr balance/)).toBeDefined();
        view.unmount();
      }
    }
  });
});

describe("shows Your own simulation by default on both journey routes without Daniel", () => {
  test("shows Your own simulation by default on both journey routes without Daniel", async () => {
    for (const route of JOURNEY_ROUTES) {
      for (const state of ["empty", "settled", "returning"] as const) {
        const view = await renderHome(route, state);
        const select = picker();
        expect(select.selectedOptions[0]?.textContent).toBe("Your own simulation");
        expect(Array.from(select.options).map((o) => o.textContent)).toEqual(OPTIONS);
        // Directly under the "Your position" heading, inside orientation; no helper line.
        const heading = screen.getByRole("heading", { level: 1, name: "Your simulation" });
        expect(heading.nextElementSibling?.contains(select)).toBe(true);
        expect(screen.getByTestId("dashboard-orientation").contains(select)).toBe(true);
        expect(select.getAttribute("aria-describedby")).toBeNull();
        expect(screen.getByTestId("dashboard-balance")).toBeDefined();
        expect(screen.getByText(/Simulated Hedgr balance/)).toBeDefined();
        expect(screen.queryByTestId("dashboard-daniel-read")).toBeNull();
        expect(document.body.textContent).not.toMatch(/K21,600|Daniel’s declared holding/);
        view.unmount();
      }
    }
  });

  test("choosing an example navigates on the same route, keeps journey and drops reset, with no storage", async () => {
    const cases = [
      {
        route: "journey" as const,
        start: "/dashboard?journey=class-a-val-002&reset=1",
        daniel: "/dashboard?journey=class-a-val-002&example=daniel",
        own: "/dashboard?journey=class-a-val-002",
      },
      {
        route: "synthetic-path" as const,
        start: "/dashboard-synthetic-journey?reset=1",
        daniel: "/dashboard-synthetic-journey?example=daniel",
        own: "/dashboard-synthetic-journey",
      },
    ];
    for (const { route, start, daniel, own } of cases) {
      const view = await renderHome(route, "settled");
      // A lingering reset marker in the address must never be carried forward by the picker.
      window.history.replaceState(null, "", start);
      const setItem = vi.spyOn(Storage.prototype, "setItem");
      const removeItem = vi.spyOn(Storage.prototype, "removeItem");
      const before = JSON.stringify({ ...window.localStorage });
      fireEvent.change(picker(), { target: { value: "daniel" } });
      expect(`${window.location.pathname}${window.location.search}`).toBe(daniel);
      fireEvent.change(picker(), { target: { value: "own" } });
      expect(`${window.location.pathname}${window.location.search}`).toBe(own);
      expect(setItem).not.toHaveBeenCalled();
      expect(removeItem).not.toHaveBeenCalled();
      expect(JSON.stringify({ ...window.localStorage })).toBe(before);
      expect(homeMocks.clearLedger).not.toHaveBeenCalled();
      setItem.mockRestore();
      removeItem.mockRestore();
      view.unmount();
    }
  });
});

describe("shows only Daniel's reserve when the example is selected", () => {
  test("shows only Daniel's reserve when the example is selected", async () => {
    for (const route of JOURNEY_ROUTES) {
      for (const state of ["empty", "settled", "pending", "failed", "returning"] as const) {
        const setItem = vi.spyOn(Storage.prototype, "setItem");
        const getItem = vi.spyOn(Storage.prototype, "getItem");
        // arrange() seeds storage itself; only calls made by Home after this point count.
        activate(route, false, "daniel");
        arrange(state);
        setItem.mockClear();
        getItem.mockClear();
        const view = render(<DashboardPage />);
        await screen.findByTestId("dashboard-daniel-read");
        expect(picker().selectedOptions[0]?.textContent).toBe("Daniel's reserve");
        expect(screen.getByTestId("dashboard-orientation")).toBeDefined();
        expect(screen.getByTestId("dashboard-disclosures")).toBeDefined();
        expect(screen.getByTestId("daniel-read-figure").textContent).toBe("$800.00 USD");
        expect(screen.getByTestId("daniel-read-caption").textContent).toBe("≈ ZMW 21,600.00 Example figure, not a quote");
        expect(screen.getAllByTestId("daniel-observation")).toHaveLength(4);
        for (const testId of OWN_SIMULATION_ONLY) {
          expect(screen.queryByTestId(testId), testId).toBeNull();
        }
        expect(document.body.textContent).not.toMatch(
          /Recent activity|Simulated Hedgr balance|Restart simulated journey|Planning targets|mock guidance/
        );
        expect(screen.queryByRole("link", { name: /deposit|withdraw|activity/i })).toBeNull();
        // Daniel's reserve never touches the user's simulation: no visit, ledger or preference access.
        expect(setItem).not.toHaveBeenCalled();
        const readKeys = getItem.mock.calls.map(([key]) => key);
        expect(readKeys).not.toContain("hedgr:last-home-visit");
        expect(readKeys).not.toContain(SIMULATION_DISPLAY_CURRENCY_KEY);
        expect(homeMocks.clearLedger).not.toHaveBeenCalled();
        setItem.mockRestore();
        getItem.mockRestore();
        view.unmount();
      }
    }
  });
});

describe("falls back to your own simulation for an unknown example value", () => {
  test("falls back to your own simulation for an unknown example value", async () => {
    for (const route of JOURNEY_ROUTES) {
      for (const example of ["unknown", "DANIEL", "", "own"]) {
        const view = await renderHome(route, "settled", "normal", example);
        expect(picker().selectedOptions[0]?.textContent).toBe("Your own simulation");
        expect(screen.getByTestId("dashboard-balance")).toBeDefined();
        expect(screen.queryByTestId("dashboard-daniel-read")).toBeNull();
        view.unmount();
      }
    }
  });
});

describe("shows Engine localDisplay above its caption with the complete runtime fixture disclosure", () => {
  test("Daniel hero uses $800.00 USD with one local secondary and the accepted latest-row repeat", async () => {
    pinDanielFixtureYear();
    for (const route of JOURNEY_ROUTES) { const view = await renderDaniel(route); assertTicketA(); view.unmount(); }
  });

  test("the runtime fixture is the labelled USD 800 declaration computed through the Engine", () => {
    expect(DANIEL_HOME_FIXTURE_INPUT).toEqual({
      declaredHoldingUsd: 800,
      fixtureRateZmwPerUsd: DANIEL_FIXTURE_RATE_ZMW_PER_USD,
      asOf: FIXTURE_AS_OF,
    });
    expect(DANIEL_HOME_READ).toEqual(computeDanielRead(DANIEL_HOME_FIXTURE_INPUT));
    expect(DANIEL_HOME_READ.engineVersion).toBe("daniel-read-v3");
    expect(DANIEL_HOME_READ.localDisplay).toBe("K21,600");
    const source = readFileSync(resolve(__dirname, "../lib/state/daniel-home-fixture.ts"), "utf8");
    expect(source).toMatch(/RUNTIME fixture/);
    expect(source).toMatch(/DANIEL_FIXTURE_RATE_ZMW_PER_USD/);
    const imports = source.match(/from\s+['"][^'"]+['"]/g) ?? [];
    expect(imports).toEqual(["from '../engine/daniel-read'"]);
    expect(source).not.toMatch(/Date\.now|new Date\(|localStorage/);
  });

  test("Home renders the Engine read verbatim through the presentation boundary", async () => {
    homeMocks.danielOverride = {
      ...DANIEL_HOME_READ,
      localDisplay: "K-SENTINEL 1.234,5",
      explanation: { rateAssumption: "SENTINEL RATE ASSUMPTION", holding: "SENTINEL HOLDING" },
    };
    await renderDaniel("journey");
    expect(screen.getByTestId("daniel-read-figure").textContent).toBe("$800.00 USD");
    expect(screen.getByTestId("daniel-read-caption").textContent).toBe("≈ ZMW 21,600.00 Example figure, not a quote");
    expect(screen.getByTestId("daniel-read-rate").textContent).toBe("SENTINEL RATE ASSUMPTION");
    expect(panel().textContent).not.toContain("K-SENTINEL");
    expect(panel().textContent).not.toContain("SENTINEL HOLDING");
  });
});

describe("keeps Daniel separate from mock guidance and preserves every notice text", () => {
  test("keeps Daniel separate from mock guidance and preserves every notice text", async () => {
    for (const posture of POSTURES) {
      // Your own simulation: every notice text is unchanged and Daniel is absent.
      for (const route of ROUTES) {
        const view = await renderHome(route, "settled", posture);
        expect(screen.queryByTestId("dashboard-daniel-read")).toBeNull();
        expect(screen.queryByTestId("daniel-read-coexistence")).toBeNull();
        if (posture !== "normal") {
          const banner = screen.getByTestId("engine-posture-banner");
          const [title, body] = Array.from(banner.querySelectorAll("p")).map((p) => p.textContent);
          expect(title).toBe(ENGINE_NOTICE_COPY[posture].title);
          expect(body).toBe(ENGINE_NOTICE_COPY[posture].body);
        }
        view.unmount();
      }
      // Daniel's reserve: no mock guidance, notice or coexistence line, whatever the posture.
      for (const route of JOURNEY_ROUTES) {
        const view = await renderDaniel(route, "settled", posture);
        expect(screen.queryByTestId("engine-posture-banner")).toBeNull();
        expect(screen.queryByTestId("daniel-read-coexistence")).toBeNull();
        if (posture !== "normal") {
          expect(document.body.textContent).not.toContain(ENGINE_NOTICE_COPY[posture].title);
        }
        view.unmount();
      }
    }
  });
});

describe("keeps the Daniel read identical when display currency or simulated activity changes", () => {
  test("keeps the Daniel read identical when display currency or simulated activity changes", async () => {
    const baseline = structuredClone(DANIEL_HOME_READ);
    let reference: string | null = null;
    for (const { code } of SIMULATION_DISPLAY_CURRENCIES) {
      for (const state of Object.keys(ACTIVITY)) {
        for (const route of JOURNEY_ROUTES) {
          window.localStorage.setItem(SIMULATION_DISPLAY_CURRENCY_KEY, code);
          const view = await renderDaniel(route, state);
          expect(screen.getByTestId("daniel-read-figure").textContent).toBe("$800.00 USD");
          const content = panel().cloneNode(true) as HTMLElement;
          Array.from(content.querySelectorAll("a")).find(link => link.textContent === LOCKED_COPY.back)?.remove();
          const html = content.outerHTML.replace(/«r[a-z0-9]+»/g, ':react-id:');
          reference ??= html;
          expect(html).toBe(reference);
          view.unmount();
        }
      }
    }
    // Ambient clock and storage cannot move the read; same inputs give the same read.
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2031-01-01T00:00:00.000Z"));
    window.localStorage.setItem("hedgr:ledger", '{"transactions":[]}');
    expect(computeDanielRead(DANIEL_HOME_FIXTURE_INPUT)).toEqual(baseline);
    expect(DANIEL_HOME_READ).toEqual(baseline);
  });
});

describe("omits the picker and Daniel in live mode", () => {
  test("omits the picker and Daniel in live mode", async () => {
    for (const route of ROUTES) {
      for (const example of [undefined, "daniel"]) {
        activate(route, true, example);
        arrange("withdrawn");
        const view = render(<DashboardPage />);
        await screen.findByTestId("dashboard-current-overview");
        expect(screen.queryByTestId("dashboard-daniel-read")).toBeNull();
        expect(screen.queryByRole("combobox", { name: PICKER })).toBeNull();
        expect(document.body.textContent).not.toMatch(/Daniel|Disclosed fixture rate|K21,600|Your own simulation/);
        expect(screen.getByText("Your current position")).toBeDefined();
        expect(screen.getByTestId("engine-posture-badge")).toBeDefined();
        expect(screen.getByTestId("engine-posture-action-guidance")).toBeDefined();
        view.unmount();
      }
    }
  });
});

describe("contains no prohibited claims in Daniel Home copy", () => {
  test("contains no prohibited claims in Daniel Home copy", async () => {
    await renderDaniel("journey", "settled");
    const text = panel().textContent ?? "";
    expect(text.length).toBeGreaterThan(0);
    // §347 language guard and §343 obligation-progress fence.
    expect(text).not.toMatch(/\bhedg(e|es|ed|ing)\b/i);
    expect(text).not.toMatch(/anchor|obligation|progress|on track|goal/i);
    // No custody, verified wealth, sufficiency, guarantee, recommendation, action or balance-held claim.
    expect(text).not.toMatch(/custod|safekeep|verified|wealth|sufficien|enough|guarantee|protect|recommend|should|advis|\bact\b|action|buy|sell|convert|balance|\bheld\b|in your account|you own/i);
    for (const phrase of ENGINE_TRUST_INFORMATIONAL_DENYLIST) {
      expect(text.toLowerCase()).not.toContain(phrase);
    }
    // Fixture, time and rate limits accompany the read; only URL return navigation is offered.
    expect(text).toContain("Fictional");
    expect(text).toContain("Not a live rate.");
    expect(text).not.toContain("9 Oct · shown above");
    expect(panel().querySelectorAll("a")).toHaveLength(2);
    expect(within(panel()).getByRole("link", { name: "Show the figures" })).toBeDefined();
    expect(panel().querySelectorAll("button:not([aria-controls]), input, select, progress, meter, [role='progressbar']")).toHaveLength(0);
    // The picker's locked option names carry no currency or claim.
    const pickerText = Array.from(picker().options).map((o) => o.textContent).join(" ");
    expect(pickerText).not.toMatch(/USD|ZMW|K21|\$|hedg|guarantee|protect|recommend/i);
  });
});

// §365 CLASS-A-VAL-002-HOME-EXAMPLE-DASHBOARD-001 — all nine named contracts.
describe("Daniel's reserve shows his example as a full Home", () => {
  test("Daniel's reserve shows his example as a full Home", async () => {
    pinDanielFixtureYear();
    for (const route of JOURNEY_ROUTES) { const view = await renderDaniel(route); assertTicketA(); view.unmount(); }
  });
});

test("Daniel's example timeline comes only from the Engine", () => {
  // Optional access keeps unchanged runtime loadable: red is an absent fixture assertion,
  // not an import error that would prevent the other behavior contracts from running.
  const fixture = homeFixture as typeof homeFixture & {
    DANIEL_HOME_TIMELINE_INPUTS?: readonly Readonly<DanielReadInput>[];
    DANIEL_HOME_TIMELINE?: readonly DanielRead[];
  };
  const inputs = fixture.DANIEL_HOME_TIMELINE_INPUTS;
  const reads = fixture.DANIEL_HOME_TIMELINE;
  expect(inputs).toEqual(expectedTimelineInputs);
  expect(reads).toHaveLength(3);
  expect(Object.isFrozen(inputs)).toBe(true);
  expect(Object.isFrozen(reads)).toBe(true);
  expect(inputs?.every(Object.isFrozen)).toBe(true);
  expect(inputs?.[2]).toBe(DANIEL_HOME_FIXTURE_INPUT);
  expect(reads?.[2]).toEqual(DANIEL_HOME_READ);
  inputs!.forEach((input, index) => {
    expect(reads![index]).toEqual(computeDanielRead(input));
    expect(computeDanielRead(input)).toEqual(computeDanielRead(input));
    const { asOf, localDisplay, localAmountZmwMinor, explanation, ...invariant } = reads![index];
    expect(invariant).toEqual({
      engineVersion: "daniel-read-v3", pair: "USD/ZMW",
      declaredHolding: { amount: 800, currency: "USD", source: "user-declared", access: "read-only" },
    });
    expect({ asOf, localDisplay, localAmountZmwMinor, explanation }).toEqual({
      asOf: expectedTimeline[index].asOf,
      localDisplay: expectedTimeline[index].localDisplay,
      localAmountZmwMinor: expectedTimeline[index].localAmountZmwMinor,
      explanation: expectedTimeline[index].explanation,
    });
  });
  const source = readFileSync(resolve(__dirname, "../lib/state/daniel-home-fixture.ts"), "utf8");
  expect(source).toMatch(/\.map\(computeDanielRead\)/);
  expect(source).not.toMatch(/Date\.now|new Date\(|localStorage/);
  expect(source.match(/from\s+['"][^'"]+['"]/g)).toEqual(["from '../engine/daniel-read'"]);
});

test("Daniel's example offers no actions on your simulation", async () => {
  await renderDaniel("journey", "settled");
  expect(within(panel()).getByRole("link", { name: LOCKED_COPY.back })).toBeDefined();
  expect(panel().querySelectorAll("a")).toHaveLength(2);
    expect(within(panel()).getByRole("link", { name: "Show the figures" })).toBeDefined();
  expect(panel().querySelectorAll("button:not([aria-controls]), input, select")).toHaveLength(0);
  expect(document.querySelectorAll('main a[href*="/deposit"], main a[href*="/withdraw"], main a[href*="/activity"]')).toHaveLength(0);
  expect(document.body.textContent).not.toMatch(/View Activity|Restart simulated journey|Simulate a withdrawal/);
});

test("Daniel's example shows no mock guidance, planning targets, date line or display-currency selector", async () => {
  await renderDaniel("journey", "returning", "tightened");
  expect(screen.queryByTestId("dashboard-date-line")).toBeNull();
  for (const id of OWN_SIMULATION_ONLY) expect(screen.queryByTestId(id), id).toBeNull();
  expect(screen.queryByRole("combobox", { name: /display currency/i })).toBeNull();
  expect(document.body.textContent).not.toMatch(/Start here|Recent activity|Planning targets|mock guidance/);
  expect(screen.getByTestId("dashboard-disclosures")).toBeDefined();
  expect(screen.getByRole("region", { name: "Currency context" })).toBeDefined();
});

test("Daniel's example ignores your simulation", async () => {
  let reference: string | null = null;
  for (const route of JOURNEY_ROUTES) {
    for (const state of ["empty", "returning"] as const) {
      window.localStorage.setItem(SIMULATION_DISPLAY_CURRENCY_KEY, "KES");
      window.localStorage.setItem("hedgr:ledger", JSON.stringify(ACTIVITY[state].txs));
      window.localStorage.setItem("hedgr:review-snapshot", "preserved-review-value");
      activate(route, false, "daniel");
      arrange(state);
      const before = JSON.stringify({ ...window.localStorage });
      const setItem = vi.spyOn(Storage.prototype, "setItem");
      const removeItem = vi.spyOn(Storage.prototype, "removeItem");
      const view = render(<DashboardPage />);
      await screen.findByTestId("daniel-since-card");
      // Compare fictional content; the return href intentionally preserves each route.
      const content = panel().cloneNode(true) as HTMLElement;
      Array.from(content.querySelectorAll("a")).find(link => link.textContent === LOCKED_COPY.back)?.remove();
      const html = content.innerHTML.replace(/«r[a-z0-9]+»/g, ':react-id:');
      reference ??= html;
      expect(html).toBe(reference);
      expect(JSON.stringify({ ...window.localStorage })).toBe(before);
      expect(setItem).not.toHaveBeenCalled();
      expect(removeItem).not.toHaveBeenCalled();
      expect(homeMocks.clearLedger).not.toHaveBeenCalled();
      setItem.mockRestore(); removeItem.mockRestore(); view.unmount();
    }
  }
});

test("Back to your own simulation returns without writing", async () => {
  for (const route of JOURNEY_ROUTES) {
    const view = await renderDaniel(route, "returning");
    const pathname = route === "journey" ? "/dashboard" : "/dashboard-synthetic-journey";
    const query = route === "journey" ? "journey=class-a-val-002&" : "";
    // The href preserves the route and unrelated query; no reset is carried into it.
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(`${query}example=daniel&keep=1`) as ReturnType<typeof useSearchParams>);
    view.rerender(<DashboardPage />);
    const link = within(panel()).getByRole("link", { name: LOCKED_COPY.back });
    expect(link.getAttribute("href")).toBe(`${pathname}?${query}keep=1`);
    const before = JSON.stringify({ ...window.localStorage });
    const setItem = vi.spyOn(Storage.prototype, "setItem");
    const removeItem = vi.spyOn(Storage.prototype, "removeItem");
    expect(link.getAttribute("href")).not.toMatch(/example=|reset=/);
    expect(JSON.stringify({ ...window.localStorage })).toBe(before);
    expect(setItem).not.toHaveBeenCalled(); expect(removeItem).not.toHaveBeenCalled();
    expect(homeMocks.clearLedger).not.toHaveBeenCalled();
    setItem.mockRestore(); removeItem.mockRestore(); view.unmount();
  }
});

test("own simulation, default Home and live mode stay unchanged", async () => {
  const originalRead = computeDanielRead(DANIEL_HOME_FIXTURE_INPUT);
  expect(DANIEL_HOME_READ).toEqual(originalRead);
  const view = await renderHome("journey", "returning");
  expect(screen.queryByTestId("dashboard-position-line-visit")).toBeNull();
  expect(screen.getByTestId("dashboard-date-line")).toBeDefined();
  expect(screen.queryByTestId("daniel-currency-context")).toBeNull();
  expect(picker().selectedOptions[0]?.textContent).toBe(OPTIONS[0]);
  view.unmount();
  // Default/unknown/live eligibility and rate/transaction controls are retained above
  // and in the existing hermetic Playwright contracts, rather than weakened or replaced.
});

test("Daniel change card consumes Engine explanations verbatim without a computed difference", async () => {
  pinDanielFixtureYear();
  homeMocks.timelineOverride = expectedTimeline.map((read,index)=>({...read, asOf: ['2026-01-01T00:00:00.000Z','2026-01-03T00:00:00.000Z','2026-01-11T00:00:00.000Z'][index],
    localAmountZmwMinor: [1500000,750000,2250000][index], localDisplay: `ENGINE FIGURE ${index}`,
    declaredHolding: {...read.declaredHolding, amount: 1234.56}, explanation: {holding:`ENGINE HOLDING ${index}`,rateAssumption:`ENGINE RATE ${index}`}}));
  homeMocks.danielOverride = homeMocks.timelineOverride[2]; await renderDaniel('journey');
  expect(screen.getByTestId('daniel-read-figure').textContent).toBe('$1,234.56 USD');
  expect(screen.getByTestId('daniel-read-caption').textContent).toBe('≈ ZMW 33,333.12 Example figure, not a quote');
  expect(screen.getAllByTestId('daniel-observation').map(n=>n.textContent)).toEqual(['First deposit · 12 Jun · +$500.00', 'Deposit · 14 Aug · +$300.00', '≈ ZMW 15,000.00 · 1 Jan · example rate 24.5', '≈ ZMW 7,500.00 · 3 Jan · example rate 29.5']);
  expect(screen.getByTestId('daniel-read-rate').textContent).toBe('ENGINE RATE 2');
  expect(panel().textContent).not.toMatch(/ENGINE HOLDING|ENGINE RATE [01]|K21,600|K23,600|higher|lower|delta|difference/);
  const dots=Array.from(screen.getByTestId('example-line-chart').querySelectorAll('[data-series-value]'));
  expect(dots.map(n=>Number(n.getAttribute('data-series-value')))).toEqual([500,800,800]);
  const ys=dots.map(n=>Number(n.getAttribute('data-series-y'))); expect(ys.every(Number.isFinite)).toBe(true); expect(ys[2]).toBe(ys[1]); expect(ys[1]).toBeLessThan(ys[0]);
  const source=readFileSync(resolve(__dirname,'../app/(app)/dashboard/DanielExampleHome.tsx'),'utf8');
  expect(source).not.toMatch(/PositionEntry|PositionLine|DEPOSIT|CurrencyInsight|compareCurrencyExample|estimateCents|getSimulationDisplayRate|formatSimulationDisplay|parseFloat|parseInt|Number\(.*localDisplay|research|golden/);
});

test("Founder-locked copy and dates are character-exact across Daniel's example Home", async () => {
    pinDanielFixtureYear();
    for (const route of JOURNEY_ROUTES) { const view = await renderDaniel(route); assertTicketA(); view.unmount(); }
});

// §367: Founder-locked legibility contract; Engine strings remain deferred.
const LEGIBILITY = {
  invariant: 'He made two deposits and none since. The chart below shows each kwacha figure, using the example rate for its date.',
  ownLimitation: 'This is what happened in your simulation. It doesn’t tell you what will happen next.',
  start: 'Practise with pretend money first. See what changes, and why.',
  currency: 'Shown in ZMW, Daniel’s currency',
};

test('Daniel invariant sits directly under the change card', async () => {
    pinDanielFixtureYear();
    for (const route of JOURNEY_ROUTES) { const view = await renderDaniel(route); assertTicketA(); view.unmount(); }
});

test('Home keeps the rate disclosure exactly once with v3 strings', async () => {
    pinDanielFixtureYear();
    for (const route of JOURNEY_ROUTES) { const view = await renderDaniel(route); assertTicketA(); view.unmount(); }
});

test('Daniel current-rate disclosure appears exactly once beside the change card', async () => {
    pinDanielFixtureYear();
    for (const route of JOURNEY_ROUTES) { const view = await renderDaniel(route); assertTicketA(); view.unmount(); }
});

test('Daniel change card retains locked observation labels and dates', async () => {
    pinDanielFixtureYear();
    for (const route of JOURNEY_ROUTES) { const view = await renderDaniel(route); assertTicketA(); view.unmount(); }
});

test('Journey H1 follows the selected example', async () => {
  for (const route of JOURNEY_ROUTES) {
    const view = await renderHome(route);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Your simulation');
    activate(route, false, 'daniel'); view.rerender(<DashboardPage />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Example');
    activate(route); view.rerender(<DashboardPage />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Your simulation');
    view.unmount();
  }
  for (const live of [false, true]) {
    activate('default', live, 'daniel'); arrange('settled');
    const view = render(<DashboardPage />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Your position');
    view.unmount();
  }
});

test('Example picker has a visible associated label', async () => {
  await renderDaniel('journey');
  const label = document.querySelector<HTMLLabelElement>('label[for="dashboard-example-picker"]');
  expect(label?.textContent).toBe(PICKER);
  expect(label?.control).toBe(picker());
  expect(label?.className).not.toContain('sr-only');
  expect(Array.from(picker().options).map(o => o.textContent)).toEqual(OPTIONS);
});

test('Daniel names ZMW as his currency without another conversion', async () => {
  window.localStorage.setItem(SIMULATION_DISPLAY_CURRENCY_KEY,'KES');
  homeMocks.danielOverride={...DANIEL_HOME_READ,localDisplay:'ENGINE CURRENCY SENTINEL'}; await renderDaniel('journey');
  expect(screen.getByTestId('daniel-read-figure').textContent).toBe('$800.00 USD');
  expect(screen.getByTestId('daniel-read-caption').textContent).toBe('≈ ZMW 21,600.00 Example figure, not a quote');
  expect(screen.queryByText(LEGIBILITY.currency,{exact:true})).toBeNull();
  expect(screen.queryByRole('combobox',{name:/display currency/i})).toBeNull();
});

test('Daniel page-owned strings match the Founder lock', async () => {
    pinDanielFixtureYear();
    for (const route of JOURNEY_ROUTES) { const view = await renderDaniel(route); assertTicketA(); view.unmount(); }
});

test('Own-simulation limitation is mode-aware on journey Home', async () => {
  const { EnginePostureHeader } = await import('../app/(app)/dashboard/EnginePostureHeader');
  for (const route of ROUTES) {
    const view = await renderHome(route, 'returning');
    expect(screen.getByText(route === 'default' ? LIMITATION : LEGIBILITY.ownLimitation, { exact: true })).toBeDefined();
    view.unmount();
    for (const posture of ['normal', 'tightening'] as const) {
      activate(route);
      const fallback = render(<EnginePostureHeader engineState={getMockEngineState(posture) as EngineState} syntheticJourneyActive comparisonState="change" />);
      expect(screen.getByText(route === 'default' ? LIMITATION : LEGIBILITY.ownLimitation, { exact: true })).toBeDefined();
      fallback.unmount();
    }
  }
});

test('Journey Start here uses locked pretend-money wording', async () => {
  for (const route of ROUTES) {
    const view = await renderHome(route, 'empty');
    expect(screen.getByText(route === 'default' ? 'Practise with pretend money first. Hedgr shows what changes, and why.' : LEGIBILITY.start, { exact: true })).toBeDefined();
    view.unmount();
  }
});

test('Journey arrival announces current and prior simulated balances without a delta', async () => {
  for (const route of ROUTES) {
    for (const rising of [false, true]) {
      activate(route); arrange('returning');
      if (rising) {
        homeMocks.transactions = [tx('d1', 'deposit', 'settled', 5, 1), tx('d2', 'deposit', 'settled', 4, 3)];
        vi.mocked(useBalance).mockReturnValue({ ...vi.mocked(useBalance).mock.results.at(-1)?.value, total: 9, available: 9, pending: 0 } as ReturnType<typeof useBalance>);
      }
      const view = render(<DashboardPage />);
      const current = rising ? '$9.00' : '$3.00';
      await waitFor(() => expect(screen.getByTestId('dashboard-arrival-announcement').textContent).toBe(route === 'default'
        ? `Your position is now ${current}, ${rising ? '$4.00 higher' : '$2.00 lower'} than on your last visit.`
        : `Your simulated balance is now ${current}. On your last visit it was $5.00.`));
      expect(screen.getByTestId('dashboard-arrival-announcement').className).toBe('sr-only');
      expect(screen.getByTestId('dashboard-arrival-announcement').getAttribute('role')).toBe('status');
      view.unmount();
    }
  }
});

test('Example registry resolves Daniel and preserves his behavior', async () => {
  const journey = await import('../lib/state/synthetic-journey');
  const registry = (journey as typeof journey & { SYNTHETIC_JOURNEY_EXAMPLES?: readonly { id: string; label: string }[] }).SYNTHETIC_JOURNEY_EXAMPLES;
  expect(registry?.map(({ id, name, label }) => ({ id, name, label }))).toEqual([{ id: 'daniel', name: 'Daniel’s reserve', label: "Daniel's reserve" }, { id: 'sarah', name: 'Sarah’s course fee', label: "Sarah's course fee" }]);
  expect(journey.parseSyntheticJourneyExample('?example=daniel')).toBe('daniel');
  const view = await renderDaniel('journey', 'returning');
  expect(screen.getByTestId('daniel-read-figure').textContent).toBe("$800.00 USD");
  expect(homeMocks.clearLedger).not.toHaveBeenCalled();
  view.unmount();
});

test('Example parameter survives explicit reset on both journey routes', async () => {
  for (const route of JOURNEY_ROUTES) {
    activate(route, false, 'daniel'); arrange('returning');
    const path = route === 'journey' ? '/dashboard' : '/dashboard-synthetic-journey';
    const query = `${searchFor(route, 'daniel')}&reset=1`;
    window.history.replaceState(null, '', `${path}?${query}`);
    vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(query) as ReturnType<typeof useSearchParams>);
    const view = render(<DashboardPage />);
    await screen.findByTestId('dashboard-daniel-read');
    expect(window.location.pathname).toBe(path);
    expect(new URLSearchParams(window.location.search).get('example')).toBe('daniel');
    expect(new URLSearchParams(window.location.search).has('reset')).toBe(false);
    if (route === 'journey') expect(new URLSearchParams(window.location.search).get('journey')).toBe('class-a-val-002');
    expect(homeMocks.clearLedger).toHaveBeenCalledTimes(1);
    view.unmount(); homeMocks.clearLedger.mockClear();
  }
});

test('Unknown example ids fall back to own simulation', async () => {
  const { parseSyntheticJourneyExample } = await import('../lib/state/synthetic-journey');
  for (const value of ['unknown', 'DANIEL', '', 'own', 'toString', '__proto__']) {
    expect(parseSyntheticJourneyExample(`example=${value}`)).toBe('own');
    const view = await renderHome('journey', 'settled', 'normal', value);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Your simulation');
    expect(picker().value).toBe('own');
    expect(screen.queryByTestId('dashboard-daniel-read')).toBeNull();
    view.unmount();
  }
});

test('Daniel legibility retains claim, presentation and isolation fences', async () => {
  await renderDaniel('journey', 'returning');
  const text = panel().textContent ?? '';
  expect(text).not.toMatch(/custod|wealth|sufficien|guarantee|hedging|obligation|progress|gain|loss|gap|higher|lower|balance/i);
  expect(panel().querySelectorAll('progress, meter, [role="progressbar"], button:not([aria-controls]), input, select, [data-delta], [data-direction]')).toHaveLength(0);
  expect(text).not.toMatch(/Hedgr (moves|exchanges|converts|protects)/);
  expect(homeMocks.clearLedger).not.toHaveBeenCalled();
});

test('Daniel legibility leaves chart and runtime fixtures unchanged', async () => {
  pinDanielFixtureYear();
  const adapter = readFileSync(resolve(__dirname, '../app/(app)/dashboard/PositionLine.tsx'), 'utf8');
  expect(adapter).toMatch(/ExampleLineChart/); expect(adapter).not.toMatch(/<svg/);
  const { createHash } = await import('node:crypto');
  for (const [file, hash] of [
    ['lib/state/daniel-home-fixture.ts', 'af81ee319ae5b4f97e1dcf9403e79d8f94a71f9bc68b37df1da5c3b530fb2081'],
  ]) expect(createHash('sha256').update(readFileSync(resolve(__dirname, '..', file))).digest('hex')).toBe(hash);
  await renderDaniel('journey');
  expect(homeFixture.DANIEL_HOME_TIMELINE).toEqual(expectedTimeline);
  assertTicketA();
});

// §377: accepted three-row list, two-decimal hero, with no latest monetary repeat.
const A_ROWS = ['First deposit · 12 Jun · +$500.00', 'Deposit · 14 Aug · +$300.00', '≈ ZMW 19,600.00 · 9 Sep · example rate 24.5', '≈ ZMW 23,600.00 · 25 Sep · example rate 29.5'];
function assertTicketA() {
  expect(screen.getByTestId('daniel-read-figure').textContent).toBe('$800.00 USD');
  expect(screen.getByTestId('daniel-read-caption').textContent).toBe('≈ ZMW 21,600.00 Example figure, not a quote');
  const region = within(panel()).getByRole('region', { name: LOCKED_COPY.since });
  expect(within(region).getByRole('heading', { level: 2 }).textContent).toBe(LOCKED_COPY.since);
  expect(Array.from(screen.getByTestId('chart-event-list').querySelectorAll('li')).map(n => n.textContent)).toEqual(A_ROWS);
  expect(Array.from(screen.getByTestId('chart-event-list').querySelectorAll('time')).map(n => n.getAttribute('datetime'))).toEqual(['2026-06-12T00:00:00.000Z', '2026-08-14T00:00:00.000Z', ...expectedTimeline.slice(0, -1).map(r => r.asOf)]);
  const graphic = screen.getByTestId('example-line-chart');
  expect(graphic.parentElement?.querySelector('[data-component="HomeHero"]')?.nextElementSibling).toBe(graphic);
  expect(graphic.getAttribute('aria-hidden')).toBeNull();
  expect(graphic.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  expect(graphic.querySelector('svg')?.getAttribute('focusable')).toBe('false');
  expect(graphic.querySelectorAll('[data-series-value]')).toHaveLength(3);
  expect(within(graphic).getByRole('button', { name: 'All changes · example dates' })).toBeDefined(); expect(graphic.querySelector('path:not([data-chart-wash])')!.getAttribute('d')).not.toMatch(/NaN|Infinity/);
  expect(graphic.querySelectorAll('svg a, svg button, svg [tabindex], title, desc')).toHaveLength(0);
  expect(graphic.querySelectorAll('[data-testid="chart-event-dot"]')).toHaveLength(2);
  expect(screen.queryByTestId('dashboard-position-line')).toBeNull();
  expect(screen.queryByTestId('dashboard-position-line-visit')).toBeNull();
  expect(panel().querySelectorAll('[aria-live], [role="status"]')).toHaveLength(1);
  const text = panel().textContent!;
  for (const [claim,count] of [['$800.00 USD',1],['≈ ZMW 21,600.00',1],['9 Oct 2026',1],['Fictional example · Daniel’s reserve',1],
    ['Example figure, not a quote',1],[RATE_ASSUMPTION,1],[LEGIBILITY.invariant,1],[LIMITATION,1],
    ['This example only displays it. Nothing is moved or exchanged.',0]] as const) expect(text.split(claim).length-1,claim).toBe(count);
  for (const old of ['Daniel holds USD 800','Shown in ZMW','USD 800 shows','What changed since Daniel’s last visit','Now ·',expectedTimeline[1].explanation.rateAssumption]) expect(text).not.toContain(old);
  expect(within(panel()).queryByText('Not a live rate', {exact:true})).toBeNull();
  expect(region.querySelector('[data-testid="daniel-invariant"]')?.textContent).toBe(LEGIBILITY.invariant);
  const order = ['dashboard-daniel-label','daniel-read-figure','daniel-read-caption','example-line-chart','daniel-read-as-of','daniel-since-card','daniel-invariant','daniel-read-rate'];
  const nodes=order.map(id=>document.getElementById(id) ?? screen.getByTestId(id));
  nodes.slice(1).forEach((n,i)=>expect(nodes[i].compareDocumentPosition(n)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy());
  expect(screen.getByTestId('daniel-read-rate').nextElementSibling?.textContent).toBe(LIMITATION);
  expect(within(panel()).getByRole('link',{name:LOCKED_COPY.back})).toBeDefined();
}

test('Example claims and amounts have one semantic home without the former Daniel repeat', async()=>{
  pinDanielFixtureYear();
  for(const route of JOURNEY_ROUTES) { const view=await renderDaniel(route); assertTicketA(); view.unmount(); }
});
test('Daniel exposes every plotted point in the locked three-row list',async()=>{
  pinDanielFixtureYear();
  for(const route of JOURNEY_ROUTES) { const view=await renderDaniel(route); assertTicketA(); view.unmount(); }
});

test.each([
  ['2026-10-15T12:00:00Z', '12 Jun', '14 Apr'],
  ['2027-10-15T12:00:00Z', '12 Jun 2026', '14 Apr 2026'],
])('example chart row year rule at %s', async (now, danielDate, sarahDate) => {
  vi.useFakeTimers({ now: new Date(now), toFake: ['Date'] });

  for (const [example, expected] of [
    ['daniel', `First deposit · ${danielDate} · +$500.00`],
    ['sarah', `First deposit · ${sarahDate} · +ZMW 4,000.00`],
  ] as const) {
    activate('synthetic-path', false, example);
    arrange('empty');
    const view = render(<DashboardPage />);
    const chart = within(await screen.findByTestId('example-line-chart'));
    const toggle = chart.getByRole('button', { name: /^All changes · example dates$/ });
    if (toggle.getAttribute('aria-expanded') !== 'true') fireEvent.click(toggle);
    const list = chart.getByRole('list', { name: 'All changes · example dates' });
    expect(within(list).getAllByRole('listitem')[0].textContent).toBe(expected);
    view.unmount();
  }
});
