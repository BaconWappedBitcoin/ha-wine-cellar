// da translation of ../en/csv.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  error: {
    no_rows: "Filen skal have en overskriftsrække og mindst én række med vine.",
    no_name_column: "Ingen kolonne med vinnavn fundet. Kald den \"Name\", \"Wine Name\" eller \"Wine\".",
    all_consumed: "Alle rækker er markeret som drukket eller har ingen flasker tilbage, så der er intet at importere.",
    no_wines: "Ingen vine fundet i filen.",
  },
  import_failed: "Import mislykkedes: {error}",
  skipped_consumed: {
    one: "{count} række sprunget over, fordi den allerede er drukket eller ikke har flere flasker.",
    other: "{count} rækker sprunget over, fordi de allerede er drukket eller ikke har flere flasker.",
  },
  capped_rows: {
    one: "{count} række angav mere end {max} flasker; der blev importeret {max} for den.",
    other: "{count} rækker angav mere end {max} flasker; der blev importeret {max} for hver.",
  },
  result_imported: {
    one: "{count} vin importeret!",
    other: "{count} vine importeret!",
  },
  result_updated: {
    one: "{count} vin opdateret.",
    other: "{count} vine opdateret.",
  },
  result_updated_added: {
    one: "{count} vin opdateret, {added} nye tilføjet.",
    other: "{count} vine opdateret, {added} nye tilføjet.",
  },
  location_skipped: {
    one: "{count} række beholdt sin tidligere plads — den angivne placering var ukendt, uden for området eller allerede optaget.",
    other: "{count} rækker beholdt deres tidligere plads — den angivne placering var ukendt, uden for området eller allerede optaget.",
  },
};
