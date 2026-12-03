import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { basename, dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const LANGUAGES = ["id", "en", "ms-MY", "ja", "zh-CN", "ru"] as const;
type Language = (typeof LANGUAGES)[number];
const TARGETS = ["ms-MY", "zh-CN", "ru"] as const;

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const localesRoot = resolve(projectRoot, "artifacts/numatik/src/locales");
const pagesRoot = resolve(projectRoot, "artifacts/numatik/src/pages");
const coveragePath = resolve(projectRoot, "docs/i18n-coverage.md");
const glossaryPath = resolve(projectRoot, "docs/glossary.md");

type Coverage = {
  name: string;
  kind: "json" | "page";
  path: string;
  values: Map<Language, Map<string, string>>;
  localeCounts: Map<Language, { total: number; real: number; baseline: number; missing: number }>;
};

function propertyName(name: ts.PropertyName | undefined): string | undefined {
  if (!name) return undefined;
  if (ts.isIdentifier(name) || ts.isStringLiteral(name) || ts.isNoSubstitutionTemplateLiteral(name) || ts.isNumericLiteral(name)) {
    return name.text;
  }
  return undefined;
}

function flatten(value: unknown, prefix = "", output = new Map<string, string>()): Map<string, string> {
  if (typeof value === "string") {
    output.set(prefix, value);
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => flatten(item, prefix ? `${prefix}.${index}` : String(index), output));
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, output);
    }
  }
  return output;
}

function walkFiles(directory: string, extension: string, output: string[] = []): string[] {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) walkFiles(path, extension, output);
    else if (entry.name.endsWith(extension)) output.push(path);
  }
  return output;
}

function unwrap(expression: ts.Expression): ts.Expression {
  let current = expression;
  while (ts.isParenthesizedExpression(current) || ts.isAsExpression(current) || ts.isSatisfiesExpression(current)) {
    current = current.expression;
  }
  return current;
}

function collectDeclarations(source: ts.SourceFile): Map<string, ts.Expression[]> {
  const declarations = new Map<string, ts.Expression[]>();
  const visit = (node: ts.Node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
      declarations.set(node.name.text, [...(declarations.get(node.name.text) ?? []), node.initializer]);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return declarations;
}

function resolveObject(expression: ts.Expression, declarations: Map<string, ts.Expression[]>): ts.ObjectLiteralExpression | undefined {
  const value = unwrap(expression);
  if (ts.isObjectLiteralExpression(value)) return value;
  if (ts.isIdentifier(value)) {
    for (const candidate of declarations.get(value.text) ?? []) {
      const resolved = resolveObject(candidate, declarations);
      if (resolved) return resolved;
    }
  }
  return undefined;
}

function expressionToValue(expression: ts.Expression): unknown {
  const value = unwrap(expression);
  if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) return value.text;
  if (ts.isNumericLiteral(value)) return Number(value.text);
  if (value.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (value.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isArrayLiteralExpression(value)) return value.elements.map(expressionToValue);
  if (ts.isObjectLiteralExpression(value)) {
    const output: Record<string, unknown> = {};
    for (const property of value.properties) {
      if (!ts.isPropertyAssignment(property)) continue;
      const key = propertyName(property.name);
      if (key) output[key] = expressionToValue(property.initializer);
    }
    return output;
  }
  return undefined;
}

function collectPageMaps(filePath: string): Coverage[] {
  const sourceText = readFileSync(filePath, "utf8");
  const source = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const declarations = collectDeclarations(source);
  const result: Coverage[] = [];
  const seen = new Set<string>();

  const visit = (node: ts.Node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const entries = new Map<Language, ts.Expression | undefined>();
      for (const property of node.properties) {
        if (!ts.isPropertyAssignment(property)) continue;
        const key = propertyName(property.name);
        if (key && LANGUAGES.includes(key as Language)) entries.set(key as Language, property.initializer);
      }
      if (entries.has("id") || entries.has("en")) {
        const values = new Map<Language, Map<string, string>>();
        for (const [language, expression] of entries) {
          if (!expression) continue;
          const object = resolveObject(expression, declarations) ?? (ts.isObjectLiteralExpression(unwrap(expression)) ? unwrap(expression) as ts.ObjectLiteralExpression : undefined);
          if (!object) continue;
          const plain = expressionToValue(object);
          if (plain && typeof plain === "object") values.set(language, flatten(plain));
        }
        if (values.size) {
          const line = source.getLineAndCharacterOfPosition(node.getStart()).line + 1;
          const label = `${relative(projectRoot, filePath)}@${line}`;
          if (!seen.has(label)) {
            seen.add(label);
            result.push({ name: label, kind: "page", path: filePath, values, localeCounts: new Map() });
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return result;
}

function countLocaleValues(values: Map<string, string> | undefined): Map<string, string> {
  return values ?? new Map();
}

function isMathLike(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (/^[\d\s.,+\-−–—/()×÷:=<>%°$Rp]+$/u.test(trimmed)) return true;
  if (/^\\?[A-Za-z]{1,2}$/.test(trimmed)) return true;
  if (/\\(?:frac|dfrac|times|cdot|sqrt|begin|end|text|mathrm)/u.test(trimmed)) return true;
  return false;
}

function placeholders(value: string): string[] {
  const tags = [...value.matchAll(/{{[^{}]+}}|\{[0-9]+\}|<[^>]+>/g)].map((match) => match[0]).sort();
  return [...new Set(tags)];
}

function latinRuns(value: string): number[] {
  return [...value.matchAll(/[A-Za-z]{13,}/g)].map((match) => match[0].length);
}

function englishIndonesianWords(value: string): string[] {
  const words = value.match(/[A-Za-zÀ-ÿ]+/g) ?? [];
  const stop = new Set(["and", "or", "the", "of", "to", "for", "with", "is", "a", "b", "c", "x", "y", "n"]);
  return [...new Set(words.filter((word) => word.length >= 3 && !stop.has(word.toLowerCase()) && /^[A-Za-z]+$/.test(word)))];
}

function parseGlossary(): Map<string, { en: string; ms: string; ja: string; zh: string; ru: string }> {
  const result = new Map<string, { en: string; ms: string; ja: string; zh: string; ru: string }>();
  const text = readFileSync(glossaryPath, "utf8");
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith("|") || line.includes("---") || line.includes(" id ")) continue;
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    if (cells.length >= 6) {
      result.set(cells[0].toLowerCase(), { en: cells[1], ms: cells[2], ja: cells[3], zh: cells[4], ru: cells[5] });
    }
  }
  return result;
}

function qualityIssues(source: string, target: string, language: Language, glossary: Map<string, { en: string; ms: string; ja: string; zh: string; ru: string }>): string[] {
  const issues: string[] = [];
  const sourcePlaces = placeholders(source).join("|");
  const targetPlaces = placeholders(target).join("|");
  if (sourcePlaces !== targetPlaces) issues.push("placeholder/tag");

  const sourceLower = source.toLowerCase();
  for (const [term, mapping] of glossary) {
    if (!sourceLower.includes(term)) continue;
    const mapped = language === "en" ? mapping.en : language === "ms-MY" ? mapping.ms : language === "ja" ? mapping.ja : language === "zh-CN" ? mapping.zh : language === "ru" ? mapping.ru : "";
    if (mapped && !target.toLowerCase().includes(mapped.toLowerCase())) issues.push(`glosarium:${term}`);
  }

  if (language === "zh-CN" && latinRuns(target).length) issues.push("zh-Latin");
  if (language === "ru") {
    const suspicious = englishIndonesianWords(target).filter((word) => word !== "ANBK" && word !== "UN" && word !== "TKA");
    if (suspicious.length) issues.push(`ru-English/Indonesia:${suspicious.slice(0, 3).join(",")}`);
  }
  return [...new Set(issues)];
}

function analyzeCoverage(item: Coverage, glossary: Map<string, { en: string; ms: string; ja: string; zh: string; ru: string }>): {
  counts: Map<Language, { total: number; real: number; baseline: number; missing: number }>;
  issues: Map<Language, number>;
} {
  const counts = new Map<Language, { total: number; real: number; baseline: number; missing: number }>();
  const issues = new Map<Language, number>();
  const sourceId = item.values.get("id") ?? new Map<string, string>();
  const sourceEn = item.values.get("en") ?? new Map<string, string>();

  for (const language of LANGUAGES) {
    const target = item.values.get(language) ?? new Map<string, string>();
    const union = new Set([...sourceId.keys(), ...target.keys()]);
    let total = 0;
    let real = 0;
    let baseline = 0;
    let missing = 0;
    let issueCount = 0;

    for (const key of union) {
      if (language === "id" || language === "en" || language === "ja") continue;
      const idValue = sourceId.get(key);
      const enValue = sourceEn.get(key);
      const targetValue = target.get(key);
      if (!targetValue || !targetValue.trim()) missing++;
      if (!targetValue) continue;
      total++;
      if (!idValue && !enValue) continue;
      const source = idValue ?? enValue ?? "";
      const trimmed = targetValue.trim();
      const isCandidate = !isMathLike(trimmed) && !(language === "ms-MY" && trimmed.length < 12);
      const matchesSource = trimmed === source.trim() || trimmed === (enValue ?? "").trim();
      if (isCandidate && matchesSource) baseline++;
      else real++;

      for (const [qualityKey, qualityValue] of [[key, targetValue]] as const) {
        issueCount += qualityIssues(source, qualityValue, language, glossary).length;
      }
    }
    counts.set(language, { total, real, baseline, missing });
    issues.set(language, issueCount);
  }
  return { counts, issues };
}

function displayName(filePath: string): string {
  const relativePath = relative(projectRoot, filePath).split(sep).join("/");
  return relativePath;
}

function namespaceKey(path: string): string {
  const segments = path.split(".");
  if (segments[0] === "practice") return segments.slice(0, 3).join(".");
  return segments[0] ?? "(root)";
}

function localeCoverage(): Coverage[] {
  const result: Coverage[] = [];
  for (const fileName of readdirSync(localesRoot).filter((name) => name.endsWith(".json")).sort()) {
    const filePath = resolve(localesRoot, fileName);
    const language = fileName.replace(/\.json$/, "") as Language;
    if (!LANGUAGES.includes(language)) continue;
    const locale = JSON.parse(readFileSync(filePath, "utf8")) as Record<string, unknown>;
    result.push({
      name: fileName,
      kind: "json",
      path: filePath,
      values: new Map([[language, flatten(locale)]]),
      localeCounts: new Map(),
    });
  }
  return result;
}

function countInlinePracticeQuestions(): Array<{ file: string; storage: string; count: number }> {
  const result: Array<{ file: string; storage: string; count: number }> = [];
  for (const filePath of walkFiles(resolve(pagesRoot, "tugas-latihan-mandiri"), ".tsx")) {
    const source = readFileSync(filePath, "utf8");
    const inlineStrings = [...source.matchAll(/(?:content|stem|text|instruction)\s*:\s*(?:`[^`]*`|"[^"]*"|'[^']*')/g)].length;
    if (inlineStrings) result.push({ file: displayName(filePath), storage: "inline komponent", count: inlineStrings });
  }
  return result.sort((a, b) => b.count - a.count || a.file.localeCompare(b.file));
}

function main() {
  const glossary = parseGlossary();
  const coverages: Coverage[] = [];

  for (const fileName of readdirSync(localesRoot).filter((name) => name.endsWith(".json")).sort()) {
    const filePath = resolve(localesRoot, fileName);
    const language = fileName.replace(/\.json$/, "") as Language;
    if (!LANGUAGES.includes(language)) continue;
    const locale = JSON.parse(readFileSync(filePath, "utf8")) as Record<string, unknown>;
    coverages.push({
      name: `locale:${language}`,
      kind: "json",
      path: filePath,
      values: new Map([[language, flatten(locale)]]),
      localeCounts: new Map(),
    });
  }

  const pageFiles = [
    ...walkFiles(resolve(pagesRoot, "buku-animasi-matematika"), ".tsx"),
    ...walkFiles(resolve(pagesRoot, "tugas-latihan-mandiri"), ".tsx"),
  ];
  for (const filePath of pageFiles) coverages.push(...collectPageMaps(filePath));

  const localeJson = coverages.filter((item) => item.kind === "json");
  const pageMaps = coverages.filter((item) => item.kind === "page");
  const output: string[] = [
    "# Cakupan Lokalisasi",
    "",
    `Dihasilkan oleh \`pnpm i18n:coverage\`. Fase ini hanya mengukur; belum menyelesaikan terjemahan baseline.`,
    "",
    "## Locale JSON",
    "",
    "| Locale | Namespace | Total string | Terjemahan nyata | Salinan baseline | Kosong/key hilang |",
    "| --- | --- | ---: | ---: | ---: | ---: |",
  ];

  const localeByLanguage = new Map<Language, Map<string, { total: number; real: number; baseline: number; missing: number }>>();
  for (const language of LANGUAGES) localeByLanguage.set(language, new Map());
  for (const item of localeJson) {
    const language = item.name.replace("locale:", "") as Language;
    const localeValues = item.values.get(language) ?? new Map();
    const idData = localeJson.find((entry) => entry.name === "locale:id")?.values.get("id") ?? new Map();
    const enData = localeJson.find((entry) => entry.name === "locale:en")?.values.get("en") ?? new Map();
    const namespaces = new Map<string, { total: number; real: number; baseline: number; missing: number }>();

    for (const [key, value] of localeValues) {
      const namespace = key.startsWith("practice.") ? namespaceKey(key) : key.split(".")[0] ?? "(root)";
      const stats = namespaces.get(namespace) ?? { total: 0, real: 0, baseline: 0, missing: 0 };
      if (!value.trim()) stats.missing++;
      else if (language === "ms-MY" || language === "zh-CN" || language === "ru") {
        stats.total++;
        const idValue = idData.get(key);
        const enValue = enData.get(key);
        const candidate = !isMathLike(value) && !(language === "ms-MY" && value.trim().length < 12);
        if (candidate && (value.trim() === idValue?.trim() || value.trim() === enValue?.trim())) stats.baseline++;
        else stats.real++;
      } else {
        stats.total++;
        stats.real++;
      }
      namespaces.set(namespace, stats);
    }
    localeByLanguage.set(language, namespaces);
  }

  for (const language of TARGETS) {
    const namespaces = [...(localeByLanguage.get(language) ?? new Map())]
      .sort((a, b) => (b[1].baseline + b[1].missing) - (a[1].baseline + a[1].missing) || a[0].localeCompare(b[0]));
    for (const [namespace, stats] of namespaces) {
      output.push(`| ${language} | \`${namespace}\` | ${stats.total} | ${stats.real} | ${stats.baseline} | ${stats.missing} |`);
    }
  }

  output.push("", "## Buku Animasi Matematika", "", "| Urutan belum terjemah | Topik | File | Map |");
  const bookTopics = new Map<string, Coverage[]>();
  for (const item of pageMaps) {
    if (!item.path.includes("/buku-animasi-matematika/")) continue;
    const rel = relative(resolve(pagesRoot, "buku-animasi-matematika"), item.path).split(sep);
    const topic = rel.length > 1 ? rel[0] : "(root)";
    bookTopics.set(topic, [...(bookTopics.get(topic) ?? []), item]);
  }
  const bookRows: Array<{ topic: string; unmapped: number; files: number; maps: number }> = [];
  for (const [topic, items] of bookTopics) {
    let unmapped = 0;
    for (const item of items) {
      const analysis = analyzeCoverage(item, glossary);
      for (const language of TARGETS) {
        const stats = analysis.counts.get(language);
        unmapped += (stats?.baseline ?? 0) + (stats?.missing ?? 0);
      }
    }
    bookRows.push({ topic, unmapped, files: new Set(items.map((item) => item.path)).size, maps: items.length });
  }
  for (const row of bookRows.sort((a, b) => b.unmapped - a.unmapped || a.topic.localeCompare(b.topic))) {
    output.push(`| ${row.unmapped} | ${row.topic} | ${row.files} | ${row.maps} |`);
  }

  output.push("", "## Tugas/Latihan Mandiri", "", "| Storage | Lokasi | Jumlah soal/teks inline terdeteksi |", "| --- | --- | ---: |");
  output.push("| JSON | `artifacts/numatik/src/locales/{id,en,ms-MY,ja,zh-CN,ru}.json` | namespace `practice.*` |");
  for (const row of countInlinePracticeQuestions()) output.push(`| Inline komponen | \`${row.file}\` | ${row.count} |`);

  output.push("", "## Pemeriksaan kualitas", "", "| Area | Masalah |");
  let qualityCount = 0;
  for (const item of pageMaps) {
    const sourceId = item.values.get("id") ?? new Map<string, string>();
    for (const language of TARGETS) {
      const target = item.values.get(language) ?? new Map<string, string>();
      for (const [key, targetValue] of target) {
        const source = sourceId.get(key) ?? item.values.get("en")?.get(key) ?? "";
        const issues = qualityIssues(source, targetValue, language, glossary);
        if (issues.length) {
          qualityCount += issues.length;
          output.push(`| ${language} \`${displayName(item.path)}\` | ${issues.join(", ")}: \`${key}\` |`);
        }
      }
    }
  }
  if (!qualityCount) output.push("| Semua | Tidak ada pelanggaran placeholder/tag/glosarium/format terdeteksi |");

  output.push("", "## Urutan namespace belum terjemah", "");
  const namespaceRows: Array<{ name: string; baseline: number; missing: number }> = [];
  for (const language of TARGETS) {
    for (const [namespace, stats] of localeByLanguage.get(language) ?? new Map()) {
      namespaceRows.push({ name: `${language}:${namespace}`, baseline: stats.baseline, missing: stats.missing });
    }
  }
  output.push("| Urutan | Namespace | Salinan baseline | Kosong/key hilang |");
  for (const [index, row] of namespaceRows.sort((a, b) => b.baseline + b.missing - (a.baseline + a.missing) || a.name.localeCompare(b.name)).entries()) {
    output.push(`| ${index + 1} | \`${row.name}\` | ${row.baseline} | ${row.missing} |`);
  }

  writeFileSync(coveragePath, `${output.join("\n").trimEnd()}\n`);
  console.log(`Wrote ${relative(projectRoot, coveragePath)}`);
}

main();
