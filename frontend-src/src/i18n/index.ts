// Card translations (#11).
//
// Every user-visible string in the card goes through t() / tn() with a key
// such as "inventory.export_csv". English lives in i18n/en/<namespace>.ts and
// is the reference: every key used in the code must exist there. Other
// languages live in i18n/<lang>/<namespace>.ts with the same keys; a key a
// translation lacks falls back to English, so a partial translation is fine.
//
// The language follows the Home Assistant user's own UI language (Profile ->
// Language), or the card's `language:` option when set.
//
// Run `npm run check:i18n` after changing strings: it fails on a key used in
// the code but missing from English, and on a translation whose {placeholders}
// differ from the English text.
//
// Adding a language: copy i18n/en/ to i18n/<code>/, translate the values
// (never the keys or {placeholders}), and add it to LOCALES below.

import en from "./en/index";
import nl from "./nl/index";
import fr from "./fr/index";
import de from "./de/index";
import da from "./da/index";

export type Dict = { [key: string]: string | Dict };
export type Params = Record<string, string | number>;

export const LOCALES: Record<string, Dict> = { en, nl, fr, de, da };

// Shown in the card's language picker, in their own language.
export const LANGUAGE_NAMES: Record<string, string> = {
  en: "English",
  nl: "Nederlands",
  fr: "Français",
  de: "Deutsch",
  da: "Dansk",
};

let current = "en";

/** The base language code we have a dictionary for ("nl-BE" -> "nl"), else "en". */
export function resolveLanguage(lang: string | undefined | null): string {
  const base = String(lang || "en").toLowerCase().split(/[-_]/)[0];
  return base in LOCALES ? base : "en";
}

export function setLanguage(lang: string | undefined | null): void {
  current = resolveLanguage(lang);
}

export function getLanguage(): string {
  return current;
}

function lookup(dict: Dict, key: string): string | undefined {
  let node: string | Dict | undefined = dict;
  for (const part of key.split(".")) {
    if (node === undefined || typeof node === "string") return undefined;
    node = node[part];
  }
  return typeof node === "string" ? node : undefined;
}

function interpolate(text: string, params?: Params): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match
  );
}

/**
 * The translated string for `key`, with {name} placeholders filled from
 * `params`. Falls back to English when the current language lacks the key.
 * A key missing from English too is a bug (check:i18n catches it before a
 * release); it is logged and the key itself shown rather than breaking the
 * whole card.
 */
export function t(key: string, params?: Params): string {
  const text = lookup(LOCALES[current], key) ?? lookup(LOCALES.en, key);
  if (text === undefined) {
    console.error(`Cork Dork: missing translation key "${key}"`);
    return key;
  }
  return interpolate(text, params);
}

/**
 * Plural-aware t(): looks up `${key}.${category}`, where category is the
 * current language's plural form for `count` ("one", "other", and in some
 * languages "few", "many"...), falling back to `${key}.other`. `count` is
 * also available to the text as {count}.
 */
export function tn(key: string, count: number, params?: Params): string {
  const category = new Intl.PluralRules(current).select(count);
  const p = { count, ...params };
  const own = lookup(LOCALES[current], `${key}.${category}`) ?? lookup(LOCALES[current], `${key}.other`);
  if (own !== undefined) return interpolate(own, p);
  const enCategory = new Intl.PluralRules("en").select(count);
  return t(lookup(LOCALES.en, `${key}.${enCategory}`) !== undefined ? `${key}.${enCategory}` : `${key}.other`, p);
}
