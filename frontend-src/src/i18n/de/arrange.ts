// de translation of ../en/arrange.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  title: "🧹 Ordnung",
  empty: "Nichts, was sich zu verschieben lohnt. Dein Keller ist in sich stimmig.",
  intro:
    "Abgeleitet aus den aktuellen Plätzen deiner Flaschen — es gibt keine Regeln einzustellen. Hake eine Umlagerung erst ab, wenn du sie wirklich gemacht hast; vorher wird nichts gespeichert.",
  section_consolidate: "Verstreut",
  section_consolidate_blurb: "Flaschen eines Weins an mehreren Stellen.",
  section_outlier: "Ausreißer",
  section_outlier_blurb: "Fächer, die fast nur eine Weinart enthalten, mit ein oder zwei Ausreißern.",
  section_buried: "Schwer erreichbar",
  section_buried_blurb: "Bald fällige Flaschen hinter solchen, die du lagern wolltest.",
  bottle: "Flasche",
  recording: "Wird gespeichert...",
  moved: { one: "Erledigt", other: "Alle {count} erledigt" },
  leave_it: "So lassen",
  noted: "Notiert",
  error_filled_up: "{label} war voll, bevor die Umlagerung gespeichert werden konnte.",
  error_record: "Umlagerung konnte nicht gespeichert werden: {error}",

  scatter_title: {
    one: "{name} — {count} Flasche an {places} Stellen",
    other: "{name} — {count} Flaschen an {places} Stellen",
  },
  scatter_title_unnamed: {
    one: "Dieser Wein — {count} Flasche an {places} Stellen",
    other: "Dieser Wein — {count} Flaschen an {places} Stellen",
  },
  scatter_detail_partial:
    "{target} enthält {held} davon und hat Platz für {room} weitere, nicht für alle {strays}. Zusammenlegen, was passt, halbiert trotzdem die Suche.",
  scatter_detail: "{target} enthält bereits {held} davon und hat Platz für die übrigen {room}.",
  outlier_title: "{label} ist zu {percent} % {type}",
  outlier_detail: {
    one: "Eine Flasche gehört nicht zu dieser Gruppe. Nichts besagt, dass dieses Fach nur für {type} ist — aber fast.",
    other: "{count} Flaschen gehören nicht zu dieser Gruppe. Nichts besagt, dass dieses Fach nur für {type} ist — aber fast.",
  },
  buried_title_year: "{name} ist bis {year} fällig, aber schwer erreichbar",
  buried_title: "{name} ist fällig, aber schwer erreichbar",
  buried_title_unnamed_year: "Eine Flasche ist bis {year} fällig, aber schwer erreichbar",
  buried_title_unnamed: "Eine Flasche ist fällig, aber schwer erreichbar",
  buried_detail: {
    one: "Sie liegt auf Platz {slot} von {label}, hinter einer Flasche zum Lagern. Tausche sie von Hand, wenn die Tür das nächste Mal offen ist.",
    other: "Sie liegt auf Platz {slot} von {label}, hinter {count} Flaschen zum Lagern. Tausche sie von Hand, wenn die Tür das nächste Mal offen ist.",
  },
};
