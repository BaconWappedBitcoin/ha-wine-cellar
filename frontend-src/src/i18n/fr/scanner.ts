// fr translation of ../en/scanner.ts. Same keys and {placeholders};
// translate values only. Missing keys fall back to English.
export default {
  camera_needs_https:
    "La caméra en direct nécessite une connexion sécurisée. Home Assistant est servi en http://, et les navigateurs n’autorisent l’accès à la caméra qu’en https:// (ou sur localhost).",
  camera_unsupported: "Ce navigateur ne permet pas l’accès à la caméra en direct.",
  camera_denied: "L’accès à la caméra a été refusé. Autorisez-le pour ce site dans les réglages de votre navigateur.",
  camera_not_found: "Aucune caméra trouvée sur cet appareil.",
  camera_busy: "La caméra est occupée ou indisponible — une autre application l’utilise peut-être.",
  camera_failed: "Impossible d’accéder à la caméra.",
  camera_failed_named: "Impossible d’accéder à la caméra ({name}).",

  barcode_unsupported:
    "La lecture de codes-barres n’est pas prise en charge par ce navigateur. Saisissez le code-barres manuellement ci-dessous.",
  barcode_enter_manually: "{reason} Saisissez le code-barres manuellement ci-dessous.",
  barcode_hint: "Pointez la caméra vers le code-barres de la bouteille",

  captured_label_alt: "Étiquette capturée",
  device_camera_hint: "Le bouton ci-dessous ouvre l’appareil photo de votre appareil, qui fonctionne dans tous les cas.",
  take_photo_title: "Prendre une photo",
  label_hint: "Pointez la caméra vers l’étiquette du vin",
  take_a_photo: "📷 Prendre une photo",
  upload_from_gallery: "📁 Choisir dans la galerie",
};
