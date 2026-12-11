// de translation of ../en/csv.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  error: {
    no_rows: "Die Datei braucht eine Kopfzeile und mindestens eine Zeile mit Weinen.",
    no_name_column: "Keine Spalte mit dem Weinnamen gefunden. Nenne sie „Name“, „Wine Name“ oder „Wine“.",
    all_consumed: "Jede Zeile ist als getrunken markiert oder hat keine Flaschen mehr, es gibt also nichts zu importieren.",
    no_wines: "Keine Weine in der Datei gefunden.",
  },
  import_failed: "Import fehlgeschlagen: {error}",
  skipped_consumed: {
    one: "{count} Zeile übersprungen, da bereits getrunken oder ohne verbleibende Flaschen.",
    other: "{count} Zeilen übersprungen, da bereits getrunken oder ohne verbleibende Flaschen.",
  },
  capped_rows: {
    one: "{count} Zeile enthielt mehr als {max} Flaschen; {max} wurden dafür importiert.",
    other: "{count} Zeilen enthielten mehr als {max} Flaschen; jeweils {max} wurden importiert.",
  },
  result_imported: {
    one: "{count} Wein erfolgreich importiert!",
    other: "{count} Weine erfolgreich importiert!",
  },
  result_updated: {
    one: "{count} Wein aktualisiert.",
    other: "{count} Weine aktualisiert.",
  },
  result_updated_added: {
    one: "{count} Wein aktualisiert, {added} neu hinzugefügt.",
    other: "{count} Weine aktualisiert, {added} neu hinzugefügt.",
  },
  location_skipped: {
    one: "{count} Zeile behielt ihren bisherigen Platz — der angegebene Ort war unbekannt, außerhalb des Bereichs oder bereits belegt.",
    other: "{count} Zeilen behielten ihren bisherigen Platz — der angegebene Ort war unbekannt, außerhalb des Bereichs oder bereits belegt.",
  },
};
