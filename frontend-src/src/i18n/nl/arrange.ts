// nl translation of ../en/arrange.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  title: "🧹 Indeling",
  empty: "Niets dat verplaatst hoeft te worden. Je kelder is het met zichzelf eens.",
  intro:
    "Afgeleid van waar je flessen nu al liggen — er zijn geen regels om in te stellen. Vink een verplaatsing aan zodra je die echt hebt uitgevoerd; daarvoor wordt niets vastgelegd.",
  section_consolidate: "Verspreid",
  section_consolidate_blurb: "Flessen van één wijn die op meerdere plekken liggen.",
  section_outlier: "Buitenbeentjes",
  section_outlier_blurb: "Bakken met bijna alleen één soort wijn, op een verdwaalde fles of twee na.",
  section_buried: "Moeilijk bereikbaar",
  section_buried_blurb: "Flessen die binnenkort op moeten, verstopt achter flessen die je wilde bewaren.",
  bottle: "Fles",
  recording: "Vastleggen...",
  moved: { one: "Verplaatst", other: "Alle {count} verplaatst" },
  leave_it: "Laat zo",
  noted: "Genoteerd",
  error_filled_up: "{label} raakte vol voordat de verplaatsing kon worden vastgelegd.",
  error_record: "Kon de verplaatsing niet vastleggen: {error}",

  scatter_title: {
    one: "{name} — {count} fles verspreid over {places} plekken",
    other: "{name} — {count} flessen verspreid over {places} plekken",
  },
  scatter_title_unnamed: {
    one: "Deze wijn — {count} fles verspreid over {places} plekken",
    other: "Deze wijn — {count} flessen verspreid over {places} plekken",
  },
  scatter_detail_partial:
    "{target} bevat er {held} en heeft ruimte voor nog {room}, niet voor alle {strays}. Samenbrengen wat past halveert het zoeken toch al.",
  scatter_detail: "{target} bevat er al {held} en heeft ruimte voor de andere {room}.",
  outlier_title: "{label} is voor {percent}% {type}",
  outlier_detail: {
    one: "Eén fles hoort niet bij die groep. Nergens staat dat deze bak alleen voor {type} is — maar dat is hij bijna.",
    other: "{count} flessen horen niet bij die groep. Nergens staat dat deze bak alleen voor {type} is — maar dat is hij bijna.",
  },
  buried_title_year: "{name} moet vóór {year} op maar is moeilijk bereikbaar",
  buried_title: "{name} moet op maar is moeilijk bereikbaar",
  buried_title_unnamed_year: "Een fles moet vóór {year} op maar is moeilijk bereikbaar",
  buried_title_unnamed: "Een fles moet op maar is moeilijk bereikbaar",
  buried_detail: {
    one: "Hij ligt op plek {slot} van {label}, achter een fles die bewaard moet worden. Wissel ze met de hand om als de deur weer openstaat.",
    other: "Hij ligt op plek {slot} van {label}, achter {count} flessen die bewaard moeten worden. Wissel ze met de hand om als de deur weer openstaat.",
  },
};
