// da translation of ../en/arrange.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  title: "🧹 Oprydning",
  empty: "Intet værd at flytte. Din kælder er enig med sig selv.",
  intro:
    "Udledt af, hvor dine flasker allerede står — der er ingen regler at sætte op. Sæt flueben ved en flytning, når du faktisk har lavet den; intet registreres før da.",
  section_consolidate: "Spredte",
  section_consolidate_blurb: "Flasker af samme vin, der står flere steder.",
  section_outlier: "Skiller sig ud",
  section_outlier_blurb: "Rum med næsten kun én slags vin og en enkelt eller to, der ikke passer ind.",
  section_buried: "Svære at nå",
  section_buried_blurb: "Flasker, der snart skal drikkes, men står bag nogle, du ville gemme.",
  bottle: "Flaske",
  recording: "Registrerer...",
  moved: { one: "Jeg har flyttet den", other: "Jeg har flyttet alle {count}" },
  leave_it: "Lad det være",
  noted: "Noteret",
  error_filled_up: "{label} blev fyldt op, før flytningen kunne registreres.",
  error_record: "Kunne ikke registrere flytningen: {error}",

  scatter_title: {
    one: "{name} — {count} flaske fordelt på {places} steder",
    other: "{name} — {count} flasker fordelt på {places} steder",
  },
  scatter_title_unnamed: {
    one: "Denne vin — {count} flaske fordelt på {places} steder",
    other: "Denne vin — {count} flasker fordelt på {places} steder",
  },
  scatter_detail_partial:
    "{target} har {held} af dem og plads til {room} mere, ikke alle {strays}. At samle det, der kan være der, halverer stadig søgningen.",
  scatter_detail: "{target} har allerede {held} af dem og plads til de øvrige {room}.",
  outlier_title: "{label} er {percent}% {type}",
  outlier_detail: {
    one: "Én flaske hører ikke til i den gruppe. Intet siger, at rummet kun er til {type} — men det er det næsten.",
    other: "{count} flasker hører ikke til i den gruppe. Intet siger, at rummet kun er til {type} — men det er det næsten.",
  },
  buried_title_year: "{name} skal drikkes senest {year}, men er svær at nå",
  buried_title: "{name} skal drikkes snart, men er svær at nå",
  buried_title_unnamed_year: "En flaske skal drikkes senest {year}, men er svær at nå",
  buried_title_unnamed: "En flaske skal drikkes snart, men er svær at nå",
  buried_detail: {
    one: "Den står på plads {slot} i {label}, bag en flaske markeret til at gemme. Byt om på dem, næste gang du alligevel har døren åben.",
    other: "Den står på plads {slot} i {label}, bag {count} flasker markeret til at gemme. Byt om på dem, næste gang du alligevel har døren åben.",
  },
};
