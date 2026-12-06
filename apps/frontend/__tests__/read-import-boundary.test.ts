// @vitest-environment node

import { readFileSync, readdirSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';
import ts from 'typescript';
import { expect, test } from 'vitest';
import { computeDanielRead, DANIEL_READ_ENGINE_VERSION } from '../lib/engine/daniel-read';
import { computeSarahRead, SARAH_EXAMPLE_INPUTS, SARAH_READ_ENGINE_VERSION } from '../lib/engine/sarah-read';
import { computeSarahCurrencyMatch } from '../lib/engine/sarah-currency-match';
import { DANIEL_GOLDEN_GRID } from './engine-daniel-read.golden';

const frontendRoot = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const engineRoot = join(frontendRoot, 'lib/engine');
const simulationGuard = join(frontendRoot, 'lib/dev/local-simulation-guard.ts');
const factRoot = join(frontendRoot, 'lib/facts');
const factSchema = join(factRoot, 'schema.ts');
const seams = new Map([
  ['../dev/local-simulation-guard', simulationGuard],
  ['../facts/schema', factSchema],
]);

function filesUnder(root: string): string[] {
  expect(realpathSync(root)).toBe(root);
  return readdirSync(root, { recursive: true, withFileTypes: true }).flatMap((entry) => {
    const file = join(entry.parentPath, entry.name);
    expect(entry.isSymbolicLink(), file).toBe(false);
    return entry.isFile() ? [file] : [];
  });
}

function sourceFiles(root: string): string[] {
  return filesUnder(root).filter((file) => /\.[cm]?[jt]sx?$/.test(file));
}

function moduleSpecifiers(file: string, text: string): Array<string | undefined> {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
  const specifiers: Array<string | undefined> = [];

  function collect(expression: ts.Node | undefined): void {
    specifiers.push(expression && ts.isStringLiteralLike(expression) ? expression.text : undefined);
  }

  function visit(node: ts.Node): void {
    if (ts.isImportDeclaration(node) || (ts.isExportDeclaration(node) && node.moduleSpecifier)) {
      collect(node.moduleSpecifier);
    } else if (ts.isExternalModuleReference(node)) {
      collect(node.expression);
    } else if (ts.isImportTypeNode(node)) {
      collect(ts.isLiteralTypeNode(node.argument) ? node.argument.literal : undefined);
    } else if (ts.isCallExpression(node)) {
      const callee = node.expression;
      if (callee.kind === ts.SyntaxKind.ImportKeyword || (ts.isIdentifier(callee) && callee.text === 'require')) {
        collect(node.arguments[0]);
      }
    }
    ts.forEachChild(node, visit);
  }

  visit(source);
  for (const reference of source.referencedFiles) specifiers.push(reference.fileName);
  for (const reference of source.typeReferenceDirectives) specifiers.push(reference.fileName);
  return specifiers;
}

function isAllowed(file: string, specifier: string | undefined): boolean {
  if (!specifier || !/^\.\.?\//.test(specifier)) return false;
  const { resolvedModule } = ts.resolveModuleName(specifier, file, {
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    resolveJsonModule: true,
    allowJs: true,
  }, ts.sys);
  if (!resolvedModule) return false;

  const target = realpathSync(resolvedModule.resolvedFileName);
  const fromEngine = relative(engineRoot, target);
  return target === seams.get(specifier) ||
    (fromEngine !== '..' && !fromEngine.startsWith('..' + sep) && !isAbsolute(fromEngine));
}

function forbiddenImports(file: string, source: string): string[] {
  return moduleSpecifiers(file, source)
    .filter((specifier) => !isAllowed(file, specifier))
    .map((specifier) => specifier ?? '<nonliteral module specifier>');
}

test('READ-BOUNDARY-01 ESLint rejects a restricted import from lib/engine', async () => {
  const eslint = new ESLint({ cwd: frontendRoot });
  const [result] = await eslint.lintText(
    "import { defiAdapter } from '../defi'; export { defiAdapter };",
    { filePath: 'lib/engine/__boundary-probe__.ts' },
  );
  expect(result.messages).toContainEqual(expect.objectContaining({
    ruleId: 'no-restricted-imports',
    severity: 2,
    message: expect.stringContaining('ADR 0028'),
  }));
});

test('READ-BOUNDARY-02 lib/engine imports only engine modules and allowlisted seams', () => {
  const files = sourceFiles(engineRoot);
  expect(files.length).toBeGreaterThan(0);
  const violations = files.flatMap((file) =>
    forbiddenImports(file, readFileSync(file, 'utf8')).map((specifier) => `${relative(frontendRoot, file)}: ${specifier}`)
  );
  expect(violations).toEqual([]);
  expect(moduleSpecifiers(simulationGuard, readFileSync(simulationGuard, 'utf8'))).toEqual([]);
});

test('READ-BOUNDARY-03 scanner rejects forbidden specifiers', () => {
  const file = join(engineRoot, '__boundary-probe__.ts');
  const staticSpecifiers = [
    '../defi',
    '../payments/provider',
    '../fx/providers/x',
    '../live-rate/exchange-rate-api',
    '../../app/api/fx/route',
    '@/lib/defi',
    'node:fs',
    'react',
    './absent-module',
  ];
  for (const specifier of staticSpecifiers) {
    expect(forbiddenImports(file, `import '${specifier}';`)).toEqual([specifier]);
  }
  expect(forbiddenImports(file, "export { value } from '../defi';")).toEqual(['../defi']);
  expect(forbiddenImports(file, "import type { Value } from '../defi';")).toEqual(['../defi']);
  expect(forbiddenImports(file, "type Value = import('../defi').Value;")).toEqual(['../defi']);
  expect(forbiddenImports(file, "import('../defi');")).toEqual(['../defi']);
  expect(forbiddenImports(file, "require('../payments');")).toEqual(['../payments']);
  expect(forbiddenImports(file, 'import(target); require(target);')).toEqual([
    '<nonliteral module specifier>',
    '<nonliteral module specifier>',
  ]);
  expect(forbiddenImports(file, "export * from './types'; import('../dev/local-simulation-guard');")).toEqual([]);
});

test('READ-BOUNDARY-04 lib/facts is an import-free leaf', () => {
  const files = sourceFiles(factRoot);
  expect(files).toContain(factSchema);
  for (const file of files) {
    expect(moduleSpecifiers(file, readFileSync(file, 'utf8')), file).toEqual([]);
  }
});

test('READ-BOUNDARY-05 Engine files contain no inline ESLint directives', () => {
  const inlineDirective = /\/[/*]\s*eslint-disable(?:-next-line|-line)?(?=\s|\*\/|$)|\/\*\s*eslint\s/u;
  const files = filesUnder(engineRoot).filter((file) => inlineDirective.test(readFileSync(file, 'utf8')));

  expect(files.map((file) => relative(frontendRoot, file))).toEqual([]);
});

test('READ-BOUNDARY-06 an inline disable cannot suppress the Engine import restriction', async () => {
  const path = 'lib/engine/__boundary-probe__.ts';
  const source = "/* eslint-disable no-restricted-imports */\nexport { example } from '../defi';";
  const eslint = new ESLint({ cwd: frontendRoot });
  const [result] = await eslint.lintText(source, { filePath: path });

  expect(result.messages).toContainEqual(expect.objectContaining({
    ruleId: 'no-restricted-imports',
    severity: 2,
  }));
  expect(forbiddenImports(join(frontendRoot, path), source)).toEqual(['../defi']);
});

const incidentalFields = {
  providerId: 'incidental',
  distributorId: 'incidental',
  hedgrFeeBasis: 1,
  revenueShare: 1,
};

test('Daniel and Sarah example reads preserve their values and versions with incidental fields', () => {
  for (const { name, input } of DANIEL_GOLDEN_GRID) {
    const read = computeDanielRead({ ...input, ...incidentalFields });
    expect(read, name).toStrictEqual(computeDanielRead(input));
    expect(read.engineVersion, name).toBe(DANIEL_READ_ENGINE_VERSION);
  }
  for (const { name, input } of SARAH_EXAMPLE_INPUTS) {
    const read = computeSarahRead({ ...input, ...incidentalFields });
    expect(read, name).toStrictEqual(computeSarahRead(input));
    expect(read.engineVersion, name).toBe(SARAH_READ_ENGINE_VERSION);
  }
});

test('Sarah currency-match rejects each incidental field with RangeError and no result', () => {
  for (const { name, input } of SARAH_EXAMPLE_INPUTS) {
    const matchInput = {
      savingsCurrency: 'ZMW' as const,
      feeFixedCurrency: input.declaredFee.currency,
      asOf: input.asOf,
    };
    for (const [field, value] of Object.entries(incidentalFields)) {
      let read: ReturnType<typeof computeSarahCurrencyMatch> | undefined;
      const context = `${name}: ${field}`;
      expect(() => {
        read = computeSarahCurrencyMatch({ ...matchInput, [field]: value });
      }, context).toThrow(RangeError);
      expect(read, context).toBeUndefined();
    }
  }
});
