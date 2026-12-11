import { t } from "../i18n/index";

// Shared camera diagnostics.
//
// Both camera components used to decide what went wrong by substring-matching
// err.message ("NotAllowed", "Permission"). The name is in err.name, and
// Safari's message text ("The request is not allowed by the user agent or the
// platform in the current context.") matches neither, so on iOS every failure
// fell through to a generic "could not access camera" that told the user
// nothing about the actual cause.

// Why the live camera cannot even be attempted, or "" when it can be.
//
// Over plain http:// the page is not a secure context and the browser does not
// expose navigator.mediaDevices at all — calling getUserMedia throws a
// TypeError that reads like a mysterious failure. There is no code-side fix
// for that, so the honest move is to say it up front and point at the device's
// own camera, which needs no secure context.
export function cameraBlockedReason(): string {
  if (typeof window !== "undefined" && !window.isSecureContext) {
    return t("scanner.camera_needs_https");
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    return t("scanner.camera_unsupported");
  }
  return "";
}

// A getUserMedia failure, in words that suggest what to do about it.
export function describeCameraError(err: any): string {
  switch (err?.name) {
    case "NotAllowedError":
    case "SecurityError":
      return t("scanner.camera_denied");
    case "NotFoundError":
    case "OverconstrainedError":
      return t("scanner.camera_not_found");
    case "NotReadableError":
    case "AbortError":
      return t("scanner.camera_busy");
    default:
      return err?.name
        ? t("scanner.camera_failed_named", { name: err.name })
        : t("scanner.camera_failed");
  }
}
