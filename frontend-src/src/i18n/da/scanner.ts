// da translation of ../en/scanner.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  camera_needs_https:
    "Live-kameraet kræver en sikker forbindelse. Home Assistant serveres over http://, og browsere tillader kun kameraadgang over https:// (eller på localhost).",
  camera_unsupported: "Denne browser understøtter ikke live-kameraadgang.",
  camera_denied: "Kameraadgang blev afvist. Tillad den for dette websted i browserens indstillinger.",
  camera_not_found: "Der blev ikke fundet noget kamera på denne enhed.",
  camera_busy: "Kameraet er optaget eller utilgængeligt — en anden app bruger det muligvis.",
  camera_failed: "Kunne ikke få adgang til kameraet.",
  camera_failed_named: "Kunne ikke få adgang til kameraet ({name}).",

  barcode_unsupported:
    "Stregkodescanning understøttes ikke i denne browser. Indtast stregkoden manuelt nedenfor.",
  barcode_enter_manually: "{reason} Indtast stregkoden manuelt nedenfor.",
  barcode_hint: "Peg kameraet mod stregkoden på flasken",

  captured_label_alt: "Fotograferet etiket",
  device_camera_hint: "Knappen nedenfor åbner din enheds eget kamera, som virker under alle omstændigheder.",
  take_photo_title: "Tag billede",
  label_hint: "Peg kameraet mod vinetiketten",
  take_a_photo: "📷 Tag et billede",
  upload_from_gallery: "📁 Upload fra galleri",
};
