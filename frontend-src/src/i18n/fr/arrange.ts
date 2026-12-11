// fr translation of ../en/arrange.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  title: "🧹 Rangement",
  empty: "Rien ne mérite d’être déplacé. Votre cave est cohérente.",
  intro:
    "Déduit de l’emplacement actuel de vos bouteilles — aucune règle à configurer. Cochez un déplacement une fois que vous l’avez réellement fait ; rien n’est enregistré avant.",
  section_consolidate: "Dispersés",
  section_consolidate_blurb: "Bouteilles d’un même vin réparties à plusieurs endroits.",
  section_outlier: "Intrus",
  section_outlier_blurb: "Bacs presque entièrement d’un seul type de vin, avec une ou deux exceptions.",
  section_buried: "Difficiles d’accès",
  section_buried_blurb: "Bouteilles à boire bientôt, coincées derrière d’autres à garder.",
  bottle: "Bouteille",
  recording: "Enregistrement...",
  moved: { one: "Je l’ai déplacée", other: "J’ai déplacé les {count}" },
  leave_it: "Laisser tel quel",
  noted: "Noté",
  error_filled_up: "{label} s’est rempli avant que le déplacement puisse être enregistré.",
  error_record: "Impossible d’enregistrer le déplacement : {error}",

  scatter_title: {
    one: "{name} — {count} bouteille répartie sur {places} endroits",
    other: "{name} — {count} bouteilles réparties sur {places} endroits",
  },
  scatter_title_unnamed: {
    one: "Ce vin — {count} bouteille répartie sur {places} endroits",
    other: "Ce vin — {count} bouteilles réparties sur {places} endroits",
  },
  scatter_detail_partial:
    "{target} en contient {held} et a de la place pour {room} de plus, pas pour les {strays}. Regrouper ce qui rentre divise déjà la recherche par deux.",
  scatter_detail: "{target} en contient déjà {held} et a de la place pour les {room} autres.",
  outlier_title: "{label} contient {percent} % de {type}",
  outlier_detail: {
    one: "Une bouteille n’appartient pas à ce groupe. Rien n’indique que ce bac soit réservé au {type} — mais c’est presque le cas.",
    other: "{count} bouteilles n’appartiennent pas à ce groupe. Rien n’indique que ce bac soit réservé au {type} — mais c’est presque le cas.",
  },
  buried_title_year: "{name} est à boire avant {year} mais difficile d’accès",
  buried_title: "{name} est à boire mais difficile d’accès",
  buried_title_unnamed_year: "Une bouteille est à boire avant {year} mais difficile d’accès",
  buried_title_unnamed: "Une bouteille est à boire mais difficile d’accès",
  buried_detail: {
    one: "Elle est à l’emplacement {slot} de {label}, derrière une bouteille marquée à garder. Échangez-les à la main la prochaine fois que la porte est ouverte.",
    other: "Elle est à l’emplacement {slot} de {label}, derrière {count} bouteilles marquées à garder. Échangez-les à la main la prochaine fois que la porte est ouverte.",
  },
};
