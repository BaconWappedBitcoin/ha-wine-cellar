import { LitElement, html, css, nothing } from "lit";
import { customElement, property } from "lit/decorators.js";
import { sharedStyles } from "../styles";
import { t } from "../i18n/index";

@customElement("vivino-ai-settings-dialog")
export class VivinoAiSettingsDialog extends LitElement {
  @property({ type: Boolean }) open = false;
  @property({ type: Boolean }) aiFallbackAlways = false;
  @property({ type: String }) metadataLanguage = "en";
  @property({ attribute: false }) supportedLanguages: string[] = ["en", "fr", "de", "da"];
  @property({ type: String }) metadataCurrency = "USD";
  @property({ attribute: false }) supportedCurrencies: string[] = ["USD", "EUR", "GBP", "CHF", "AUD", "DKK"];

  static styles = [
    sharedStyles,
    css`
      .settings-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 0;
        border-bottom: 1px solid var(--wc-border);
        font-size: 0.85em;
      }

      .settings-row:last-of-type {
        border-bottom: none;
      }

      .settings-label {
        color: var(--wc-text);
      }

      .pill-group {
        display: flex;
        gap: 4px;
      }

      .pill {
        padding: 3px 10px;
        border-radius: 12px;
        border: 1px solid var(--wc-border);
        cursor: pointer;
        background: transparent;
        color: var(--wc-text-secondary);
        font-size: 0.9em;
      }

      .pill.active {
        background: var(--wc-primary-text);
        color: #fff;
        border-color: var(--wc-primary-text);
      }

      .fallback-label {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        color: var(--wc-text);
      }

      .info-section {
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid var(--wc-border);
      }

      .info-title {
        margin: 0 0 12px;
        font-size: 0.95em;
        color: var(--wc-text);
      }

      .info-block {
        margin-bottom: 16px;
      }

      .info-block-title {
        font-weight: 600;
        font-size: 0.85em;
        color: var(--wc-text);
        margin-bottom: 6px;
      }

      .info-block ul {
        margin: 0;
        padding-left: 20px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        line-height: 1.7;
      }

      .info-note {
        margin: 0;
        font-size: 0.78em;
        color: var(--wc-text-secondary);
        font-style: italic;
      }
    `,
  ];

  private _close() {
    this.dispatchEvent(new CustomEvent("close"));
  }

  private _setFallback(value: boolean) {
    this.dispatchEvent(new CustomEvent("set-ai-fallback-always", { detail: { value } }));
  }

  private _setLanguage(lang: string) {
    this.dispatchEvent(new CustomEvent("set-metadata-language", { detail: { value: lang } }));
  }

  private _setCurrency(currency: string) {
    this.dispatchEvent(new CustomEvent("set-metadata-currency", { detail: { value: currency } }));
  }

  render() {
    if (!this.open) return nothing;

    return html`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" style="max-width:420px;padding:20px 24px" @click=${(e: Event) => e.stopPropagation()}>
          <div class="dialog-top-bar" style="justify-content:space-between;padding:0 0 8px">
            <span style="font-weight:600;color:var(--wc-text)">${t("settings.title")}</span>
            <button class="icon-btn close-btn" title=${t("common.close")} @click=${this._close}>✕</button>
          </div>

          <div class="settings-row">
            <label class="fallback-label">
              <input
                type="checkbox"
                .checked=${this.aiFallbackAlways}
                @change=${(e: Event) => this._setFallback((e.target as HTMLInputElement).checked)}
              />
              ${t("settings.ai_fallback_always")}
            </label>
          </div>

          <div class="settings-row">
            <span class="settings-label">${t("settings.language")}</span>
            <div class="pill-group">
              ${this.supportedLanguages.map((lang) => html`
                <button
                  class="pill ${this.metadataLanguage === lang ? "active" : ""}"
                  @click=${() => this._setLanguage(lang)}
                >${lang.toUpperCase()}</button>
              `)}
            </div>
          </div>

          <div class="settings-row">
            <span class="settings-label">${t("settings.currency")}</span>
            <div class="pill-group">
              ${this.supportedCurrencies.map((cur) => html`
                <button
                  class="pill ${this.metadataCurrency === cur ? "active" : ""}"
                  @click=${() => this._setCurrency(cur)}
                >${cur}</button>
              `)}
            </div>
          </div>

          <div class="info-section">
            <h3 class="info-title">${t("settings.info_title")}</h3>

            <div class="info-block">
              <div class="info-block-title">${t("settings.vivino_provides")}</div>
              <ul>
                <li>${t("settings.vivino_photo")}</li>
                <li>${t("settings.vivino_rating")}</li>
                <li>${t("settings.vivino_price")}</li>
                <li>${t("settings.vivino_food")}</li>
                <li>${t("settings.vivino_alcohol")}</li>
                <li>${t("settings.vivino_details")}</li>
              </ul>
            </div>

            <div class="info-block">
              <div class="info-block-title">${t("settings.ai_provides")}</div>
              <ul>
                <li>${t("settings.ai_price")}</li>
                <li>${t("settings.ai_description")}</li>
                <li>${t("settings.ai_critics")}</li>
                <li>${t("settings.ai_window")}</li>
                <li>${t("settings.ai_details")}</li>
              </ul>
            </div>

            <p class="info-note">
              ${t("settings.ai_note")}
            </p>
          </div>
        </div>
      </div>
    `;
  }
}
