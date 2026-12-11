// fr translation of ../en/csv.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  error: {
    no_rows: "Le fichier doit contenir une ligne d’en-tête et au moins une ligne de vins.",
    no_name_column: "Aucune colonne de nom de vin trouvée. Nommez-la « Name », « Wine Name » ou « Wine ».",
    all_consumed: "Chaque ligne est marquée comme consommée ou n’a plus de bouteilles, il n’y a donc rien à importer.",
    no_wines: "Aucun vin trouvé dans le fichier.",
  },
  import_failed: "Échec de l’import : {error}",
  skipped_consumed: {
    one: "{count} ligne ignorée car déjà bue ou sans bouteille restante.",
    other: "{count} lignes ignorées car déjà bues ou sans bouteille restante.",
  },
  capped_rows: {
    one: "{count} ligne indiquait plus de {max} bouteilles ; {max} ont été importées.",
    other: "{count} lignes indiquaient plus de {max} bouteilles ; {max} ont été importées pour chacune.",
  },
  result_imported: {
    one: "{count} vin importé avec succès !",
    other: "{count} vins importés avec succès !",
  },
  result_updated: {
    one: "{count} vin mis à jour.",
    other: "{count} vins mis à jour.",
  },
  result_updated_added: {
    one: "{count} vin mis à jour, {added} nouveau(x) ajouté(s).",
    other: "{count} vins mis à jour, {added} nouveau(x) ajouté(s).",
  },
  location_skipped: {
    one: "{count} ligne a gardé son emplacement précédent — l’emplacement indiqué était inconnu, hors limites ou déjà occupé.",
    other: "{count} lignes ont gardé leur emplacement précédent — l’emplacement indiqué était inconnu, hors limites ou déjà occupé.",
  },
};
