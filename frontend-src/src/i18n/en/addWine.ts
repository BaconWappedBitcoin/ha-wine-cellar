// English strings for components/add-wine-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  title: "Add Wine",
  title_buy_list: "Add to Buy List",

  // Scan step
  scan: {
    looking_up_barcode: "Looking up barcode...",
    cancel_scan: "Cancel Scan",
    analyzing_label: "Analyzing label with AI...",
    front_captured: "Front label captured",
    back_prompt: "Add a photo of the back label too? It often has the vintage year (and sometimes a barcode).",
    add_back_photo: "Add Back Photo",
    skip_front_only: "Skip, Use Front Only",
    photograph_back: "Now photograph the back label",
    scan_barcode: "Scan Barcode",
    scan_barcode_desc: "Point camera at wine bottle barcode",
    recognize_label: "Recognize Label",
    recognize_label_desc: "Take a photo of the wine label",
    recognize_label_needs_key: "Requires Gemini API key in settings",
    recognize_label_needs_key_title: "Configure Gemini API key in integration settings",
    or_enter_manually: "or enter manually",
    barcode_placeholder: "Enter barcode...",
    look_up: "Look Up",
    or_search_by_name: "or search by name",
    search_placeholder: "Search wine name...",
    search: "Search",
    results: { one: "{count} result — tap to select", other: "{count} results — tap to select" },
    skip_manual: "Skip → Manual Entry",
  },

  // Scan step errors
  error: {
    no_match_try_photo: "No match for this barcode. Take a photo of the label instead.",
    no_match_manual: "No match for this barcode. You can enter details manually.",
    lookup_failed_try_photo: "Barcode lookup failed. Take a photo of the label instead.",
    lookup_failed_manual: "Barcode lookup failed. You can enter details manually.",
    no_results: "No results found. You can enter details manually.",
    search_failed: "Search failed. You can enter details manually.",
    unknown_error: "Unknown error",
    label_failed: "Label recognition failed: {error}",
    label_error: "Label recognition error: {error}",
    bin_full: "{name} is full ({used}/{capacity}). Free a slot, or raise its capacity in Manage Racks.",
    unnamed_box_full: "This box is full ({used}/{capacity}). Free a slot, or raise its capacity in Manage Racks.",
    unnamed_bin_full: "This bin is full ({used}/{capacity}). Free a slot, or raise its capacity in Manage Racks.",
    container_full: "{name} is full. Free a slot, or raise its capacity in Manage Racks.",
    no_free_slot: "No free slot left at that destination.",
    add_buy_list_failed: "Failed to add to buy list.",
    add_wine_failed: "Failed to add wine.",
    no_position: "Pick a zone, or enter both Row and Column, so the bottle has a findable spot.",
    outside_rack: "That slot is outside {rack} ({rows} rows × {cols} columns).",
    storage_row: "That row is a bin or box, not grid slots — pick it from the zone list above.",
    slot_full: "Row {row}, column {col} is full ({used}/{depth} deep).",
  },

  // Details step
  field: {
    name_required: "Wine Name *",
    name: "Name",
    winery: "Winery",
    vintage: "Vintage",
    type: "Type",
    purchase_price: "Purchase Price",
    current_value: "Current Value",
    region: "Region",
    country: "Country",
    purchase_date: "Purchase Date",
    drink_by: "Drink By",
    drink_by_placeholder: "e.g. 2030",
    notes: "Notes",
    my_rating: "My Rating",
    cabinet: "Cabinet",
    position: "Position",
  },
  buy_list: "Buy List",
  buy_list_title: "Save to buy list instead of cellar",

  // Location step
  location: {
    title: "Choose Location",
    hint: "Select a cabinet and position for this bottle",
    cabinet_slots: "{rows}×{cols} slots",
    zone_label: "Bulk / Box Zone",
    no_zone: "None — use grid Row/Col",
    zone_full_title: "Full — free a slot or raise its capacity",
    row: "Row (1-based)",
    column: "Column (1-based)",
  },

  // Placement suggestions
  suggest: {
    title: "Suggested — where its relatives are",
    full: "Full · {used}/{capacity}",
    room: "Room",
    free: { one: "{count} free", other: "{count} free" },
    // {target} is replaced by a button showing where the split would go.
    alternative: "No room left there — split the series into {target} ({free}), or free a slot first.",
  },

  // Confirm step
  confirm: {
    title: "Confirm & Add",
    position_grid: "Row {row}, Col {col}",
    not_specified: "Not specified",
    rating_value: "{rating}/5",
    qty_label: "Bottles",
    qty_unassigned: "Identical bottles, added unassigned.",
    qty_destination_full: "That destination is full.",
    qty_free_here: { one: "{count} slot free here.", other: "{count} slots free here." },
    qty_consecutive: { one: "The {count} bottle takes a free slot.", other: "The {count} bottles take consecutive free slots." },
    add_to_buy_list: "Add to Buy List",
    add_wine: "Add Wine",
    add_bottles: { one: "Add {count} Bottle", other: "Add {count} Bottles" },
  },
};
