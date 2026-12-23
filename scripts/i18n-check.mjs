/**
 * Fails when any visible English string lacks a French or Arabic translation.
 * `--missing` prints the gaps; `--sync` prunes unused content keys and rebuilds the small client dictionaries.
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.tsx?$/.test(p)) files.push(p); } })("src");

const ui = new Set(), content = new Set();
const isId = (s) => /^[a-z][a-z0-9-]*$/.test(s) || !/[A-Za-z]{2}/.test(s) || /^(\/|#|https?:|KGM-|[\w.+-]+@)/.test(s) || /^\d{4}-\d\d-\d\d$/.test(s);
const isStr = (n) => n && (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n));

for (const f of files.filter((f) => !f.startsWith("src/data"))) {
  const src = fs.readFileSync(f, "utf8");
  const out = /useI18n\(\)/.test(src) ? ui : content;
  const strings = (n) => { if (isStr(n) && !isId(n.text)) out.add(n.text); if (!ts.isJsxAttribute(n)) ts.forEachChild(n, strings); };
  (function visit(n) {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)) {
      if (n.expression.text === "t" && isStr(n.arguments[0])) out.add(n.arguments[0].text);
      else if (n.expression.text === "t") ts.forEachChild(n, (c) => { if (ts.isConditionalExpression(c)) [c.whenTrue, c.whenFalse].forEach((x) => isStr(x) && out.add(x.text)); });
      if (n.expression.text === "pageMeta") n.arguments.slice(1, 3).forEach((a) => isStr(a) && out.add(a.text));
    }
    // ["A", "B"].map((x) => t(x))
    if (ts.isCallExpression(n) && ts.isPropertyAccessExpression(n.expression) && n.expression.name.text === "map" && ts.isArrayLiteralExpression(n.expression.expression) && n.expression.expression.elements.every(isStr)) strings(n.expression.expression);
    // Copy held in constants
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && /^(INTRO|GALLERY|pages)$/.test(n.name.text)) strings(n.initializer);
    if (f.endsWith("legal/privacy/page.tsx") || f.endsWith("legal/terms/page.tsx")) if (ts.isJsxAttribute(n) && n.name.text === "title") out.add(n.initializer.text);
    ts.forEachChild(n, visit);
  })(ts.createSourceFile(f, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX));
}

const SKIP = new Set(["id", "icon", "image", "match", "url", "tel", "logo", "mapQuery"]);
const deep = (v) => { if (typeof v === "string") { if (!isId(v)) content.add(v); } else if (Array.isArray(v)) v.forEach(deep); else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) if (!SKIP.has(k)) deep(x); };
for (const f of fs.readdirSync("src/data")) {
  const js = ts.transpileModule(fs.readFileSync(`src/data/${f}`, "utf8"), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  deep({ ...(await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"))) });
}

const read = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const same = new Set(read("src/i18n/same.json")); // names and codes that stay in English
const all = [...new Set([...ui, ...content])];
let bad = 0; const missing = {};
for (const l of ["fr", "ar"]) {
  const dict = { ...read(`src/i18n/content/${l}.json`), ...read(`src/i18n/${l}.json`) };
  missing[l] = all.filter((s) => !dict[s] && !same.has(s));
  for (const s of all) if (dict[s]) for (const v of s.match(/\{\w+\}/g) ?? []) if (!dict[s].includes(v)) { bad++; console.error(`${l}: placeholder ${v} lost in "${s}"`); }
  if (process.argv.includes("--sync")) {
    const pick = (set) => Object.fromEntries([...set].sort().filter((s) => dict[s]).map((s) => [s, dict[s]]));
    fs.writeFileSync(`src/i18n/content/${l}.json`, JSON.stringify(pick(new Set(all)), null, 1) + "\n");
    fs.writeFileSync(`src/i18n/${l}.json`, JSON.stringify(pick(ui), null, 1) + "\n");
  } else if (!process.argv.includes("--missing")) {
    const client = read(`src/i18n/${l}.json`);
    for (const s of ui) if (!client[s] && !same.has(s) && dict[s]) { bad++; console.error(`${l}: "${s}" is not in the client dictionary; run npm run i18n:check -- --sync`); }
  }
}
if (process.argv.includes("--sync")) fs.writeFileSync("src/i18n/en.json", JSON.stringify(Object.fromEntries([...ui].sort().map((s) => [s, s])), null, 1) + "\n");
if (process.argv.includes("--missing")) console.log(JSON.stringify(missing));
else {
  for (const l of ["fr", "ar"]) { bad += missing[l].length; missing[l].slice(0, 40).forEach((s) => console.error(`${l}: missing "${s}"`)); }
  console.log(bad ? `i18n: ${bad} problems` : `i18n: ${all.length} strings complete in fr and ar`);
  process.exit(bad ? 1 : 0);
}
