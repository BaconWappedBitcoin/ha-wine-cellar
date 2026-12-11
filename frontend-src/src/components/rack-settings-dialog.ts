import { LitElement, html, css, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { Cabinet, Wine, StorageRow, StorageRowType, BOX_SIZES, CabinetLayout, rowWidth } from "../models";
import { t, tn } from "../i18n/index";

// Largest rack the editor offers; matches the backend's _CABINET_LIMITS.
const MAX_GRID = 50;
import { sharedStyles } from "../styles";

// Default name of a new storage row of the given type.
function storageRowTypeLabel(type: StorageRowType): string {
  return type === "box" ? t("rack.type_box") : t("rack.type_bulk");
}

// Translated text with some {markers} replaced by templates (e.g. a bold
// word), so the sentence stays whole for translators.
function withMarkup(text: string, parts: Record<string, unknown>): unknown[] {
  return text.split(/(\{\w+\})/).map((piece) => {
    const m = /^\{(\w+)\}$/.exec(piece);
    return m && m[1] in parts ? parts[m[1]] : piece;
  });
}

type Mode = "list" | "add" | "edit" | "delete-confirm";

@customElement("rack-settings-dialog")
export class RackSettingsDialog extends LitElement {
  @property({ type: Boolean }) open = false;
  @property({ attribute: false }) hass: any;
  @property({ attribute: false }) cabinets: Cabinet[] = [];
  @property({ attribute: false }) wines: Wine[] = [];

  @state() private _mode: Mode = "list";
  @state() private _editCabinet: Partial<Cabinet> = {};
  @state() private _editStorageRows: StorageRow[] = [];
  @state() private _deleteCabinet: Cabinet | null = null;
  @state() private _loading = false;
  @state() private _error = "";

  static styles = [
    sharedStyles,
    css`
      .rack-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .rack-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 12px;
        border: 1px solid var(--wc-border);
        border-radius: 10px;
        transition: background 0.2s;
      }

      .rack-item:hover {
        background: var(--wc-hover);
      }

      .rack-info {
        flex: 1;
        min-width: 0;
      }

      .rack-name {
        font-weight: 600;
        font-size: 0.95em;
      }

      .rack-meta {
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        margin-top: 2px;
      }

      .rack-actions {
        display: flex;
        gap: 4px;
        align-items: center;
        flex-shrink: 0;
      }

      .small-btn {
        background: transparent;
        border: 1px solid var(--wc-border);
        border-radius: 6px;
        cursor: pointer;
        padding: 4px 8px;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
        transition: all 0.2s;
      }

      .small-btn:hover {
        background: var(--wc-hover);
      }

      .small-btn:disabled {
        opacity: 0.3;
        cursor: default;
      }

      .small-btn.danger {
        color: #c62828;
        border-color: rgba(198, 40, 40, 0.3);
      }

      .small-btn.danger:hover {
        background: rgba(198, 40, 40, 0.08);
      }

      .warning-msg {
        background: rgba(255, 152, 0, 0.1);
        border: 1px solid rgba(255, 152, 0, 0.3);
        border-radius: 8px;
        padding: 10px;
        font-size: 0.85em;
        color: #e65100;
        margin-top: 12px;
      }

      .warning-list {
        margin-top: 6px;
        padding-left: 10px;
        font-size: 0.95em;
        opacity: 0.85;
      }

      .delete-info {
        font-size: 0.95em;
        margin: 12px 0;
        line-height: 1.5;
      }

      .delete-count {
        color: #c62828;
        font-weight: 600;
      }

      .add-rack-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 10px;
        border: 2px dashed var(--wc-border);
        border-radius: 10px;
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.9em;
        transition: all 0.2s;
        width: 100%;
      }

      .add-rack-btn:hover {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      /* Grid editor */
      .grid-editor {
        margin-top: 12px;
      }

      .grid-editor-title {
        font-size: 0.85em;
        font-weight: 600;
        color: var(--wc-text);
        margin-bottom: 12px;
      }

      /* Stepper controls for cols/depth */
      .stepper-row {
        display: flex;
        gap: 12px;
        margin-bottom: 12px;
      }

      .stepper {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 0;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        overflow: hidden;
      }

      .stepper-label {
        font-size: 0.75em;
        color: var(--wc-text-secondary);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 4px;
        font-weight: 500;
      }

      .stepper-wrap {
        flex: 1;
        display: flex;
        flex-direction: column;
      }

      .stepper-btn {
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        border: none;
        cursor: pointer;
        font-size: 1.1em;
        font-weight: 600;
        color: var(--wc-text-secondary);
        transition: all 0.15s;
        flex-shrink: 0;
      }

      .stepper-btn:hover:not(:disabled) {
        background: rgba(114, 47, 55, 0.1);
        color: var(--wc-primary);
      }

      .stepper-btn:disabled {
        opacity: 0.25;
        cursor: default;
      }

      .stepper-value {
        flex: 1;
        text-align: center;
        font-size: 0.9em;
        font-weight: 600;
        color: var(--wc-text);
        padding: 6px 0;
        min-width: 40px;
      }

      /* Visual grid preview */
      .grid-preview {
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        padding: 8px;
        margin-bottom: 8px;
        overflow-x: auto;
      }

      .grid-preview-row {
        display: flex;
        gap: 3px;
        margin-bottom: 3px;
        align-items: center;
      }

      .grid-preview-row:last-child {
        margin-bottom: 0;
      }

      .grid-preview-label {
        width: 28px;
        font-size: 0.65em;
        font-weight: 600;
        color: var(--wc-text-secondary);
        text-align: center;
        flex-shrink: 0;
      }

      .grid-preview-cell {
        width: 20px;
        height: 16px;
        border-radius: 3px;
        background: rgba(114, 47, 55, 0.15);
        border: 1px solid rgba(114, 47, 55, 0.25);
        flex-shrink: 0;
      }

      .grid-preview-row.storage .grid-preview-cell {
        background: rgba(139, 105, 20, 0.15);
        border-color: rgba(139, 105, 20, 0.3);
      }

      .grid-preview-storage-label {
        font-size: 0.6em;
        color: #8b6914;
        font-weight: 600;
        white-space: nowrap;
        padding-left: 4px;
      }

      .grid-preview-row.storage .grid-preview-cell {
        width: unset;
        flex: 1;
        max-width: none;
      }

      /* Row list */
      .row-list {
        display: flex;
        flex-direction: column;
        gap: 3px;
        max-height: 200px;
        overflow-y: auto;
        border: 1px solid var(--wc-border);
        border-radius: 8px;
        padding: 6px;
      }

      .row-entry {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 4px 6px;
        border-radius: 6px;
        font-size: 0.8em;
        transition: background 0.15s;
      }

      .row-entry:hover {
        background: var(--wc-hover);
      }

      .row-entry.storage {
        background: rgba(139, 105, 20, 0.1);
        border: 1px solid rgba(139, 105, 20, 0.3);
      }

      .row-entry .row-num {
        width: 28px;
        font-weight: 600;
        color: var(--wc-text-secondary);
        font-size: 0.85em;
      }

      .stack-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 8px;
      }

      .row-type-select {
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-bg);
        color: var(--wc-text);
        cursor: pointer;
      }

      .row-name-input {
        width: 80px;
        padding: 2px 6px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-bg);
        color: var(--wc-text);
        flex-shrink: 1;
        min-width: 60px;
      }

      .row-cap-select {
        padding: 2px 4px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.8em;
        background: var(--wc-bg);
        color: var(--wc-text);
        cursor: pointer;
      }

      .row-cap-stepper {
        display: flex;
        align-items: center;
        gap: 2px;
      }

      .stepper-btn-sm {
        width: 20px;
        height: 20px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        background: var(--wc-bg);
        color: var(--wc-text);
        cursor: pointer;
        font-size: 0.8em;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }

      .stepper-btn-sm:hover {
        background: var(--wc-hover);
      }

      .stepper-val-sm {
        font-size: 0.8em;
        font-weight: 600;
        min-width: 22px;
        text-align: center;
      }

      .row-type-info {
        flex: 1;
        font-size: 0.8em;
        color: var(--wc-text-secondary);
      }

      .row-entry input[type="text"] {
        width: 100px;
        padding: 2px 6px;
        border: 1px solid var(--wc-border);
        border-radius: 4px;
        font-size: 0.85em;
        background: var(--wc-bg);
        color: var(--wc-text);
      }

      .row-controls {
        display: flex;
        gap: 6px;
        margin-top: 6px;
      }

      .row-ctrl-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 6px 0;
        border: 1px dashed var(--wc-border);
        border-radius: 6px;
        background: transparent;
        color: var(--wc-text-secondary);
        cursor: pointer;
        font-size: 0.8em;
        transition: all 0.15s;
      }

      .row-ctrl-btn:hover:not(:disabled) {
        border-color: var(--wc-primary);
        color: var(--wc-primary);
        background: rgba(114, 47, 55, 0.05);
      }

      .row-ctrl-btn:disabled {
        opacity: 0.3;
        cursor: default;
      }

      .row-ctrl-btn.danger:hover:not(:disabled) {
        border-color: #c62828;
        color: #c62828;
        background: rgba(198, 40, 40, 0.05);
      }
    `,
  ];

  updated(changedProps: Map<string, unknown>) {
    if (changedProps.has("open") && this.open) {
      this._mode = "list";
      this._error = "";
    }
  }

  private _close() {
    this._mode = "list";
    this._error = "";
    this.dispatchEvent(new CustomEvent("close"));
  }

  private _notifyUpdate() {
    this.dispatchEvent(
      new CustomEvent("racks-updated", { bubbles: true, composed: true })
    );
  }

  private _winesInCabinet(cabinetId: string): number {
    return this.wines.filter((w) => w.cabinet_id === cabinetId).length;
  }

  // Storage rows that survive the pending row count — a bin on a row that no
  // longer exists is gone, whatever the editor still holds.
  private _survivingStorageRows(): StorageRow[] {
    const newRows = this._editCabinet.rows || 1;
    return this._editStorageRows.filter((sr) => sr.row < newRows);
  }

  private static _capacityOf(sr: StorageRow): number {
    return sr.type === "box"
      ? (sr.boxes || []).reduce((sum, b) => sum + b, 0)
      : sr.capacity || 0;
  }

  // Every bottle the pending edit would leave without a slot that exists.
  //
  // The warning and the save both read this, so what the user is promised
  // and what actually happens cannot drift apart. It used to consider only
  // rows and columns, which meant three ways of losing a bottle's position
  // went unwarned and unhandled: making a rack shallower, shrinking a bin
  // past its contents, and deleting a bin outright. None of them ever
  // deleted a bottle — they left it pointing at a slot the rack no longer
  // had, counted in the total and drawn nowhere.
  private _displacedWines(): Wine[] {
    const cabinetId = this._editCabinet.id;
    if (!cabinetId) return [];
    const newRows = this._editCabinet.rows || 1;
    const newCols = this._editCabinet.cols || 8;
    const newDepth = this._editCabinet.depth || 1;
    const rows = this._survivingStorageRows();

    return this.wines.filter((w) => {
      if (w.cabinet_id !== cabinetId) return false;
      if (w.zone) {
        const sr = rows.find((s) => `storage-${s.row}` === w.zone);
        if (!sr) return true;
        return (w.depth || 0) >= RackSettingsDialog._capacityOf(sr);
      }
      if (w.row == null || w.col == null) return false;
      if (w.row >= newRows) return true;
      if (w.col >= rowWidth({ cols: newCols, row_cols: this._editCabinet.row_cols }, w.row)) return true;
      if ((w.depth || 0) >= newDepth) return true;
      return rows.some((sr) => sr.row === w.row);
    });
  }

  // ── Stacked shelves (#4): per-row slot counts ─────────────────

  private _editRowWidth(row: number): number {
    return rowWidth({ cols: this._editCabinet.cols || 8, row_cols: this._editCabinet.row_cols }, row);
  }

  private _setRowWidth(row: number, width: number) {
    const cols = this._editCabinet.cols || 8;
    const next = [...(this._editCabinet.row_cols || [])];
    while (next.length <= row) next.push(null);
    next[row] = width >= cols ? null : Math.max(1, width);
    this._editCabinet = { ...this._editCabinet, row_cols: next };
  }

  // Bottom grid row full, each grid row above one slot shorter (bins are
  // skipped), so every layer sits in the gaps of the one below.
  private _stackRows() {
    const rows = this._editCabinet.rows || 1;
    const cols = this._editCabinet.cols || 8;
    const next: (number | null)[] = Array.from({ length: rows }, () => null);
    let below = 0;
    for (let r = rows - 1; r >= 0; r--) {
      if (this._isStorageRow(r)) continue;
      next[r] = below === 0 ? null : Math.max(1, cols - below);
      below++;
    }
    this._editCabinet = { ...this._editCabinet, row_cols: next };
  }

  private _flattenRows() {
    this._editCabinet = { ...this._editCabinet, row_cols: [] };
  }

  // What gets saved: one entry per current row, null for full rows, and []
  // when every row is full.
  private _normalizedRowCols(): (number | null)[] {
    const rows = this._editCabinet.rows || 1;
    const out = Array.from({ length: rows }, (_, r) => {
      const w = this._editRowWidth(r);
      return w >= (this._editCabinet.cols || 8) ? null : w;
    });
    return out.some((w) => w !== null) ? out : [];
  }

  private _startAdd() {
    this._mode = "add";
    this._error = "";
    this._editCabinet = {
      name: "",
      rows: 1,
      cols: 8,
      depth: 1,
      has_bottom_zone: false,
      bottom_zone_name: "",
    };
    this._editStorageRows = [];
  }

  private _startEdit(cabinet: Cabinet) {
    this._mode = "edit";
    this._error = "";
    this._editCabinet = { ...cabinet };
    // Initialize storage rows from cabinet data, ensuring boxes arrays exist
    this._editStorageRows = (cabinet.storage_rows || []).map((sr) => {
      if (sr.type === "box" && !sr.boxes) {
        return { ...sr, boxes: [sr.capacity || 12] };
      }
      return { ...sr };
    });
  }

  private _startDelete(cabinet: Cabinet) {
    this._mode = "delete-confirm";
    this._error = "";
    this._deleteCabinet = cabinet;
  }

  private _setRowType(row: number, type: "slots" | StorageRowType) {
    if (type === "slots") {
      // Remove from storage rows
      this._editStorageRows = this._editStorageRows.filter((sr) => sr.row !== row);
    } else {
      const existing = this._editStorageRows.find((sr) => sr.row === row);
      const isBox = type === "box";
      const defaultCapacity = isBox ? 12 : 20;
      const newRow: StorageRow = {
        row,
        name: existing?.name || storageRowTypeLabel(type),
        type,
        capacity: defaultCapacity,
        ...(isBox ? { boxes: [12] } : {}),
      };
      if (existing) {
        this._editStorageRows = this._editStorageRows.map((sr) =>
          sr.row === row ? newRow : sr
        );
      } else {
        this._editStorageRows = [...this._editStorageRows, newRow];
      }
    }
  }

  private _updateStorageRowName(row: number, name: string) {
    this._editStorageRows = this._editStorageRows.map((sr) =>
      sr.row === row ? { ...sr, name } : sr
    );
  }

  private _updateStorageRowCapacity(row: number, capacity: number) {
    this._editStorageRows = this._editStorageRows.map((sr) =>
      sr.row === row ? { ...sr, capacity } : sr
    );
  }

  private _updateBoxCount(row: number, count: number) {
    this._editStorageRows = this._editStorageRows.map((sr) => {
      if (sr.row !== row || sr.type !== "box") return sr;
      const boxes = [...(sr.boxes || [12])];
      while (boxes.length < count) boxes.push(12);
      while (boxes.length > count) boxes.pop();
      const capacity = boxes.reduce((sum, s) => sum + s, 0);
      return { ...sr, boxes, capacity };
    });
  }

  private _updateBoxSize(row: number, boxIndex: number, size: number) {
    this._editStorageRows = this._editStorageRows.map((sr) => {
      if (sr.row !== row || sr.type !== "box") return sr;
      const boxes = [...(sr.boxes || [12])];
      boxes[boxIndex] = size;
      const capacity = boxes.reduce((sum, s) => sum + s, 0);
      return { ...sr, boxes, capacity };
    });
  }

  private _isStorageRow(row: number): boolean {
    return this._editStorageRows.some((sr) => sr.row === row);
  }

  private _getStorageRow(row: number): StorageRow | undefined {
    return this._editStorageRows.find((sr) => sr.row === row);
  }

  private _addRow() {
    const current = this._editCabinet.rows || 1;
    if (current >= MAX_GRID) return;
    this._editCabinet = { ...this._editCabinet, rows: current + 1 };
  }

  private _removeRow() {
    const current = this._editCabinet.rows || 1;
    if (current <= 1) return;
    const newRows = current - 1;
    // Remove storage row if last row was storage
    this._editStorageRows = this._editStorageRows.filter((sr) => sr.row < newRows);
    this._editCabinet = { ...this._editCabinet, rows: newRows };
  }

  private _addCol() {
    const current = this._editCabinet.cols || 1;
    if (current >= MAX_GRID) return;
    this._editCabinet = { ...this._editCabinet, cols: current + 1 };
  }

  private _removeCol() {
    const current = this._editCabinet.cols || 1;
    if (current <= 1) return;
    this._editCabinet = { ...this._editCabinet, cols: current - 1 };
  }

  private _addDepth() {
    const current = (this._editCabinet as any).depth || 1;
    if (current >= 6) return;
    this._editCabinet = { ...this._editCabinet, depth: current + 1 };
  }

  private _removeDepth() {
    const current = (this._editCabinet as any).depth || 1;
    if (current <= 1) return;
    this._editCabinet = { ...this._editCabinet, depth: current - 1 };
  }

  private async _saveAdd() {
    this._loading = true;
    this._error = "";
    try {
      await this.hass.callWS({
        type: "wine_cellar/add_cabinet",
        cabinet: {
          name: this._editCabinet.name || t("rack.default_name"),
          rows: this._editCabinet.rows || 1,
          cols: this._editCabinet.cols || 8,
          depth: this._editCabinet.depth || 1,
          has_bottom_zone: false,
          bottom_zone_name: "",
          storage_rows: this._editStorageRows,
          order: this.cabinets.length,
          orientation: "vertical",
          layout: this._editCabinet.layout || "auto",
          row_cols: this._normalizedRowCols(),
        },
      });
      this._notifyUpdate();
      this._mode = "list";
    } catch {
      this._error = t("rack.error_add");
    }
    this._loading = false;
  }

  private async _saveEdit() {
    this._loading = true;
    this._error = "";
    try {
      const cabinetId = this._editCabinet.id!;
      const newRows = this._editCabinet.rows || 1;
      const newCols = this._editCabinet.cols || 8;

      // Filter out storage rows beyond the new row count
      const validStorageRows = this._survivingStorageRows();

      // Worked out before the rack changes shape: afterwards the old slot
      // is unrecoverable, and this is the same list the warning showed.
      const displaced = this._displacedWines();

      await this.hass.callWS({
        type: "wine_cellar/update_cabinet",
        cabinet_id: cabinetId,
        updates: {
          name: this._editCabinet.name,
          rows: newRows,
          cols: newCols,
          depth: this._editCabinet.depth || 1,
          has_bottom_zone: false,
          bottom_zone_name: "",
          storage_rows: validStorageRows,
          orientation: "vertical",
          layout: this._editCabinet.layout || "auto",
          row_cols: this._normalizedRowCols(),
        },
      });

      for (const wine of displaced) {
        await this.hass.callWS({
          type: "wine_cellar/update_wine",
          wine_id: wine.id,
          updates: { cabinet_id: "", row: null, col: null, zone: "", depth: 0 },
        });
      }

      this._notifyUpdate();
      this._mode = "list";
    } catch {
      this._error = t("rack.error_update");
    }
    this._loading = false;
  }

  private async _confirmDelete() {
    if (!this._deleteCabinet) return;
    this._loading = true;
    this._error = "";
    try {
      await this.hass.callWS({
        type: "wine_cellar/remove_cabinet",
        cabinet_id: this._deleteCabinet.id,
      });
      this._notifyUpdate();
      this._mode = "list";
      this._deleteCabinet = null;
    } catch {
      this._error = t("rack.error_delete");
    }
    this._loading = false;
  }

  private async _moveUp(cabinet: Cabinet) {
    const sorted = [...this.cabinets].sort((a, b) => a.order - b.order);
    const idx = sorted.findIndex((c) => c.id === cabinet.id);
    if (idx <= 0) return;
    const prev = sorted[idx - 1];
    try {
      await Promise.all([
        this.hass.callWS({
          type: "wine_cellar/update_cabinet",
          cabinet_id: cabinet.id,
          updates: { order: prev.order },
        }),
        this.hass.callWS({
          type: "wine_cellar/update_cabinet",
          cabinet_id: prev.id,
          updates: { order: cabinet.order },
        }),
      ]);
      this._notifyUpdate();
    } catch {
      this._error = t("rack.error_reorder");
    }
  }

  private async _moveDown(cabinet: Cabinet) {
    const sorted = [...this.cabinets].sort((a, b) => a.order - b.order);
    const idx = sorted.findIndex((c) => c.id === cabinet.id);
    if (idx < 0 || idx >= sorted.length - 1) return;
    const next = sorted[idx + 1];
    try {
      await Promise.all([
        this.hass.callWS({
          type: "wine_cellar/update_cabinet",
          cabinet_id: cabinet.id,
          updates: { order: next.order },
        }),
        this.hass.callWS({
          type: "wine_cellar/update_cabinet",
          cabinet_id: next.id,
          updates: { order: cabinet.order },
        }),
      ]);
      this._notifyUpdate();
    } catch {
      this._error = t("rack.error_reorder");
    }
  }

  private _renderList() {
    const sorted = [...this.cabinets].sort((a, b) => a.order - b.order);
    return html`
      <div class="dialog-body">
        <div class="rack-list">
          ${sorted.map(
            (cab, idx) => {
              const storageCount = (cab.storage_rows || []).length;
              return html`
                <div class="rack-item">
                  <div class="rack-info">
                    <div class="rack-name">${cab.name}</div>
                    <div class="rack-meta">
                      ${(cab.depth || 1) > 1
                        ? t("rack.meta_grid_deep", { rows: cab.rows, cols: cab.cols, depth: cab.depth })
                        : t("rack.meta_grid", { rows: cab.rows, cols: cab.cols })}
                      · ${tn("common.bottles", this._winesInCabinet(cab.id))}
                      ${storageCount > 0 ? ` · ${tn("rack.meta_storage", storageCount)}` : ""}
                    </div>
                  </div>
                  <div class="rack-actions">
                    <button
                      class="small-btn"
                      @click=${() => this._moveUp(cab)}
                      ?disabled=${idx === 0}
                      title=${t("rack.move_up")}
                    >↑</button>
                    <button
                      class="small-btn"
                      @click=${() => this._moveDown(cab)}
                      ?disabled=${idx === sorted.length - 1}
                      title=${t("rack.move_down")}
                    >↓</button>
                    <button
                      class="small-btn"
                      @click=${() => this._startEdit(cab)}
                    >${t("common.edit")}</button>
                    <button
                      class="small-btn danger"
                      @click=${() => this._startDelete(cab)}
                    >${t("rack.delete_short")}</button>
                  </div>
                </div>
              `;
            }
          )}

          <button class="add-rack-btn" @click=${this._startAdd}>
            ${t("rack.add_rack_button")}
          </button>
        </div>
      </div>
      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${this._close}>${t("common.close")}</button>
      </div>
    `;
  }

  private _renderForm() {
    const isEdit = this._mode === "edit";
    const numRows = this._editCabinet.rows || 1;
    const numCols = this._editCabinet.cols || 8;
    const numDepth = (this._editCabinet as any).depth || 1;

    // Which bottles this edit would displace, whichever way it shrinks.
    const displaced = isEdit ? this._displacedWines() : [];

    return html`
      <div class="dialog-body">
        <div class="form-group">
          <label>${t("rack.rack_name")}</label>
          <input
            type="text"
            .value=${this._editCabinet.name || ""}
            @input=${(e: InputEvent) =>
              (this._editCabinet = {
                ...this._editCabinet,
                name: (e.target as HTMLInputElement).value,
              })}
          />
        </div>

        <div class="form-group">
          <label>${t("rack.position_label")}</label>
          <select
            .value=${this._editCabinet.layout || "auto"}
            @change=${(e: Event) =>
              (this._editCabinet = {
                ...this._editCabinet,
                layout: (e.target as HTMLSelectElement).value as CabinetLayout,
              })}
          >
            <option value="auto">${t("rack.position_auto")}</option>
            <option value="new_line">${t("rack.position_new_line")}</option>
            <option value="full_width">${t("rack.position_full_width")}</option>
          </select>
        </div>

        <!-- Grid Editor -->
        <div class="grid-editor">
          <div class="grid-editor-title">${t("rack.grid_layout")}</div>

          <!-- Stepper controls -->
          <div class="stepper-row">
            <div class="stepper-wrap">
              <div class="stepper-label">${t("rack.rows")}</div>
              <div class="stepper">
                <button class="stepper-btn" @click=${this._removeRow} ?disabled=${numRows <= 1}>−</button>
                <span class="stepper-value">${numRows}</span>
                <button class="stepper-btn" @click=${this._addRow} ?disabled=${numRows >= MAX_GRID}>+</button>
              </div>
            </div>
            <div class="stepper-wrap">
              <div class="stepper-label">${t("rack.columns")}</div>
              <div class="stepper">
                <button class="stepper-btn" @click=${this._removeCol} ?disabled=${numCols <= 1}>−</button>
                <span class="stepper-value">${numCols}</span>
                <button class="stepper-btn" @click=${this._addCol} ?disabled=${numCols >= MAX_GRID}>+</button>
              </div>
            </div>
            <div class="stepper-wrap">
              <div class="stepper-label">${t("rack.depth")}</div>
              <div class="stepper">
                <button class="stepper-btn" @click=${this._removeDepth} ?disabled=${numDepth <= 1}>−</button>
                <span class="stepper-value">${numDepth}</span>
                <button class="stepper-btn" @click=${this._addDepth} ?disabled=${numDepth >= 6}>+</button>
              </div>
            </div>
          </div>

          <!-- Visual grid preview -->
          <div class="grid-preview">
            ${Array.from({ length: numRows }, (_, row) => {
              const isStorage = this._isStorageRow(row);
              const sr = this._getStorageRow(row);
              const typeIcon = sr?.type === "box" ? "📦" : "◇";
              return html`
                <div class="grid-preview-row ${isStorage ? "storage" : ""}">
                  <span class="grid-preview-label">${t("rack.row_short", { n: row + 1 })}</span>
                  ${isStorage
                    ? html`<div class="grid-preview-cell"></div><span class="grid-preview-storage-label">${typeIcon} ${sr?.name || t("location.storage")}</span>`
                    : Array.from({ length: Math.min(this._editRowWidth(row), 15) }, () =>
                        html`<div class="grid-preview-cell"></div>`
                      )}
                  ${!isStorage && this._editRowWidth(row) > 15
                    ? html`<span style="font-size:0.65em;color:var(--wc-text-secondary)">+${this._editRowWidth(row) - 15}</span>`
                    : nothing}
                </div>
              `;
            })}
          </div>

          <!-- Row list with type selectors -->
          <div class="row-list">
            ${Array.from({ length: numRows }, (_, row) => {
              const isStorage = this._isStorageRow(row);
              const sr = this._getStorageRow(row);
              const currentType = sr?.type || "slots";
              return html`
                <div class="row-entry ${isStorage ? "storage" : ""}">
                  <span class="row-num">${t("rack.row_short", { n: row + 1 })}</span>
                  <select
                    class="row-type-select"
                    @change=${(e: Event) => {
                      const val = (e.target as HTMLSelectElement).value;
                      this._setRowType(row, val as "slots" | StorageRowType);
                    }}
                    @click=${(e: Event) => e.stopPropagation()}
                  >
                    <option value="slots" ?selected=${!isStorage}>${t("rack.type_slots")}</option>
                    <option value="bulk" ?selected=${currentType === "bulk"}>${t("rack.type_bulk")}</option>
                    <option value="box" ?selected=${currentType === "box"}>${t("rack.type_box")}</option>
                  </select>
                  ${isStorage
                    ? html`
                        <input
                          type="text"
                          class="row-name-input"
                          .value=${sr?.name ?? ""}
                          @input=${(e: InputEvent) =>
                            this._updateStorageRowName(row, (e.target as HTMLInputElement).value)}
                          @click=${(e: Event) => e.stopPropagation()}
                          placeholder=${t("rack.zone_name_placeholder")}
                        />
                        ${sr?.type === "box"
                          ? html`
                              <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
                                <div class="row-cap-stepper">
                                  <button class="stepper-btn-sm" @click=${(e: Event) => { e.stopPropagation(); this._updateBoxCount(row, Math.max(1, (sr?.boxes || [12]).length - 1)); }}>−</button>
                                  <span class="stepper-val-sm">${(sr?.boxes || [12]).length}</span>
                                  <button class="stepper-btn-sm" @click=${(e: Event) => { e.stopPropagation(); this._updateBoxCount(row, Math.min(10, (sr?.boxes || [12]).length + 1)); }}>+</button>
                                </div>
                                ${(sr?.boxes || [12]).map((boxSize: number, bi: number) => html`
                                  <select
                                    class="row-cap-select"
                                    @change=${(e: Event) =>
                                      this._updateBoxSize(row, bi, parseInt((e.target as HTMLSelectElement).value))}
                                    @click=${(e: Event) => e.stopPropagation()}
                                  >
                                    ${BOX_SIZES.map((s) => html`<option value=${s} ?selected=${boxSize === s}>${t("rack.box_size", { n: s })}</option>`)}
                                  </select>
                                `)}
                                <span style="font-size:0.7em;color:var(--wc-text-secondary);">= ${sr?.capacity || 12}</span>
                              </div>
                            `
                          : html`
                              <div class="row-cap-stepper">
                                <button class="stepper-btn-sm" @click=${(e: Event) => { e.stopPropagation(); this._updateStorageRowCapacity(row, Math.max(1, (sr?.capacity || 20) - 1)); }}>−</button>
                                <span class="stepper-val-sm">${sr?.capacity || 20}</span>
                                <button class="stepper-btn-sm" @click=${(e: Event) => { e.stopPropagation(); this._updateStorageRowCapacity(row, Math.min(100, (sr?.capacity || 20) + 1)); }}>+</button>
                              </div>
                            `}
                      `
                    : html`
                        <div class="row-cap-stepper" title=${t("rack.row_slots_title")}>
                          <button class="stepper-btn-sm" ?disabled=${this._editRowWidth(row) <= 1}
                            @click=${(e: Event) => { e.stopPropagation(); this._setRowWidth(row, this._editRowWidth(row) - 1); }}>−</button>
                          <span class="stepper-val-sm">${this._editRowWidth(row)}</span>
                          <button class="stepper-btn-sm" ?disabled=${this._editRowWidth(row) >= numCols}
                            @click=${(e: Event) => { e.stopPropagation(); this._setRowWidth(row, this._editRowWidth(row) + 1); }}>+</button>
                        </div>
                        <span class="row-type-info">${numDepth > 1
                          ? tn("rack.row_slots_deep", this._editRowWidth(row), { depth: numDepth })
                          : tn("rack.row_slots", this._editRowWidth(row))}</span>
                      `}
                </div>
              `;
            })}
          </div>
          <!-- Use the Rows stepper above to add/remove rows -->
          <div class="stack-actions">
            <button class="btn btn-outline" @click=${this._stackRows}
              title=${t("rack.stacked_shelf_title")}>
              ${t("rack.stacked_shelf")}
            </button>
            <button class="btn btn-outline" @click=${this._flattenRows}
              ?disabled=${!this._normalizedRowCols().length}>
              ${t("rack.all_rows_full_width")}
            </button>
          </div>
        </div>

        ${displaced.length > 0
          ? html`
              <div class="warning-msg">
                ${withMarkup(tn("rack.displaced_warning", displaced.length), {
                  unassigned: html`<strong>${t("location.unassigned")}</strong>`,
                })}
                <div class="warning-list">
                  ${displaced.slice(0, 6).map(
                    (w) => html`<div>${w.name || t("rack.unnamed_wine")}</div>`
                  )}
                  ${displaced.length > 6
                    ? html`<div>${tn("rack.and_more", displaced.length - 6)}</div>`
                    : nothing}
                </div>
              </div>
            `
          : nothing}

        ${this._error
          ? html`<div class="error-msg" style="color:#ef5350;margin-top:8px">${this._error}</div>`
          : nothing}
      </div>

      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => (this._mode = "list")}>
          ${t("common.cancel")}
        </button>
        <button
          class="btn btn-primary"
          @click=${isEdit ? this._saveEdit : this._saveAdd}
          ?disabled=${this._loading}
        >
          ${this._loading ? t("common.saving") : t("common.save")}
        </button>
      </div>
    `;
  }

  private _renderDeleteConfirm() {
    if (!this._deleteCabinet) return nothing;
    const count = this._winesInCabinet(this._deleteCabinet.id);

    return html`
      <div class="dialog-body">
        <div class="delete-info">
          ${withMarkup(t("rack.delete_confirm"), {
            name: html`<strong>${t("rack.quoted_name", { name: this._deleteCabinet.name })}</strong>`,
          })}
          ${count > 0
            ? html`<br /><span class="delete-count"
                >${tn("rack.delete_unassigned", count)}</span
              >`
            : nothing}
        </div>
        ${this._error
          ? html`<div style="color:#ef5350;font-size:0.85em">${this._error}</div>`
          : nothing}
      </div>
      <div class="dialog-footer">
        <button class="btn btn-outline" @click=${() => (this._mode = "list")}>
          ${t("common.cancel")}
        </button>
        <button
          class="btn btn-primary"
          style="background:#c62828"
          @click=${this._confirmDelete}
          ?disabled=${this._loading}
        >
          ${this._loading ? t("rack.deleting") : t("common.delete")}
        </button>
      </div>
    `;
  }

  render() {
    if (!this.open) return nothing;

    const titles: Record<Mode, string> = {
      list: t("rack.title_list"),
      add: t("rack.title_add"),
      edit: t("rack.title_edit"),
      "delete-confirm": t("rack.title_delete"),
    };

    return html`
      <div class="dialog-overlay" @click=${this._close}>
        <div class="dialog" @click=${(e: Event) => e.stopPropagation()}>
          <div class="dialog-header">${titles[this._mode]}</div>
          ${this._mode === "list" ? this._renderList() : nothing}
          ${this._mode === "add" || this._mode === "edit"
            ? this._renderForm()
            : nothing}
          ${this._mode === "delete-confirm"
            ? this._renderDeleteConfirm()
            : nothing}
        </div>
      </div>
    `;
  }
}
