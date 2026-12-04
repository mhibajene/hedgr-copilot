import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { buildProjection, SOURCE_DEFINITIONS } from "../generate-repo-authority-projection.mjs";

const ROOT = new URL("../../../", import.meta.url);
const read = (file) => readFile(new URL(file, ROOT), "utf8");
function section(text, start, end) {
  const from = text.indexOf(start);
  assert.ok(from >= 0, `Missing ${start}`);
  const to = text.indexOf(end, from + start.length);
  assert.ok(to >= 0, `Missing ${end}`);
  return text.slice(from, to);
}
function original(text, name) {
  return section(text, `<!-- BEGIN ORIGINAL ${name} -->\n`, `<!-- END ORIGINAL ${name} -->`)
    .split(`<!-- BEGIN ORIGINAL ${name} -->\n`)[1];
}
async function sources() {
  return Object.fromEntries(await Promise.all(SOURCE_DEFINITIONS.map(async ({source_path: file}) => [file, await read(file)])));
}
const project = (sourceDocuments) => buildProjection({
  sourceCommit: "8580c2639489c14c59e7010a0c4bcdf941b9e30f",
  generatedAt: "2026-09-20T00:00:00.000Z", sourceDocuments
});

test("Fork 1 archives preserve exact baseline bytes and cannot become mandatory RAP sources", async () => {
  const history = await read("docs/ops/HEDGR_AUTHORITY_HISTORY_PRE_FORK_1.md");
  const agents = await read("docs/ops/governance/AGENTS_PRE_FORK_1.md");
  for (const [text, name, hash] of [
    [history, "PREFIX", "89184b7aaa25716dfda568e38cc3e9114fc7442d2a3837f04fe57079e8d972c0"],
    [history, "LIVE SECTIONS", "26e96efa037c37ff9545d2681bdf9b6f99bfc51a410f923ac8e783d716b2138d"],
    [agents, "AGENTS", "16f7df58760234566575c6563af6386ed13ec971fdf1bf60b9ad9aad16f1ea6e"]
  ]) {
    assert.match(text, /HISTORICAL \/ NON-OPERATIVE/);
    assert.equal(createHash("sha256").update(original(text, name)).digest("hex"), hash);
  }
  assert.ok(SOURCE_DEFINITIONS.every(({source_path: file}) => !/PRE_FORK_1/.test(file)));
});

test("Fork 1 retains current nested scope, amendment and release controls verbatim", async () => {
  const history = original(await read("docs/ops/HEDGR_AUTHORITY_HISTORY_PRE_FORK_1.md"), "LIVE SECTIONS");
  const live = section(await read("docs/ops/HEDGR_STATUS.md"), "## 7a.", "## 8.");
  for (const [start, end] of [
    ["### Lane G — no active research", "### Completed nested Lane V"],
    ["### Shared Home / Activity / Settings baseline amendment", "### Active remaining nested Lane V"],
    ["**Required participant outcomes:**", "### Archived Lane N brief"]
  ]) {
    assert.ok(live.includes(section(history, start, end).trim()), `Changed protected block: ${start}`);
  }
  const oldWeekend = section(history, "### Active remaining nested Lane V", "### Completed temporary repository support");
  assert.ok(live.includes(oldWeekend.slice(oldWeekend.indexOf("\n") + 1).trim()), "Changed retained weekend scope");
  assert.match(live, /### Deferred nested Lane V — CLASS-A-VAL-002-WEEKEND-PREP-001 \(retained brief\)/);
  const oldE = section(history, "### Lane E — `SE-REASON-001`", "#### Completed nested research brief");
  const newE = section(live, "### Lane E — `SE-REASON-001`", "**Historical briefs:**");
  assert.ok(newE.includes(oldE.slice(oldE.indexOf("**Current nested posture (§290):**")).trim()));
  const oldV = section(history, "### Lane V — `CLASS-A-VAL-002`", "#### Completed nested refinement brief");
  assert.ok(live.includes(section(oldV, "**Objective:**", "**Current posture (lanes):**").trim()));
});

test("Fork 1 retains the standing AGENTS execution contract without dated overrides", async () => {
  const before = original(await read("docs/ops/governance/AGENTS_PRE_FORK_1.md"), "AGENTS");
  const after = await read("AGENTS.md");
  const registered = section(after, "## 9) Registered agent roles", "## 10) Execution modes and action controls");
  for (const [number, role, file, mode] of [
    ["9.1", "Implementer", "codex-implementer.md", "`PROPOSE_ONLY` by default; `ACT_WITH_CONFIRMATION` only when explicitly authorised"],
    ["9.2", "Verifier", "codex-verifier.md", "`READ_ONLY`"],
    ["9.3", "Repo Steward", "codex-repo-steward.md", "`PROPOSE_ONLY` by default; `ACT_WITH_CONFIRMATION` only when explicitly authorised"],
    ["9.4", "Synthesizer", "codex-synthesizer.md", "`READ_ONLY`"],
    ["9.8", "Product Experience Lead", "codex-product-experience-lead.md", "`PROPOSE_ONLY`"],
    ["9.9", "Human Narrative Lead", "codex-human-narrative-lead.md", "`PROPOSE_ONLY`"],
    ["9.10", "Narrative Steward", "codex-narrative-steward.md", "`PROPOSE_ONLY`"]
  ]) {
    const pointer = number === "9.8"
      ? `Canonical role: \`docs/agents/skills/${file}\`.`
      : `Canonical contract: \`docs/agents/skills/${file}\`.`;
    const contract = `${pointer} Execution mode: ${mode}.`;
    assert.ok(registered.includes(`### ${number} ${role}\n${contract}`), `${role} has the expected canonical contract and mode`);
    assert.equal(registered.split(`### ${number} ${role}`).length - 1, 1, `${role} must be registered once`);
  }
  assert.match(registered, /### 9\.8 Product Experience Lead/);
  assert.match(registered, /### 9\.9 Human Narrative Lead[\s\S]*?Governing principle: \*\*Humanise the meaning\. Never strengthen the claim\.\*\*/);
  assert.match(registered, /### 9\.10 Narrative Steward[\s\S]*?treat founder cognition \/ Vault material as context rather than repo truth/);
  for (const [number, role] of [["9.5", "Explorer"], ["9.6", "Tester"], ["9.7", "Reconstructor"]]) {
    assert.ok(registered.includes(`### ${number} ${role}\nCanonical contract: \`AGENTS.md inline\`.`));
  }
  assert.match(registered, /This topology describes functional separation only\. It creates no sequencing, approval, handoff, task-activation or execution authority\./);
  assert.match(after, /All agent outputs are non-authoritative by default unless and until absorbed into the governed repo chain under the applicable authority\./);
  const normalize = (text) => text.slice(text.lastIndexOf("## 1) Purpose"))
    // The authorised reading/maintenance addition is the only new standing section.
    .replace(/### Reading procedure\n[\s\S]*?(?=## 6\) Environment Flags)/, "")
    .replace("The repo requires Node 24.22.1 (pinned in `.nvmrc`). Use `nvm use 24.22.1` before running any Node/pnpm commands. The VM default may be Node 22; always switch first.", "The repo requires Node 20 (pinned in `.nvmrc`). Use `nvm use 20` before running any Node/pnpm commands. The VM default may be Node 22; always switch first.")
    .replace(/Current parallelism posture:[\s\S]*?(?=### Green Lane operator rules)/, "")
    .replace(/\n- \*\*TDD standing posture for Engine and Home runtime §7a briefs \(binding; §346\):[^\n]+/, "")
    .replace(/\n- Smallest durable change, then prove the real result:[^\n]+/, "")
    .replace(" — `magic` is local-only", "")
    .replace(" — `live` is local-only, never CI", "")
    .replace("## 9) Registered agent roles", "## 9) Approved agent roles")
    .replace(/### Role Registration Contract\n[\s\S]*?(?=### 9\.1 Implementer)/, "")
    .replace(/Canonical contract: `(?:docs\/agents\/skills\/codex-[^`]+|AGENTS\.md inline)`\.(?: Execution mode: [^\n]+)?\n\n/g, "")
    .replace(/### 9\.9 Human Narrative Lead[\s\S]*?(?=### Role topology — descriptive only)/, "")
    .replace(/### Role topology — descriptive only[\s\S]*?(?=\n## 10\) Execution modes and action controls)/, "")
    .replace("All agent outputs are non-authoritative by default unless and until absorbed into the governed repo chain under the applicable authority. Role-specific contracts may impose stricter limits.", "Verifier, Tester, Explorer, and Reconstructor outputs remain non-authoritative unless absorbed into the governed repo chain.")
    // OPS-AGENTS-TRIM-001 relocates non-rule §19 setup text to docs/dev/cloud-setup.md.
    .replace(/\n## 19\) Cursor Cloud specific instructions\n[\s\S]*?(?=\n## |$)/, "\n")
    .replace(/### 9\.8 Product Experience Lead[\s\S]*?(?=### 9\.\d+ |## 10\) Execution modes and action controls)/, "");
  assert.equal(normalize(after), normalize(before));
  assert.equal((after.match(/^# AGENTS.md/gm) ?? []).length, 1);
  assert.equal((after.match(/^Current parallelism posture:/gm) ?? []).length, 1);
  pinRemainingSection19(after);
});

const REMAINING_SECTION_19 = `## 19) Cursor Cloud specific instructions

See \`docs/dev/cloud-setup.md\` (moved verbatim by OPS-AGENTS-TRIM-001).
### Validation commands

See \`README.md\` — quick reference:
- \`pnpm -w lint\` — ESLint
- \`pnpm -w test\` — Vitest
- \`pnpm -w typecheck\` — TypeScript check
- \`pnpm run validate\` — all of the above plus trust checks

`;
const REMAINING_SECTION_19_SHA256 = "7bb16ceac3021ea1966cf8094362ebde01496c12e8c28e3e182be476391d2dac";
const VAL_SHA256 = "3b2b76f9dcd94d4dad4fee90b94340f933e5c50ad2954359b5552348eae7310f";
const PROTECTED_FORK1_LITERALS = [
  "This topology describes functional separation only. It creates no sequencing, approval, handoff, task-activation or execution authority.",
  "All agent outputs are non-authoritative by default unless and until absorbed into the governed repo chain under the applicable authority.",
  "The repo requires Node 24.22.1 (pinned in `.nvmrc`). Use `nvm use 24.22.1` before running any Node/pnpm commands. The VM default may be Node 22; always switch first.",
  "The repo requires Node 20 (pinned in `.nvmrc`). Use `nvm use 20` before running any Node/pnpm commands. The VM default may be Node 22; always switch first.",
];

function pinRemainingSection19(after) {
  const remaining = REMAINING_SECTION_19;
  assert.notEqual(remaining, "", "§19 pin must not be an empty pair");
  assert.equal(createHash("sha256").update(remaining).digest("hex"), REMAINING_SECTION_19_SHA256);
  assert.equal(after.split(remaining).length - 1, 1, "remaining §19 text must occur exactly once");
  assert.equal(after.slice(after.indexOf("## 19) Cursor Cloud specific instructions")), remaining);
  const val = remaining.slice(remaining.indexOf("### Validation commands"));
  assert.notEqual(val, "", "VAL pin must not be an empty pair");
  assert.equal(createHash("sha256").update(val).digest("hex"), VAL_SHA256);
  for (const literal of PROTECTED_FORK1_LITERALS) {
    assert.notEqual(literal, "", "protected Fork 1 literal must not be empty");
    assert.equal(remaining.includes(literal), false, "§19 pin must not overlap a protected Fork 1 literal");
    assert.equal(literal.includes(remaining), false, "protected Fork 1 literal must not overlap the §19 pin");
  }
}

test("OPS-AGENTS-TRIM-001 remaining §19 pin is non-empty, exact, and does not overlap protected literals", async () => {
  pinRemainingSection19(await read("AGENTS.md"));
});

function extractSequencingPosture(status) {
  const lines = status.split("\n");
  const sectionStart = lines.indexOf("## 7. Current sequence and active status");
  const sectionEnd = lines.findIndex((line) => line.startsWith("## 7a. "));
  assert.ok(sectionStart >= 0 && sectionStart < sectionEnd);
  assert.equal(lines.lastIndexOf("## 7. Current sequence and active status"), sectionStart);
  const prefix = "- **Sequencing posture:**";
  const matches = lines.slice(sectionStart + 1, sectionEnd)
    .filter((line) => line.trimStart().startsWith(prefix));
  assert.equal(matches.length, 1, "Expected exactly one §7 sequencing-posture line");
  assert.ok(matches[0].startsWith(prefix + " "));
  const posture = matches[0].slice(prefix.length + 1);
  assert.ok(posture.length > 0 && posture === posture.trim() && !/[\r\u2028\u2029]/u.test(posture));
  return posture;
}

test("the independent extractor rejects a duplicate §7 sequencing posture", () => {
  const fixture = [
    "## 7. Current sequence and active status",
    "- **Sequencing posture:** First fixture line.",
    "## 7a. Fixture brief"
  ];
  assert.equal(extractSequencingPosture(fixture.join("\n")), "First fixture line.");
  fixture.splice(2, 0, "- **Sequencing posture:** Duplicate fixture line.");
  assert.throws(() => extractSequencingPosture(fixture.join("\n")), /exactly one §7 sequencing-posture line/);
});

test("Fork 1 preserves projected occupancy, sequencing and all non-authorising flags", async () => {
  const current = await sources();
  const history = await read("docs/ops/HEDGR_AUTHORITY_HISTORY_PRE_FORK_1.md");
  const baseline = {...current,
    "AGENTS.md": original(await read("docs/ops/governance/AGENTS_PRE_FORK_1.md"), "AGENTS"),
    "docs/ops/HEDGR_STATUS.md": original(history, "PREFIX") + original(history, "LIVE SECTIONS")
  };
  const currentSequencing = extractSequencingPosture(current["docs/ops/HEDGR_STATUS.md"]);
  const before = project(baseline);
  const after = project(current);
  assert.equal(before.validation.ok, true);
  assert.equal(after.validation.ok, true);
  // The Founder-authorised Research Two-Beat ticket supersedes the archived
  // sequencing sentence. Keep the archive immutable, assert the exact replacement and
  // compare every other projected field without exception.
  const sequencing = before.projection.payload.fields.sequencing_posture;
  assert.equal((sequencing.value.match(/shared-baseline amendment/g) ?? []).length, 2);
  sequencing.value = sequencing.value.replaceAll(
    "shared-baseline amendment", "synthetic Home compact FX insight amendment"
  );
  const oldRelease = "draft PR #550 and existing unfinished Form are preserved. Participant distribution remains paused; no runtime scope beyond the bounded synthetic Home compact FX insight amendment, Lane G change, standing delegation, parent closeout or financial capability.";
  assert.equal(sequencing.value.split(oldRelease).length - 1, 1);
  assert.equal(after.projection.payload.fields.sequencing_posture.value, currentSequencing);
  sequencing.value = currentSequencing;
  for (const [projection, inputs] of [[before.projection, baseline], [after.projection, current]]) {
    for (const source of projection.sources) {
      assert.equal(source.content_sha256, createHash("sha256").update(inputs[source.source_path]).digest("hex"));
    }
  }
  const normalized = structuredClone(after.projection);
  normalized.payload.fields.authority_boundaries.value = before.projection.payload.fields.authority_boundaries.value;
  normalized.sources.forEach((source, index) => {
    source.content_sha256 = before.projection.sources[index].content_sha256;
  });
  assert.deepEqual(normalized, before.projection);
  assert.match(after.projection.payload.fields.authority_boundaries.value, /Historical passes and completed briefs cannot supply current occupancy/);
  assert.match(after.projection.payload.fields.authority_boundaries.value, /Accepted ADRs, active doctrine, AGENTS/);
  assert.equal(after.projection.execution_authority, false);
  assert.equal(after.projection.mutation_allowed, false);
  assert.equal(after.projection.ticket_activation_allowed, false);
  assert.equal(after.projection.sequencing_allowed, false);
});

test("current-source conflict still fails with history unable to reconcile it", async () => {
  const current = await sources();
  current["AGENTS.md"] = current["AGENTS.md"].replaceAll("CLASS-A-VAL-002", "UNAUTHORISED-001");
  const result = project(current);
  assert.equal(result.validation.ok, false);
  assert.equal(result.projection.conflicts.length, 1);
  assert.equal(result.projection.execution_authority, false);
});
