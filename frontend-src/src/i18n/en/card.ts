// English strings for wine-cellar-card.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  // Shown by Home Assistant as a card configuration error.
  config_cabinets_per_row: "cabinets_per_row must be a whole number from 1 to 12",
  loading: "Loading wine cellar...",
  // {author} is a username, e.g. "@BaconWappedBitcoin".
  credit: "originally created by {author}",
  // Fallback names for a storage zone without a name of its own.
  zone_fallback: "Zone",
  storage_fallback: "Storage",
  slot: "Slot {n}",
  slot_empty: "Empty",
  // "Non-vintage": shown instead of a vintage year.
  nv: "NV",
  add_slot: "Add Slot",
  delete_slot_title: "Delete this slot",

  // Position of a bottle in a multi-deep rack cell, front to back.
  depth: {
    front: "Front",
    second: "2nd",
    third: "3rd",
    fourth: "4th",
    fifth: "5th",
    sixth: "6th",
    nth: "{n}th",
  },

  header: {
    ai_batch_title: "Full AI analysis on all wines (disposition, ratings, price, description)",
    ai_scanning: "AI Scanning...",
    ai_batch_scan: "AI Batch Scan",
    vivino_batch_title: "Refresh all wines from Vivino (ratings, price, description)",
    vivino_scanning: "Vivino Scanning...",
    vivino_batch_scan: "Vivino Batch Scan",
    vivino_sync_title: "Two-way sync: import from Vivino and push your Cork Dork changes back",
    vivino_import_title: "Import your Vivino cellar and wishlist into Cork Dork (never writes to Vivino)",
    vivino_syncing: "Vivino Syncing...",
    vivino_importing: "Vivino Importing...",
    vivino_sync: "Vivino Sync",
    vivino_import: "Vivino Import",
    scan_list_title: "Scan a wine list or receipt for ratings and value",
    scan_list: "Scan List",
    inventory_title: "Browse full cellar inventory",
    inventory: "Inventory",
    add_wine: "Add Wine",
  },

  banner: {
    copying: 'Copying "{name}" — tap empty cells or bulk/box zones to place copies',
    moving: 'Moving "{name}" — tap a cell to place it',
    placing: 'Placing "{name}" — tap a cell in your cellar',
  },

  // Labels after a number in the stats bar ("12 bottles", "40 capacity").
  stats: {
    bottles: { one: "bottle", other: "bottles" },
    capacity: "capacity",
    available: "available",
    value: "value",
    tidy_ups: { one: "tidy-up", other: "tidy-ups" },
    tidy_ups_title: "Suggestions read from where your bottles already are",
  },

  tabs: {
    all_sections: "All Sections",
    unassigned: "Unassigned ({count})",
    buy_list: "Buy List ({count})",
    manage_racks: "Manage Racks",
    settings: "Vivino/AI Settings",
  },

  // Bottles removed on Vivino that the user must pick in Cork Dork.
  removal: {
    title: "Vivino removed bottles — pick which ones to remove here",
    unknown_wine: "Unknown wine",
    choose: "choose {count}",
    hint: "Candidates are ringed in orange below — click the bottle that is actually gone.",
  },

  removal_confirm: {
    title: "Remove this bottle?",
    // {position} is where the bottle sits, e.g. "Rack A, row 2, slot 3".
    position: "{position} · removed on Vivino, archived to history here",
    button: "Remove this bottle",
  },

  // Where a bottle sits, in the removal confirmation.
  position: {
    cabinet_fallback: "Cabinet",
    zone: "zone {zone}",
    row_slot: "row {row}, slot {slot}",
  },

  // Sync conflicts: both Vivino and Cork Dork changed a wine's bottle count.
  conflict: {
    title: "Sync conflicts — both sides changed; you decide the truth",
    label_fallback: "Vivino wine {id}",
    counts: "Vivino: {vivino} · here: {here}",
    hint: "Your bottles are ringed below. Correct them if needed (open a bottle to remove it, paste to add), then confirm:",
    syncing: "Syncing to Vivino...",
    confirm_button: "Cork Dork is right — set Vivino to {count}",
    confirm_title: "Sync this count to Vivino?",
    confirm_body: {
      one: "Vivino will be set to {count} bottle — the count in Cork Dork right now. The adjustment shows up in your Vivino cellar history and can be undone there.",
      other: "Vivino will be set to {count} bottles — the count in Cork Dork right now. The adjustment shows up in your Vivino cellar history and can be undone there.",
    },
    confirm_yes: "Yes — update Vivino",
  },

  buy_list: {
    empty: "Your buy list is empty",
    empty_hint: "Use 🛒 Buy List in Add Wine, or 🛒 Buy in the list scanner",
    move_to_cellar_title: "Move to cellar",
    cellar_button: "Cellar",
    remove_title: "Remove from buy list",
  },

  unassigned_hint: "These wines are not assigned to any rack. Tap a wine to view details, then use Move to place it.",

  disposition: {
    drink: "Drink",
    hold: "Hold",
    past_peak: "Past Peak",
  },

  no_matches: "No wines match your search",
  empty_title: "Your cellar is empty",
  empty_hint: 'Tap "Add Wine" to start building your collection',

  vivino_batch: {
    photos_question: "Some wines already have a photo. What should happen to those photos?",
    ai_fallback: "Try AI for wines with no confident Vivino match",
    keep_photos: "Keep My Existing Photos",
    replace_photos: "Replace With Vivino Photos",
  },

  ai_batch: {
    confirm_title: "Run AI Batch Scan?",
    confirm_body: {
      one: "This will run a full AI analysis on all {count} wine, one API call per bottle. It may take a while and use significant AI quota.",
      other: "This will run a full AI analysis on all {count} wines, one API call per bottle. It may take a while and use significant AI quota.",
    },
    run: { one: "Run on {count} Wine", other: "Run on {count} Wines" },
  },

  depth_panel: {
    title: "Row {row}, Col {col}",
    deep: "{count}/{max} deep",
  },

  zone_panel: {
    bottles: "{count}/{capacity} bottles",
    stored: "{count}/{capacity} stored",
    sort_title: "Renumber the slots to match when bottles were added",
    sorting: "Sorting…",
    sort_by_date: "Sort by date",
    sort_confirm_title: "Reorder by date added?",
    sort_confirm_body: "Every bottle in {zone} moves to a slot matching when it was added. Any order you arranged by hand is lost. Slot 1 is the most accessible position.",
    oldest_first: "Oldest first",
    oldest_first_title: "Slot 1 holds the bottle that has been in this bin longest — for a bin you fill in a row",
    newest_first: "Newest first",
    newest_first_title: "Slot 1 holds the bottle you added last — for a bin you stack, where the newest sits on top",
    box_header: "Box {n} ({size}-pack)",
    // Box size in the "add box" dropdown, e.g. "6-pk".
    box_size_option: "{size}-pk",
    add_box: "Add Box",
  },

  rack_panel: {
    bottles: "{count}/{total} bottles",
    deep: "{count} deep",
  },

  confirm: {
    delete_zone_slot: "Delete Slot {n}?",
    delete_zone_slot_wine: 'Delete Slot {n}? "{name}" will be moved to Unassigned.',
    delete_rack_slot: "Delete this slot?",
    delete_rack_slot_wine: 'Delete this slot? "{name}" will be moved to Unassigned.',
  },

  toast: {
    zone_full_paste: '"{name}" is full — cannot paste here.',
    zone_full_move: '"{name}" is full — cannot move here.',
    resize_zone_failed: "Failed to resize zone",
    resize_rack_failed: "Failed to resize rack",
    rack_min_size: "Rack can't get any smaller",
    slot_deleted: "Slot deleted",
    slot_deleted_unassigned: "Slot deleted, wine unassigned",
    delete_slot_failed: "Failed to delete slot",
    wine_reordered: "Wine reordered",
    reorder_failed: "Failed to reorder wine",
    sorted_newest: "Newest bottles first",
    sorted_oldest: "Oldest bottles first",
    sort_failed: "Failed to sort",
    wine_unassigned: "This wine is unassigned",
    // {location} is a full location such as "Rack A · Bulk Bin".
    located_in: "In {location}",
    moved_wine: 'Moved "{name}"',
    wine_moved: "Wine moved",
    wines_swapped: "Swapped wines",
    move_failed: "Failed to move wine",
    move_undo_failed: "Move failed and could not be undone — check both slots",
    tap_to_move: 'Tap a cell to move "{name}"',
    tap_to_place: 'Tap a cell to place "{name}"',
    copied: 'Copied "{name}" — tap empty cells or bulk/box zones to paste',
    pasted: "Wine pasted! Tap more empty cells or click ✕ to stop.",
    paste_failed: "Failed to paste wine.",
    moved_to_cellar: 'Moved "{name}" to cellar',
    move_to_cellar_failed: "Failed to move to cellar",
    removed_from_buy_list: "Removed from buy list",
    remove_from_buy_list_failed: "Failed to remove from buy list",
    dismiss_failed: "Failed to dismiss the suggestion",
    language_failed: "Failed to change language",
    currency_failed: "Failed to change currency",
    ai_fallback_failed: "Failed to change AI fallback setting",

    // Batch results are a list of parts joined together; each part stands
    // on its own.
    errors: { one: "({count} error)", other: "({count} errors)" },
    ai_batch_running: "Running full AI analysis on all wines...",
    ai_batch_failed_reason: "AI Batch failed: {error}",
    ai_batch_complete: "AI Batch complete! {updated}/{total} updated",
    ai_batch_failed: "AI Batch analysis failed.",
    vivino_batch_running: "Refreshing all wines from Vivino...",
    vivino_batch_failed_reason: "Vivino Batch failed: {error}",
    vivino_batch_complete: "Vivino Batch complete! {updated}/{total} updated",
    photos_updated: { one: "{count} photo updated", other: "{count} photos updated" },
    photos_kept: { one: "{count} kept", other: "{count} kept" },
    ai_used: { one: "{count} used AI instead", other: "{count} used AI instead" },
    no_match: { one: "{count} no match at all", other: "{count} no match at all" },
    vivino_batch_failed: "Vivino Batch refresh failed.",

    vivino_updated: { one: "Vivino updated to {count} bottle.", other: "Vivino updated to {count} bottles." },
    vivino_update_failed: "Failed to update Vivino.",
    bottle_removed_more: { one: "Bottle removed — {count} more to choose", other: "Bottle removed — {count} more to choose" },
    bottle_removed_all: "Bottle removed — all Vivino removals resolved",
    remove_bottle_failed: "Failed to remove the bottle.",

    vivino_syncing: "Syncing your Vivino cellar & wishlist...",
    vivino_importing: "Importing your Vivino cellar & wishlist...",
    vivino_sync_failed_reason: "Vivino sync failed: {error}",
    vivino_import_failed_reason: "Vivino import failed: {error}",
    vivino_sync_failed: "Vivino sync failed.",
    vivino_import_failed: "Vivino import failed.",
    vivino_sync_complete: { one: "Vivino sync complete! {count} bottle imported", other: "Vivino sync complete! {count} bottles imported" },
    vivino_import_complete: { one: "Vivino import complete! {count} bottle imported", other: "Vivino import complete! {count} bottles imported" },
    sync_removed: { one: "· {count} bottle removed", other: "· {count} bottles removed" },
    sync_wishlist: { one: "+ {count} to buy list", other: "+ {count} to buy list" },
    sync_pushed: { one: "({count} pushed to Vivino)", other: "({count} pushed to Vivino)" },
    sync_removal_choices: { one: "— {count} removal needs your choice", other: "— {count} removals need your choice" },
    sync_conflicts: { one: "— {count} conflict needs your decision", other: "— {count} conflicts need your decision" },
  },
};
