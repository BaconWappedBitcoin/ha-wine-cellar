// nl translation of ../en/csv.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  error: {
    no_rows: "Het bestand heeft een kopregel en minstens één rij met wijnen nodig.",
    no_name_column: 'Geen kolom met de wijnnaam gevonden. Noem die "Name", "Wine Name" of "Wine".',
    all_consumed: "Elke rij is gemarkeerd als gedronken of heeft geen flessen meer, dus er valt niets te importeren.",
    no_wines: "Geen wijnen gevonden in het bestand.",
  },
  import_failed: "Importeren mislukt: {error}",
  skipped_consumed: {
    one: "{count} rij overgeslagen omdat die al gedronken is of geen flessen meer heeft.",
    other: "{count} rijen overgeslagen omdat ze al gedronken zijn of geen flessen meer hebben.",
  },
  capped_rows: {
    one: "{count} rij vermeldde meer dan {max} flessen; daarvan zijn er {max} geïmporteerd.",
    other: "{count} rijen vermeldden meer dan {max} flessen; per rij zijn er {max} geïmporteerd.",
  },
  result_imported: {
    one: "{count} wijn geïmporteerd!",
    other: "{count} wijnen geïmporteerd!",
  },
  result_updated: {
    one: "{count} wijn bijgewerkt.",
    other: "{count} wijnen bijgewerkt.",
  },
  result_updated_added: {
    one: "{count} wijn bijgewerkt, {added} nieuw toegevoegd.",
    other: "{count} wijnen bijgewerkt, {added} nieuw toegevoegd.",
  },
  location_skipped: {
    one: "{count} rij behield de vorige plek — de opgegeven locatie was onbekend, buiten bereik of al bezet.",
    other: "{count} rijen behielden hun vorige plek — de opgegeven locatie was onbekend, buiten bereik of al bezet.",
  },
};
