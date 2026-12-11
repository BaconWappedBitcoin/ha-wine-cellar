// English strings for components/wine-list-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  title_capture: "Scan List",
  title_results: "Scanned List",
  error_no_wines: "No wines found in the image. Try a clearer photo.",
  error_extraction: "Extraction failed: {error}",
  // Value of the list price against the market price.
  value_great: "Great Value",
  value_fair: "Fair Price",
  value_typical: "Typical",
  value_premium: "Premium",
  in_cellar: "IN CELLAR",
  // Shown instead of a vintage for a non-vintage wine.
  nv: "NV",
  drink_window: "Drink window:",
  by_the_glass: "By the glass:",
  size: "Size:",
  vivino: "Vivino:",
  // {count} is the number of Vivino ratings, already formatted.
  ratings_count: { one: "({count} rating)", other: "({count} ratings)" },
  add_button: "+ Add",
  buy_button: "Buy",
  already_scanned: {
    one: "{count} wine already scanned. Take another photo to add more.",
    other: "{count} wines already scanned. Take another photo to add more.",
  },
  capture_hint: "Take a photo of a wine list or receipt to see ratings, scores, and value.",
  back_to_results: "Back to Results ({count})",
  analyzing: "Analyzing list...",
  analyzing_detail: "Gemini is reading wines and scoring them",
  analyzing_long: "Long lists may take up to 3 minutes",
  wines_found: { one: "{count} wine found", other: "{count} wines found" },
  prices_in: "Prices in {currency}",
  get_vivino_scores: "Get Vivino Scores",
  scan_another_page: "Scan Another Page",
};
