// da translation of ../en/detail.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  field: {
    wine_name: "Vinnavn",
    winery: "Vingård",
    vintage: "Årgang",
    type: "Type",
    price: "Pris",
    purchase_price: "Købspris",
    current_value: "Nuværende værdi",
    region: "Region",
    country: "Land",
    alcohol: "Alkohol",
    alcohol_placeholder: "f.eks. 13,5%",
    purchase_date: "Købsdato",
    purchased: "Købt",
    drink_by: "Drikkes senest",
    drink_by_placeholder: "f.eks. 2030",
    barcode: "Stregkode",
    notes: "Noter",
  },

  image_alt_back: "{name} (bagetiket)",
  front_label: "Forside-etiket",
  back_label: "Bagetiket",
  replace_photo: "Erstat billede",
  replace_back_photo: "Erstat billede af bagetiket",
  delete_photo: "Slet billede",
  delete_back_photo: "Slet billede af bagetiket",
  delete_photo_confirm: "Slet denne flaskes billede?",
  delete_back_photo_confirm: "Slet billedet af denne flaskes bagetiket?",

  tap_to_locate: "Tryk for at finde",

  disposition: {
    drink_now: "Drik nu",
    hold: "Gem",
    past_peak: "Over toppen",
  },

  banner: {
    drink_now: "Drik nu",
    drink_now_window: "Drik nu • {window}",
    hold: "Gem",
    hold_window: "Gem • drik {window}",
    hold_until: "Gem til {date}",
    past_peak: "Over toppen",
    past_peak_window: "Over toppen • var {window}",
  },
  drink_window: "Drikkevindue: {window}",

  vivino_ratings: { one: "Vivino ({count} bedømmelse)", other: "Vivino ({count} bedømmelser)" },
  my_rating: "Min bedømmelse",
  not_rated: "Ikke bedømt",

  ai_scan: "AI-scan",
  copy: "Kopier",
  move: "Flyt",

  source_ai: "AI",
  source_nothing_found: "intet fundet · tjekket {checked}",
  source_rechecked: "{updated} · tjekket igen {checked}, intet nyt",

  tasting_notes: "Smagsnoter",
  aroma: "Aroma",
  aroma_placeholder: "Bær, eg, vanilje...",
  taste: "Smag",
  taste_placeholder: "Fyldig, tanninrig...",
  finish: "Eftersmag",
  finish_placeholder: "Lang, blød...",
  overall: "Samlet",
  overall_placeholder: "Samlet indtryk...",
  no_tasting_notes: "Ingen smagsnoter endnu. Tryk på Rediger for at tilføje dine tanker.",

  remove_title: "Fjern vin",
  remove_prompt: "Hvorfor fjerner du denne flaske?",

  vivino_photo_title: "Vivino-billede tilgængeligt",
  vivino_photo_text: "Vivino fandt et andet billede af flasken. Vil du beholde dit nuværende billede eller bruge Vivinos?",
  vivino_photo_current: "Nuværende",
  keep_my_photo: "Behold mit billede",
  use_vivino_photo: "Brug Vivinos",

  no_vivino_match_title: "Intet Vivino-match",
  no_vivino_match_text: "Vivino kunne ikke finde et sikkert match for denne vin. Vil du prøve AI i stedet?",
  no_price_title: "Ingen pris fundet",
  no_price_text: "Vivino har ingen pris for denne vin i den valgte valuta. Vil du anslå den med AI?",
  use_ai_once: "Brug AI én gang",
  always_use_ai: "Brug altid AI automatisk",
};
