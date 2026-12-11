// English strings for components/barcode-scanner.ts, components/label-camera.ts and utils/camera.ts.
// Keys are snake_case; values may use {placeholders} filled by t()/tn().
// Plural strings are objects: { one: "...", other: "..." } used with tn().
export default {
  // utils/camera.ts: why the live camera cannot be used.
  camera_needs_https:
    "The live camera needs a secure connection. Home Assistant is being served over http://, and browsers only allow camera access over https:// (or on localhost).",
  camera_unsupported: "This browser does not offer live camera access.",
  camera_denied: "Camera access was denied. Allow it for this site in your browser settings.",
  camera_not_found: "No camera found on this device.",
  camera_busy: "The camera is busy or unavailable — another app may be using it.",
  camera_failed: "Could not access the camera.",
  camera_failed_named: "Could not access the camera ({name}).",

  // components/barcode-scanner.ts
  barcode_unsupported:
    "Barcode scanning is not supported on this browser. Please enter the barcode manually below.",
  barcode_enter_manually: "{reason} Enter the barcode manually below.",
  barcode_hint: "Point the camera at the barcode on the bottle",

  // components/label-camera.ts
  captured_label_alt: "Captured label",
  device_camera_hint: "The button below opens your device's own camera, which works either way.",
  take_photo_title: "Take photo",
  label_hint: "Point the camera at the wine label",
  take_a_photo: "📷 Take a photo",
  upload_from_gallery: "📁 Upload from gallery",
};
