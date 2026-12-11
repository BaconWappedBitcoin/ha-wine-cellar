// English strings for components/rack-settings-dialog.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  title_list: "Manage Racks",
  title_add: "Add Rack",
  title_edit: "Edit Rack",
  title_delete: "Delete Rack?",
  add_rack_button: "+ Add Rack",
  default_name: "New Rack",
  // Rack list
  meta_grid: "{rows} × {cols} grid",
  meta_grid_deep: "{rows} × {cols} grid × {depth} deep",
  meta_storage: { one: "{count} storage", other: "{count} storage" },
  move_up: "Move up",
  move_down: "Move down",
  delete_short: "Del",
  // Form
  rack_name: "Rack Name",
  position_label: "Position on the card",
  position_auto: "Automatic: next to the previous rack when there is room",
  position_new_line: "Start on a new line",
  position_full_width: "Full width: a line of its own",
  grid_layout: "Grid Layout",
  rows: "Rows",
  columns: "Columns",
  depth: "Depth",
  // Short label for grid row {n} (1-based), e.g. "R3".
  row_short: "R{n}",
  type_slots: "Slots",
  type_bulk: "Bulk Bin",
  type_box: "Wine Box",
  zone_name_placeholder: "Zone name",
  // Box size option: a box of {n} bottles.
  box_size: "{n}-pk",
  row_slots_title: "Slots in this row (fewer for a stacked layer)",
  // Shown after the slot-count stepper of a row; the number itself is in the stepper.
  row_slots: { one: "slot", other: "slots" },
  row_slots_deep: { one: "slot × {depth} deep", other: "slots × {depth} deep" },
  stacked_shelf: "Stacked shelf",
  stacked_shelf_title: "Each row one slot shorter than the row below it, centred over its gaps",
  all_rows_full_width: "All rows full width",
  // {unassigned} is replaced by the bold word "Unassigned".
  displaced_warning: {
    one: "This leaves {count} bottle without a slot. It will be moved to {unassigned} — nothing is deleted, and you can put it back anywhere.",
    other: "This leaves {count} bottles without a slot. They will be moved to {unassigned} — nothing is deleted, and you can put them back anywhere.",
  },
  unnamed_wine: "Unnamed wine",
  and_more: { one: "…and {count} more", other: "…and {count} more" },
  // Delete confirmation; {name} is replaced by quoted_name in bold.
  delete_confirm: "Are you sure you want to delete {name}?",
  quoted_name: "\"{name}\"",
  delete_unassigned: { one: "{count} wine will be unassigned.", other: "{count} wines will be unassigned." },
  deleting: "Deleting…",
  error_add: "Failed to add rack.",
  error_update: "Failed to update rack.",
  error_delete: "Failed to delete rack.",
  error_reorder: "Failed to reorder racks.",
};
