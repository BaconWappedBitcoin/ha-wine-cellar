// English strings for utils/suggest.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  // Why a container is suggested for a new bottle. {count} is how many
  // related bottles already sit there.
  same_wine_exact: {
    one: "{count} bottle of this exact wine already here",
    other: "{count} bottles of this exact wine already here",
  },
  // {years} is a comma-separated list of vintages, e.g. "2015, 2018".
  same_wine_years: {
    one: "{count} bottle of this wine here ({years})",
    other: "{count} bottles of this wine here ({years})",
  },
  same_wine: {
    one: "{count} bottle of this wine already here",
    other: "{count} bottles of this wine already here",
  },
  same_winery: {
    one: "{count} bottle from {winery} here",
    other: "{count} bottles from {winery} here",
  },
  same_winery_unnamed: {
    one: "{count} bottle from this winery here",
    other: "{count} bottles from this winery here",
  },
  // {region} is a wine region, {type} a wine type such as "Red".
  same_family: {
    one: "{count} bottle of {region} {type} here",
    other: "{count} bottles of {region} {type} here",
  },
  // {family} is a region or a wine type, whichever is known.
  same_family_one: {
    one: "{count} bottle of {family} here",
    other: "{count} bottles of {family} here",
  },
};
