// Checks the card's translations (npm run check:i18n). Fails when:
//  - the code uses t("x.y") / tn("x.y", n) and English has no such key
//    (for tn, English needs at least "x.y.other");
//  - a translation has a key English does not;
//  - a translation's {placeholders} differ from English for the same key.
// Reports how complete each translation is; missing keys fall back to
// English at runtime, so incompleteness is not an error.
//
// The dictionaries (src/i18n/<lang>/<namespace>.ts) are plain object
// literals behind `export default`, so they are read directly rather than
// compiled.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "..", "src");
const I18N = join(SRC, "i18n");

function loadNamespace(file) {
  const text = readFileSync(file, "utf8")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/export\s+default\s+/, "return ")
    .replace(/;\s*$/, "");
  return new Function(text)();
}

function flatten(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") out[key] = v;
    else if (v && typeof v === "object") flatten(v, key, out);
    else throw new Error(`${key}: value must be a string or an object`);
  }
  return out;
}

function loadLocale(lang) {
  const dir = join(I18N, lang);
  const flat = {};
  for (const f of readdirSync(dir)) {
    if (!f.endsWith(".ts") || f === "index.ts") continue;
    const ns = f.slice(0, -3);
    Object.assign(flat, flatten(loadNamespace(join(dir, f)), ns));
  }
  return flat;
}

const placeholders = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) {
      if (p !== I18N) walk(p, out);
    } else if (f.endsWith(".ts")) out.push(p);
  }
  return out;
}

const errors = [];
const en = loadLocale("en");
const langs = readdirSync(I18N).filter((d) => statSync(join(I18N, d)).isDirectory() && d !== "en");

// Keys used in the code.
const used = new Map();
let dynamic = 0;
const callRe = /\b(tn?)\(\s*(["'`])((?:(?!\2).)*)\2/g;
for (const file of walk(SRC)) {
  const text = readFileSync(file, "utf8");
  for (const m of text.matchAll(callRe)) {
    const [, fn, quote, key] = m;
    if (quote === "`" && key.includes("${")) { dynamic++; continue; }
    if (!/^[\w.]+$/.test(key)) continue; // not a translation key (e.g. some other t())
    used.set(`${fn}:${key}`, relative(SRC, file));
  }
}
for (const [fnKey, file] of used) {
  const [fn, key] = fnKey.split(/:(.*)/s);
  const ok = fn === "tn" ? `${key}.other` in en : key in en;
  if (!ok) errors.push(`${file}: ${fn}("${key}") has no English text${fn === "tn" ? ` (needs ${key}.other)` : ""}`);
}

// Translations against English.
const report = [];
for (const lang of langs) {
  const loc = loadLocale(lang);
  let have = 0;
  for (const [key, text] of Object.entries(loc)) {
    if (!(key in en)) { errors.push(`${lang}: "${key}" is not an English key`); continue; }
    if (placeholders(text) !== placeholders(en[key])) {
      errors.push(`${lang}: "${key}" placeholders {${placeholders(text)}} differ from English {${placeholders(en[key])}}`);
    }
    have++;
  }
  report.push(`${lang}: ${have}/${Object.keys(en).length} strings (${Math.round((100 * have) / Object.keys(en).length)}%)`);
}

console.log(`English: ${Object.keys(en).length} strings; ${used.size} keys used directly in code, ${dynamic} built dynamically.`);
for (const line of report) console.log(line);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):`);
  for (const e of errors) console.error(`  ${e}`);
  process.exit(1);
}
console.log("OK");
