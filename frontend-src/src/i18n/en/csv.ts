// English strings for utils/csv-import.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  // Why a file could not be imported: CsvError codes from parseWineCsv().
  error: {
    no_rows: "The file needs a header row and at least one row of wines.",
    no_name_column: 'No wine name column found. Name it "Name", "Wine Name" or "Wine".',
    all_consumed: "Every row is marked as consumed or has no bottles left, so there is nothing to import.",
    no_wines: "No wines found in the file.",
  },
  // {error} is a message above, or the server's own error text.
  import_failed: "Import failed: {error}",
  // Remarks on the parsed file, shown after the import result.
  skipped_consumed: {
    one: "{count} row skipped as already drunk or with no bottles left.",
    other: "{count} rows skipped as already drunk or with no bottles left.",
  },
  // {max} is the most bottles one row may expand to.
  capped_rows: {
    one: "{count} row listed more than {max} bottles; {max} were imported for it.",
    other: "{count} rows listed more than {max} bottles; {max} were imported for each.",
  },
  // Import result.
  result_imported: {
    one: "Imported {count} wine successfully!",
    other: "Imported {count} wines successfully!",
  },
  result_updated: {
    one: "Updated {count} wine.",
    other: "Updated {count} wines.",
  },
  // {count} wines updated, {added} new ones added.
  result_updated_added: {
    one: "Updated {count} wine, added {added} new.",
    other: "Updated {count} wines, added {added} new.",
  },
  location_skipped: {
    one: "{count} row kept its previous spot — the location given was unknown, out of range or already taken.",
    other: "{count} rows kept their previous spot — the location given was unknown, out of range or already taken.",
  },
};
