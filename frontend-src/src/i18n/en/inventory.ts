// English strings for components/inventory-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  title: "Inventory",
  tab_inventory: "Inventory",
  tab_history: "History",

  // Summary line above the list. The number is shown in bold.
  stat_bottles: { one: "{count} bottle", other: "{count} bottles" },
  // {shown} of {count} bottles match the current filters.
  stat_bottles_of: { one: "{shown} of {count} bottle", other: "{shown} of {count} bottles" },
  // {value} is an amount with its currency.
  stat_value: "{value} est. value",

  // Search, sort and filters.
  search_placeholder: "Search wines...",
  sort: {
    name: "Name",
    winery: "Winery",
    vintage: "Vintage",
    type: "Type",
    rating: "Rating",
    user_rating: "My Rating",
    price: "Price",
    drink_by: "Drink By",
    urgency: "Urgency",
    purchase_date: "Purchase Date",
    added_at: "Date Added",
    cabinet: "Cabinet",
  },
  sort_ascending: "Ascending",
  sort_descending: "Descending",
  filters: "Filters",
  more_filters: "More filters",
  // Quick-view chips; hint is the chip's tooltip.
  preset: {
    all: "All",
    all_hint: "Every wine in the cellar",
    drink_this_year: "Drink this year",
    drink_this_year_hint: 'Drink-by year {year} or earlier, or marked "Drink now" with no year. Excludes past peak.',
    past_peak: "Past peak",
    past_peak_hint: 'Marked "Past peak" by the AI analysis',
    unrated: "Not rated",
    unrated_hint: "You have not given these a personal star rating",
    incomplete: "Missing data",
    incomplete_hint: "Missing at least one of: food pairings, description, drink window, label photo",
    recent: "Added recently",
    recent_hint: "Added to the cellar in the last 30 days",
  },
  // Filter panel.
  filter_ready: "Ready to drink",
  any: "Any",
  drink_now: "Drink now",
  hold: "Hold",
  past_peak: "Past peak",
  not_analyzed: "Not analyzed",
  filter_pairs_with: "Pairs with",
  any_food: "Any food",
  // {button} is the "Fill from Vivino" button text.
  missing_pairings_hint: {
    one: "{count} wine has no pairing data. Only Vivino supplies pairings — use “{button}” below the list.",
    other: "{count} wines have no pairing data. Only Vivino supplies pairings — use “{button}” below the list.",
  },
  filter_country: "Country",
  filter_cabinet: "Cabinet",
  filter_min_rating: "Min rating",
  filter_max_price: "Max price",
  priced_only: "Priced wines only.",
  filter_vintage: "Vintage",
  vintage_from: "From",
  vintage_to: "To",
  // {shown} of {count} wines are listed.
  shown_of_total: { one: "{shown} of {count} wine shown", other: "{shown} of {count} wines shown" },
  filters_active: { one: "{count} filter active", other: "{count} filters active" },
  clear_all: "Clear all",
  no_match: "No wines match your search",
  // Footer count when the list is narrowed.
  shown_of_total_short: { one: "{shown} of {count} wine", other: "{shown} of {count} wines" },

  // A wine in the list: its drinking verdict and drink-by year.
  disposition_drink: "Drink",
  disposition_hold: "Hold",
  disposition_past_peak: "Past Peak",
  drink_by_year: "by {year}",

  // Enrichment bar under the list. The number is shown in bold.
  enrich_need_vivino: {
    one: "{count} missing pairings or description, never checked against Vivino",
    other: "{count} missing pairings or description, never checked against Vivino",
  },
  enrich_need_ai: {
    one: "{count} missing a drink window or verdict, never analyzed by AI",
    other: "{count} missing a drink window or verdict, never analyzed by AI",
  },
  enrich_miss_vivino: {
    one: "{count} checked against Vivino, still nothing — Vivino does add bottles over time",
    other: "{count} checked against Vivino, still nothing — Vivino does add bottles over time",
  },
  enrich_miss_ai: {
    one: "{count} analyzed by AI, still without a verdict",
    other: "{count} analyzed by AI, still without a verdict",
  },
  fill_from_vivino: "Fill from Vivino",
  analyze_with_ai: "Analyze with AI",
  retry_vivino: "Retry Vivino",
  retry_ai: "Retry AI",
  working: "Working…",
  // Enrichment confirmation.
  confirm_vivino_title: "Fill from Vivino?",
  confirm_vivino_retry_title: "Retry Vivino?",
  confirm_ai_title: "Analyze with AI?",
  confirm_ai_retry_title: "Retry AI analysis?",
  enrich_confirm_body: {
    one: "{count} wine will be looked up one at a time. This is a slow, rate-limited network call — expect it to run for a while, and leave the dialog open until it finishes.",
    other: "{count} wines will be looked up one at a time. This is a slow, rate-limited network call — expect it to run for a while, and leave the dialog open until it finishes.",
  },
  enrich_confirm_retry_note: "These were already checked and came back empty. The check date is updated either way, so you can always see when the last attempt was.",
  enrich_confirm_note_vivino: "Some will come back with nothing new — not every bottle exists in Vivino's catalogue. Those move to the retry line below rather than staying here.",
  enrich_confirm_note_ai: "Some will come back with nothing new — not every bottle exists in what the AI can infer. Those move to the retry line below rather than staying here.",
  enrich_fills_vivino: "Fills food pairings, description, rating and the label photo where Vivino has them. Existing values are kept.",
  enrich_fills_ai: "Fills the drinking verdict, drink window and critic scores where the AI can infer them. Existing values are kept.",
  start: "Start",
  // Enrichment progress and result.
  enrich_running_vivino: {
    one: "Refreshing {count} wine via Vivino…",
    other: "Refreshing {count} wines via Vivino…",
  },
  enrich_running_ai: {
    one: "Refreshing {count} wine via the AI…",
    other: "Refreshing {count} wines via the AI…",
  },
  refresh_failed: "Refresh failed: {error}",
  enrich_updated: { one: "{count} updated.", other: "{count} updated." },
  enrich_unchanged_vivino: {
    one: "{count} had nothing new on Vivino.",
    other: "{count} had nothing new on Vivino.",
  },
  enrich_unchanged_ai: {
    one: "{count} had nothing new from the AI.",
    other: "{count} had nothing new from the AI.",
  },
  enrich_unreachable: { one: "{count} could not be reached.", other: "{count} could not be reached." },
  enrich_try_later: "Their check date is updated — try again later.",
  enrich_moved_to_retry: "Their check date is updated; they move to the retry line.",

  // History view.
  history_loading: "Loading history...",
  history_empty: "No removal history yet",
  history_removed: { one: "{count} wine removed", other: "{count} wines removed" },
  restore: "Restore",
  clear_history: "Clear History",
  history_cleared: "History cleared",
  wine_restored: "Wine restored to Unassigned",
  wine_restore_failed: "Failed to restore wine",
  // Storage size line; {total} and {history} are sizes such as "120 KB".
  storage_info: {
    one: "Database {total} · history {history} ({share}%) · {count} wine, {archived} archived",
    other: "Database {total} · history {history} ({share}%) · {count} wines, {archived} archived",
  },
  storage_heavy: "Home Assistant rewrites this whole file on every change — clearing old history speeds up every edit.",
  size_b: "{n} B",
  size_kb: "{n} KB",
  size_mb: "{n} MB",

  // Counts used in backup and restore messages, joined into a list.
  racks: { one: "{count} rack", other: "{count} racks" },
  buy_list_items: { one: "{count} buy list item", other: "{count} buy list items" },

  // Footer buttons.
  server_backup: "Server Backup",
  server_backup_title: "Save timestamped backup to HA server",
  server_restore: "Server Restore",
  server_restore_title: "Restore from a server backup",
  restoring: "Restoring…",
  download: "Download",
  download_title: "Download full cellar backup as JSON",
  upload: "Upload",
  upload_title: "Restore cellar from a JSON backup file",
  import_csv: "Import CSV",
  import_csv_title: "Import wines from a CSV or TSV file — a Cork Dork export, a CellarTracker export, or any spreadsheet with a Name column",
  importing: "Importing…",
  export_csv: "Export CSV",
  export_csv_title: "Export wines as CSV",

  // Backup / restore messages. {contents} is a list such as "12 wines, 2 racks".
  backup_saved: "Backup saved — {contents}",
  backup_failed: "Backup failed: {error}",
  invalid_backup_no_wines: "Invalid backup file: missing wines array.",
  invalid_backup_no_cabinets: "Invalid backup file: missing cabinets array.",
  invalid_json: "Invalid JSON file: {error}",
  restore_failed: "Restore failed: {error}",
  restored: "Restored {contents}!",
  restored_from: "Restored {contents} from {filename}",
  server_backup_failed: "Server backup failed: {error}",
  server_backup_saved: "Saved {contents} to server",
  saved: "Saved!",
  list_backups_failed: "Failed to list backups: {error}",
  keep_every: "Keeping every server backup.",
  keep_recent: {
    one: "Keeping the {count} most recent server backup.",
    other: "Keeping the {count} most recent server backups.",
  },
  keep_save_failed: "Could not save retention: {error}",
  delete_failed: "Delete failed: {error}",
  deleted_file: "Deleted {filename}",

  // Server backup picker.
  server_backups_title: "Server Backups",
  keep_last: "Keep the last",
  keep_all_option: "All (never delete)",
  keep_n_option: { one: "{count} backup", other: "{count} backups" },
  // {button} is the "Server Backup" button text.
  no_server_backups: 'No server backups found. Use "{button}" to create one.',
  // {replace} is the word "replace" below, shown in bold.
  server_restore_intro: "Select a backup to restore — this will {replace} all current data.",
  replace_word: "replace",
  // {size} is the total size on disk, such as "1.2 MB".
  backups_stored: { one: "{count} stored, {size} on disk.", other: "{count} stored, {size} on disk." },
  unreadable_file: "unreadable file",
  delete_backup_title: "Delete this backup",

  // CSV import: update-or-add confirmation. Numbers are shown in bold.
  update_existing_title: "Update existing wines?",
  update_existing_body: "This CSV looks like an edited export — some rows carry the ID of a wine already in your cellar.",
  import_matches: { one: "{count} row matches existing wines", other: "{count} rows match existing wines" },
  import_new: { one: "{count} new", other: "{count} new" },
  update_only_columns: "Updating only touches the columns present in the file; blank cells leave the stored value alone.",
  add_all_new: "Add all as new",
  update_n: { one: "Update {count} wine", other: "Update {count} wines" },

  // JSON restore confirmation. {replace} is the word "replace" above, in bold.
  restore_title: "Restore Backup?",
  restore_body: "This will {replace} all your current cellar data with the backup. This action cannot be undone.",
  backup_contains: "Backup contains:",
  created: "Created: {date}",
  restore_now: "Restore Now",
};
