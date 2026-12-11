// English strings for components/arrangement-dialog.ts and utils/arrange.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  // components/arrangement-dialog.ts
  title: "🧹 Arrangement",
  empty: "Nothing worth moving. Your cellar agrees with itself.",
  intro:
    "Read from where your bottles already are — there are no rules to configure. Tick a move once you have actually made it; nothing is recorded before that.",
  section_consolidate: "Scattered",
  section_consolidate_blurb: "Bottles of one wine sitting in several places.",
  section_outlier: "Odd ones out",
  section_outlier_blurb: "Bins that are almost entirely one kind of wine, with a stray or two.",
  section_buried: "Hard to reach",
  section_buried_blurb: "Bottles due soon, stuck behind ones you meant to keep.",
  bottle: "Bottle",
  recording: "Recording...",
  // Button confirming the user physically made the moves; {count} is how many.
  moved: { one: "I moved it", other: "I moved all {count}" },
  leave_it: "Leave it as it is",
  noted: "Noted",
  // {label} is a place in the cellar, e.g. "Rack 1 · Slot 4".
  error_filled_up: "{label} filled up before the move could be recorded.",
  // {error} is the error text from Home Assistant.
  error_record: "Could not record the move: {error}",

  // utils/arrange.ts: findings. {name} is a wine name, {places} how many
  // different places its {count} bottles are spread over.
  scatter_title: {
    one: "{name} — {count} bottle across {places} places",
    other: "{name} — {count} bottles across {places} places",
  },
  scatter_title_unnamed: {
    one: "This wine — {count} bottle across {places} places",
    other: "This wine — {count} bottles across {places} places",
  },
  // {target} is the place to gather into; it holds {held} of the bottles and
  // has room for {room} more of the {strays} stored elsewhere.
  scatter_detail_partial:
    "{target} holds {held} of them and has room for {room} more, not all {strays}. Gathering what fits still cuts the search in half.",
  scatter_detail: "{target} already holds {held} of them and has room for the other {room}.",
  // {label} is a bin, {percent} a whole number, {type} a wine type such as "Red".
  outlier_title: "{label} is {percent}% {type}",
  outlier_detail: {
    one: "One bottle does not belong to that group. Nothing says this bin is only for {type} — but it nearly is.",
    other: "{count} bottles do not belong to that group. Nothing says this bin is only for {type} — but it nearly is.",
  },
  // {year} is the drink-by year.
  buried_title_year: "{name} is due by {year} but hard to reach",
  buried_title: "{name} is due but hard to reach",
  buried_title_unnamed_year: "A bottle is due by {year} but hard to reach",
  buried_title_unnamed: "A bottle is due but hard to reach",
  // {slot} is the depth position, {label} the place; {count} bottles in front.
  buried_detail: {
    one: "It sits at slot {slot} of {label}, behind a bottle marked to keep. Swap them by hand next time the door is open.",
    other: "It sits at slot {slot} of {label}, behind {count} bottles marked to keep. Swap them by hand next time the door is open.",
  },
};
