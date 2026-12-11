// fr translation of ../en/detail.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  field: {
    wine_name: "Nom du vin",
    winery: "Domaine",
    vintage: "Millésime",
    type: "Type",
    price: "Prix",
    purchase_price: "Prix d’achat",
    current_value: "Valeur actuelle",
    region: "Région",
    country: "Pays",
    alcohol: "Alcool",
    alcohol_placeholder: "ex. 13,5 %",
    purchase_date: "Date d’achat",
    purchased: "Acheté le",
    drink_by: "À boire avant",
    drink_by_placeholder: "ex. 2030",
    barcode: "Code-barres",
    notes: "Notes",
  },

  image_alt_back: "{name} (contre-étiquette)",
  front_label: "Étiquette",
  back_label: "Contre-étiquette",
  replace_photo: "Remplacer la photo",
  replace_back_photo: "Remplacer la photo de la contre-étiquette",
  delete_photo: "Supprimer la photo",
  delete_back_photo: "Supprimer la photo de la contre-étiquette",
  delete_photo_confirm: "Supprimer la photo de cette bouteille ?",
  delete_back_photo_confirm: "Supprimer la photo de la contre-étiquette de cette bouteille ?",

  tap_to_locate: "Touchez pour localiser",

  disposition: {
    drink_now: "À boire",
    hold: "À garder",
    past_peak: "Passé",
  },

  banner: {
    drink_now: "À boire",
    drink_now_window: "À boire • {window}",
    hold: "À garder",
    hold_window: "À garder • à boire {window}",
    hold_until: "À garder jusqu’à {date}",
    past_peak: "Passé",
    past_peak_window: "Passé • était {window}",
  },
  drink_window: "Période de dégustation : {window}",

  vivino_ratings: { one: "Vivino ({count} note)", other: "Vivino ({count} notes)" },
  my_rating: "Ma note",
  not_rated: "Non noté",

  ai_scan: "Analyse IA",
  copy: "Copier",
  move: "Déplacer",

  source_ai: "IA",
  source_nothing_found: "rien trouvé · vérifié le {checked}",
  source_rechecked: "{updated} · revérifié le {checked}, rien de nouveau",

  tasting_notes: "Notes de dégustation",
  aroma: "Nez",
  aroma_placeholder: "Fruits rouges, boisé, vanille...",
  taste: "Bouche",
  taste_placeholder: "Corsé, tannique...",
  finish: "Finale",
  finish_placeholder: "Longue, souple...",
  overall: "Impression générale",
  overall_placeholder: "Impression d’ensemble...",
  no_tasting_notes: "Pas encore de notes de dégustation. Touchez Modifier pour ajouter vos impressions.",

  remove_title: "Retirer le vin",
  remove_prompt: "Pourquoi retirez-vous cette bouteille ?",

  vivino_photo_title: "Photo Vivino disponible",
  vivino_photo_text: "Vivino a trouvé une autre photo de la bouteille. Garder votre photo actuelle ou utiliser celle de Vivino ?",
  vivino_photo_current: "Actuelle",
  keep_my_photo: "Garder ma photo",
  use_vivino_photo: "Utiliser Vivino",

  no_vivino_match_title: "Aucune correspondance Vivino",
  no_vivino_match_text: "Vivino n’a pas trouvé de correspondance fiable pour ce vin. Essayer l’IA ?",
  no_price_title: "Aucun prix trouvé",
  no_price_text: "Vivino n’a pas de prix pour ce vin dans la devise choisie. L’estimer avec l’IA ?",
  use_ai_once: "Utiliser l’IA une fois",
  always_use_ai: "Toujours utiliser l’IA automatiquement",
};
