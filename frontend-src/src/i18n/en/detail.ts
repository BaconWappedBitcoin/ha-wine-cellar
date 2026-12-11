// English strings for components/wine-detail-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  // Field labels (edit form and the details grid).
  field: {
    wine_name: "Wine Name",
    winery: "Winery",
    vintage: "Vintage",
    type: "Type",
    price: "Price",
    purchase_price: "Purchase Price",
    current_value: "Current Value",
    region: "Region",
    country: "Country",
    alcohol: "Alcohol",
    alcohol_placeholder: "e.g. 13.5%",
    purchase_date: "Purchase Date",
    purchased: "Purchased",
    drink_by: "Drink By",
    drink_by_placeholder: "e.g. 2030",
    barcode: "Barcode",
    notes: "Notes",
  },

  // Bottle photo (front / back label).
  image_alt_back: "{name} (back label)",
  front_label: "Front label",
  back_label: "Back label",
  replace_photo: "Replace photo",
  replace_back_photo: "Replace back label photo",
  delete_photo: "Delete photo",
  delete_back_photo: "Delete back label photo",
  delete_photo_confirm: "Delete this bottle's photo?",
  delete_back_photo_confirm: "Delete this bottle's back label photo?",

  tap_to_locate: "Tap to locate",

  // Disposition badge; the stored codes are D / H / P.
  disposition: {
    drink_now: "Drink Now",
    hold: "Hold",
    past_peak: "Past Peak",
  },

  // Disposition banner. {window} is a year range such as "2025-2030";
  // {date} is the bottle's drink-by value.
  banner: {
    drink_now: "Drink now",
    drink_now_window: "Drink now • {window}",
    hold: "Hold",
    hold_window: "Hold • drink {window}",
    hold_until: "Hold until {date}",
    past_peak: "Past peak",
    past_peak_window: "Past peak • was {window}",
  },
  drink_window: "Drink window: {window}",

  // Vivino rating line; {count} is already formatted for the locale.
  vivino_ratings: { one: "Vivino ({count} rating)", other: "Vivino ({count} ratings)" },
  my_rating: "My Rating",
  not_rated: "Not rated",

  // Action buttons (the emoji stays in the code).
  ai_scan: "AI Scan",
  copy: "Copy",
  move: "Move",

  // When Vivino / AI data was last fetched. {updated} and {checked} are
  // formatted dates.
  source_ai: "AI",
  source_nothing_found: "nothing found · checked {checked}",
  source_rechecked: "{updated} · rechecked {checked}, nothing new",

  // Tasting notes.
  tasting_notes: "Tasting Notes",
  aroma: "Aroma",
  aroma_placeholder: "Berries, oak, vanilla...",
  taste: "Taste",
  taste_placeholder: "Full-bodied, tannic...",
  finish: "Finish",
  finish_placeholder: "Long, smooth...",
  overall: "Overall",
  overall_placeholder: "Overall impression...",
  no_tasting_notes: "No tasting notes yet. Tap Edit to add your thoughts.",

  // Remove prompt.
  remove_title: "Remove Wine",
  remove_prompt: "Why are you removing this bottle?",

  // Offer of a different photo after a Vivino refresh.
  vivino_photo_title: "Vivino Photo Available",
  vivino_photo_text: "Vivino found a different bottle photo. Keep your current photo or use Vivino's?",
  vivino_photo_current: "Current",
  keep_my_photo: "Keep My Photo",
  use_vivino_photo: "Use Vivino's",

  // Offer to fall back to AI when Vivino has no match or no price.
  no_vivino_match_title: "No Vivino Match",
  no_vivino_match_text: "Vivino couldn't find a confident match for this wine. Try AI instead?",
  no_price_title: "No Price Found",
  no_price_text: "Vivino has no price for this wine in the selected currency. Estimate it with AI?",
  use_ai_once: "Use AI Once",
  always_use_ai: "Always Use AI Automatically",
};
