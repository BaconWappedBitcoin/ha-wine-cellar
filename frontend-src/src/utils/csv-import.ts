/**
 * CSV / TSV wine import: pure parsing, kept apart from the dialog so it can be
 * tested on its own.
 *
 * Reads three kinds of file:
 *  - Cork Dork's own export (Inventory -> Export CSV), including ID and
 *    Cabinet/Row/Col/Zone/Depth, so an edited export round-trips;
 *  - CellarTracker exports (Inventory, Bottles, Available);
 *  - generic spreadsheets with common column names.
 *
 * The CellarTracker handling is ported from Cellar Door (same author), where
 * it was verified on 2026-09-10 against real Inventory, Bottles and Available
 * exports. CellarTracker quirks handled here:
 *  - Type, Color and Category columns. Category holds a style ("Dry",
 *    "Sweet/Dessert", "Sparkling", "Fortified"), never a color, so it must not
 *    overwrite Type/Color.
 *  - "Unknown" is its placeholder for an empty text field.
 *  - Vintage 1001 means non-vintage; 9999 means "no drinking window".
 *  - Drink-window columns hold years ("2024") or dates ("12/31/2027").
 *  - Scores use a 100-point scale; Cork Dork's own rating is 0-5.
 *  - Dates are M/D/YYYY.
 *  - Letters outside Latin-1 arrive as HTML numeric entities ("&#259;").
 *  - Files may be Windows-1252 rather than UTF-8, and tab-separated.
 *  - The Bottles export includes bottles already drunk (BottleState 0).
 *  - Inventory rows carry a quantity; Cork Dork keeps one record per bottle.
 */

export type ImportedWine = Record<string, string | number | null>;

/**
 * Why a file yields nothing to import. A stable code rather than text: this
 * module imports nothing (it is tested standalone), so the dialog shows the
 * message in the user's language with t(`csv.error.${code}`).
 *  - no_rows: no header row plus at least one row of wines;
 *  - no_name_column: no column maps to the wine name;
 *  - all_consumed: every row is consumed or has no bottles left;
 *  - no_wines: no row produced a wine.
 */
export type CsvError = "no_rows" | "no_name_column" | "all_consumed" | "no_wines";

export interface CsvParseResult {
  wines: ImportedWine[];
  /** Rows skipped on purpose: consumed bottles or a zero bottle count. */
  skippedConsumed: number;
  /** Rows whose quantity exceeded MAX_BOTTLES_PER_ROW and were cut to it. */
  cappedRows: number;
  /** Why nothing can be imported (see CsvError); null on success. */
  error: CsvError | null;
}

/** A single CSV row never expands to more bottles than this. */
export const MAX_BOTTLES_PER_ROW = 100;

// Column header (lower-cased, trimmed) -> field key. Cork Dork's own export
// names come first and win: "Rating" is the Vivino community score there and
// "User Rating" is already on Cork Dork's 0-5 scale.
const COLUMN_MAP: Record<string, string> = {
  // Cork Dork export / storage names
  id: "id",
  name: "name",
  winery: "winery",
  vintage: "vintage",
  type: "type",
  region: "region",
  country: "country",
  "grape variety": "grape_variety",
  grape_variety: "grape_variety",
  rating: "rating",
  "ratings count": "ratings_count",
  ratings_count: "ratings_count",
  "purchase price": "price",
  price: "price",
  "retail price": "retail_price",
  retail_price: "retail_price",
  "purchase date": "purchase_date",
  purchase_date: "purchase_date",
  "drink by": "drink_by",
  drink_by: "drink_by",
  "drink window": "drink_window",
  drink_window: "drink_window",
  disposition: "disposition",
  notes: "notes",
  description: "description",
  "food pairings": "food_pairings",
  food_pairings: "food_pairings",
  alcohol: "alcohol",
  barcode: "barcode",
  cabinet: "cabinet",
  row: "row",
  col: "col",
  zone: "zone",
  depth: "depth",
  "user rating": "user_rating",
  user_rating: "user_rating",
  "added at": "added_at",
  added_at: "added_at",

  // CellarTracker and common spreadsheet names
  "wine name": "name",
  wine: "name",
  producer: "winery",
  "wine producer": "winery",
  year: "vintage",
  "wine type": "type",
  color: "color",
  category: "category",
  grape: "grape_variety",
  grapes: "grape_variety",
  varietal: "grape_variety",
  appellation: "region",
  subregion: "sub_region",
  "sub-region": "sub_region",
  locale: "locale",
  origin: "country",
  cost: "price",
  bottlecost: "price", // CellarTracker Bottles export
  "my rating": "user_rating",
  score: "user_rating",
  "my score": "user_rating",
  myscore: "user_rating",
  my: "user_rating", // CellarTracker Inventory export
  pscore: "user_rating", // CellarTracker Available export
  "tasting notes": "tasting_notes",
  "public tasting note": "tasting_notes",
  comments: "notes",
  "bottle note": "notes",
  bottlenote: "notes", // CellarTracker
  "private note": "notes",
  "purchase note": "purchase_note",
  purchasenote: "purchase_note", // CellarTracker
  abv: "alcohol",
  upc: "barcode",
  ean: "barcode",
  winebarcode: "barcode",
  maturity: "drink_window",
  begin: "begin_drink",
  end: "end_drink",
  "begin consumption": "begin_drink",
  "end consumption": "end_drink",
  begindrink: "begin_drink",
  enddrink: "end_drink",
  "begin drinking": "begin_drink",
  "end drinking": "end_drink",
  beginconsume: "begin_drink", // CellarTracker
  endconsume: "end_drink", // CellarTracker
  location: "location",
  bin: "bin",
  shelf: "location",
  quantity: "quantity",
  qty: "quantity",
  inventory: "quantity", // CellarTracker Available export: bottles on hand
  size: "size",
  "bottle size": "size",
  bottlesize: "size",
  store: "store",
  storename: "store", // CellarTracker Inventory export
  purchasedate: "purchase_date",
  "delivery date": "purchase_date",
  bottlestate: "bottle_state", // CellarTracker Bottles export: 0 = consumed
};

const NOTE_FIELDS = new Set(["notes", "tasting_notes"]);
// Plain numbers, written as-is.
const NUMERIC_FIELDS = new Set(["ratings_count", "row", "col", "depth"]);

/** Values CellarTracker writes instead of leaving a field empty. */
const PLACEHOLDER_VALUES = new Set(["unknown"]);

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: String.fromCharCode(0xa0),
};

/** Decode HTML character references (CellarTracker writes "ă" as "&#259;"). */
function decodeHtmlEntities(s: string): string {
  if (!s.includes("&")) return s;
  return s.replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (match, body: string) => {
    if (body[0] === "#") {
      const hex = body[1] === "x" || body[1] === "X";
      const code = hex ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff
        ? String.fromCodePoint(code)
        : match;
    }
    return NAMED_ENTITIES[body.toLowerCase()] ?? match;
  });
}

function cleanValue(raw: string): string {
  const value = decodeHtmlEntities(raw.trim()).trim();
  return PLACEHOLDER_VALUES.has(value.toLowerCase()) ? "" : value;
}

/**
 * Decode a file's bytes: strict UTF-8 first (a byte-order mark is dropped),
 * then Windows-1252, which CellarTracker and Excel commonly produce.
 */
export function decodeCsvBytes(bytes: ArrayBuffer | Uint8Array): string {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(view);
  } catch {
    return new TextDecoder("windows-1252").decode(view);
  }
}

/**
 * Parse a price in US (1,234.56) or European (1.234,56 / 12,50) format. The
 * decimal separator is whichever of "." or "," comes last and is followed by
 * one or two digits. Null for blank or unparseable input.
 */
function parsePrice(raw: string): number | null {
  let s = raw.replace(/[^0-9.,]/g, "");
  if (!s) return null;
  const lastComma = s.lastIndexOf(",");
  const lastDot = s.lastIndexOf(".");
  const decimalsAfterComma = lastComma >= 0 ? s.length - lastComma - 1 : -1;
  if (lastComma > lastDot && decimalsAfterComma >= 1 && decimalsAfterComma <= 2) {
    s = s.replace(/\./g, "").replace(",", ".");
  } else {
    s = s.replace(/,/g, "");
  }
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : null;
}

/** A 5-, 10- or 100-point score on Cork Dork's 0-5 scale (one decimal). */
function toFiveStarRating(raw: string): number | null {
  const n = parseFloat(raw);
  if (!Number.isFinite(n) || n <= 0) return null;
  if (n <= 5) return Math.round(n * 10) / 10;
  if (n <= 10) return Math.round(n * 5) / 10;
  if (n <= 100) return Math.round(n / 2) / 10;
  return null;
}

/** First plausible 4-digit year in a value ("2027", "12/31/2027"); ignores 9999. */
function yearOf(raw: string | undefined): string {
  if (!raw) return "";
  const m = raw.match(/\b(1[89]\d{2}|2[01]\d{2})\b/);
  return m ? m[1] : "";
}

/** Normalize US M/D/YYYY dates (CellarTracker) to ISO YYYY-MM-DD. */
function normalizeDate(raw: string): string {
  const s = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const us = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s.*)?$/);
  if (us) {
    const [, m, d, y] = us;
    if (+m >= 1 && +m <= 12 && +d >= 1 && +d <= 31) {
      return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
    }
  }
  return s;
}

const SPARKLING_RE =
  /spark|champ|prosecco|\bcava\b|cr[eé]mant|franciacorta|p[eé]t[- ]?nat|frizzante|\bsekt\b/;

/** U+FFFD, left behind when a Windows-1252 file was decoded as UTF-8. */
const REPLACEMENT_CHAR = String.fromCharCode(0xfffd);

const SPIRIT_RE =
  /\bspirits?\b|whisk(?:e)?y|bourbon|scotch|\brum\b|\bgin\b|vodka|brandy|cognac|armagnac|calvados|tequila|mezcal|liqueur|grappa|eau[- ]de[- ]vie|schnapps|\bpisco\b/;

type Color = "red" | "white" | "rosé" | "orange";

function colorOf(raw: string | undefined): Color | null {
  if (!raw) return null;
  const l = raw.toLowerCase();
  if (/\bred\b|rouge|rosso|tinto/.test(l)) return "red";
  if (/\bwhite\b|blanc|bianco|blanco/.test(l)) return "white";
  if (/ros[eé]|rosado|rosato|blush/.test(l) || l.includes("ros" + REPLACEMENT_CHAR)) return "rosé";
  if (/\borange\b|amber|skin[- ]contact/.test(l)) return "orange";
  return null;
}

/**
 * Cork Dork's wine type from Type / Color / Category. Spirits (whisky, rum,
 * gin, brandy...) are "spirit"; then style words win (fortified and sweet
 * wines are "dessert", sparkling whites "sparkling");
 * otherwise the color comes from Type, then Color, never from a style-only
 * Category such as "Dry". Orange wine has no type of its own here and is
 * filed under white. Nothing recognisable means "red", the add form's default.
 */
export function resolveWineType(
  typeRaw: string | undefined,
  colorRaw: string | undefined,
  categoryRaw: string | undefined
): string {
  const all = [typeRaw, colorRaw, categoryRaw].filter(Boolean).join(" ").toLowerCase();
  if (!all) return "red";
  // Spirits first: "brandy" or "liqueur" must not fall through to a wine.
  if (SPIRIT_RE.test(all)) return "spirit";
  if (/fortified|sherry|madeira|dessert|sweet|sauternes|\bport\b/.test(all)) return "dessert";
  const color = colorOf(typeRaw) ?? colorOf(colorRaw) ?? colorOf(categoryRaw);
  if (SPARKLING_RE.test(all) && (color === null || color === "white")) return "sparkling";
  if (color === "orange") return "white";
  return color ?? "red";
}

/** Tab vs comma, from the header line. */
function detectDelimiter(text: string): string {
  const firstLine = text.split(/\r?\n/)[0] || "";
  const tabs = (firstLine.match(/\t/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  return tabs > commas ? "\t" : ",";
}

/**
 * Quote-aware: a delimiter or newline inside a quoted field (as written for
 * multi-line notes) does not end the field or row. Blank rows are dropped.
 */
export function parseDelimited(text: string): string[][] {
  const delimiter = detectDelimiter(text);
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  const endField = () => {
    row.push(field);
    field = "";
  };
  const endRow = () => {
    endField();
    if (row.some((v) => v.trim() !== "")) rows.push(row);
    row = [];
  };

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      endField();
    } else if (ch === "\r") {
      // skipped: "\n" (or the end of the text) closes the row
    } else if (ch === "\n") {
      endRow();
    } else {
      field += ch;
    }
  }
  if (field !== "" || row.length > 0) endRow();
  return rows;
}

function mapRow(headers: string[], values: string[]): Record<string, string> {
  const row: Record<string, string> = {};
  headers.forEach((h, i) => {
    const key = COLUMN_MAP[h.toLowerCase().trim()];
    if (!key || values[i] == null) return;
    const val = cleanValue(values[i]);
    if (!val) return;
    if (NOTE_FIELDS.has(key) && row[key]) {
      row[key] = `${row[key]}\n${val}`;
    } else {
      // When two columns map to one field, the later one wins: in a
      // CellarTracker export Appellation (more specific) follows Region.
      row[key] = val;
    }
  });
  return row;
}

function joinLines(...parts: (string | undefined)[]): string {
  return parts.filter((p) => p && p.trim()).join("\n");
}

/** Parse CSV/TSV text into wines ready for `wine_cellar/import_wines`. */
export function parseWineCsv(text: string): CsvParseResult {
  const result = (error: CsvError | null, wines: ImportedWine[] = [], skipped = 0, capped = 0): CsvParseResult => ({
    wines,
    skippedConsumed: skipped,
    cappedRows: capped,
    error,
  });

  const rows = parseDelimited(text.charCodeAt(0) === 0xfeff ? text.slice(1) : text);
  if (rows.length < 2) {
    return result("no_rows");
  }

  const headers = rows[0];
  if (!headers.some((h) => COLUMN_MAP[h.toLowerCase().trim()] === "name")) {
    return result("no_name_column");
  }

  const wines: ImportedWine[] = [];
  let skippedConsumed = 0;
  let cappedRows = 0;

  for (let i = 1; i < rows.length; i++) {
    const row = mapRow(headers, rows[i]);
    if (!row.name) continue;

    // Bottles already drunk (CellarTracker Bottles export) or none left.
    if (row.bottle_state === "0") {
      skippedConsumed++;
      continue;
    }
    const qtyParsed = row.quantity ? parseInt(row.quantity, 10) : NaN;
    if (Number.isFinite(qtyParsed) && qtyParsed <= 0) {
      skippedConsumed++;
      continue;
    }
    let quantity = Number.isFinite(qtyParsed) ? qtyParsed : 1;
    if (quantity > MAX_BOTTLES_PER_ROW) {
      quantity = MAX_BOTTLES_PER_ROW;
      cappedRows++;
    }

    const wine: ImportedWine = {};

    // Columns that carry straight over.
    for (const key of [
      "id", "barcode", "country", "grape_variety", "disposition", "description",
      "food_pairings", "alcohol", "cabinet", "zone", "added_at", "drink_by",
      "tasting_notes",
    ]) {
      if (row[key]) wine[key] = row[key];
    }
    for (const key of NUMERIC_FIELDS) {
      if (!row[key]) continue;
      const n = Number(row[key]);
      if (Number.isFinite(n)) wine[key] = n;
    }

    // Name: CellarTracker's Wine column repeats the producer; keep the wine.
    const winery = row.winery || "";
    let name = row.name;
    if (winery && name.toLowerCase().startsWith(`${winery.toLowerCase()} `)) {
      const rest = name.slice(winery.length + 1).trim();
      if (rest) name = rest;
    }
    wine.name = name;
    if (winery) wine.winery = winery;

    // Non-vintage: CellarTracker writes the sentinel year 1001.
    const vintage = row.vintage ? parseInt(row.vintage, 10) : NaN;
    if (Number.isFinite(vintage) && vintage !== 1001) wine.vintage = vintage;

    wine.type = resolveWineType(row.type, row.color, row.category);

    // Region (+ sub-region), or CellarTracker's Locale as a last resort.
    let region = row.region || "";
    if (row.sub_region && row.sub_region !== region) {
      region = region ? `${region}, ${row.sub_region}` : row.sub_region;
    }
    if (!region && row.locale) region = row.locale;
    if (region) wine.region = region;

    // Prices: 0 is CellarTracker's "unknown".
    const price = row.price ? parsePrice(row.price) : null;
    if (price && price > 0) wine.price = price;
    const retail = row.retail_price ? parsePrice(row.retail_price) : null;
    if (retail && retail > 0) wine.retail_price = retail;

    // Ratings: the community score is already 0-5; personal scores may be
    // 10- or 100-point and are converted.
    if (row.rating) {
      const r = parseFloat(row.rating);
      if (Number.isFinite(r) && r > 0) wine.rating = r;
    }
    if (row.user_rating) {
      const r = toFiveStarRating(row.user_rating);
      if (r !== null) wine.user_rating = r;
    }

    if (row.purchase_date) wine.purchase_date = normalizeDate(row.purchase_date);

    // Drink window: given directly, or from Begin/End (years or full dates).
    const begin = yearOf(row.begin_drink);
    const end = yearOf(row.end_drink);
    if (row.drink_window) {
      wine.drink_window = row.drink_window;
    } else if (begin || end) {
      wine.drink_window = begin && end ? `${begin}-${end}` : end || `${begin}+`;
    }
    if (!wine.drink_by && end) wine.drink_by = end;

    // Details with no field of their own are kept in the notes rather than
    // dropped: where it sat in CellarTracker, purchase note, store, odd sizes.
    const size = row.size && !/^750\s*ml$/i.test(row.size.replace(/\s+/g, " ")) ? row.size : "";
    const where = [row.location, row.bin && `bin ${row.bin}`].filter(Boolean).join(", ");
    const notes = joinLines(
      row.notes,
      row.purchase_note,
      row.store && `Purchased from: ${row.store}`,
      where && `Location: ${where}`,
      size && `Bottle size: ${size}`,
    );
    if (notes) wine.notes = notes;

    // Cork Dork keeps one record per bottle. An exported Cork Dork row is
    // already one bottle and carries an ID, which must not be duplicated.
    const copies = wine.id ? 1 : quantity;
    for (let q = 0; q < copies; q++) wines.push({ ...wine });
  }

  if (wines.length === 0) {
    return result(
      skippedConsumed > 0 ? "all_consumed" : "no_wines",
      [],
      skippedConsumed,
      cappedRows,
    );
  }
  return result(null, wines, skippedConsumed, cappedRows);
}
