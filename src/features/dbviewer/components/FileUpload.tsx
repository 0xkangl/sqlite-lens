import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { Database, FolderOpen, Upload } from "lucide-react";
import { t } from "../../../i18n";
import { Button } from "../../../components/ui/button";
import { showToast } from "../../../libs/toast";
import { MAX_DB_BYTES, SAMPLE_DB_PATH } from "../../../libs/dbviewer/constants";

interface FileUploadProps {
  onFile: (buffer: ArrayBuffer, name: string) => void;
  disabled?: boolean;
}

const ACCEPT = ".db,.sqlite,.sqlite3";

export function FileUpload({ onFile, disabled }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [drag, setDrag] = useState<"idle" | "over" | "invalid">("idle");
  const dragCounter = useRef(0);

  function readFile(file: File) {
    if (file.size > MAX_DB_BYTES) {
      showToast(t("dbviewer.upload.tooLarge"), "danger", 3000);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const buf = reader.result;
      if (buf instanceof ArrayBuffer) onFile(buf, file.name);
    };
    reader.onerror = () =>
      showToast(reader.error?.message || t("dbviewer.upload.engineFailed"), "danger", 3000);
    reader.readAsArrayBuffer(file);
  }

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) readFile(f);
    e.target.value = "";
  }

  function isAcceptable(file: File): boolean {
    const lower = file.name.toLowerCase();
    return lower.endsWith(".db") || lower.endsWith(".sqlite") || lower.endsWith(".sqlite3");
  }

  function onDragEnter(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    dragCounter.current++;
    const item = e.dataTransfer.items?.[0];
    const ok = !item || item.kind === "file";
    setDrag(ok ? "over" : "invalid");
  }
  function onDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }
  function onDragLeave(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    dragCounter.current = Math.max(0, dragCounter.current - 1);
    if (dragCounter.current === 0) setDrag("idle");
  }
  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    dragCounter.current = 0;
    setDrag("idle");
    const f = e.dataTransfer.files?.[0];
    if (!f) return;
    if (!isAcceptable(f)) {
      showToast(t("dbviewer.upload.unsupported"), "danger", 2500);
      return;
    }
    readFile(f);
  }

  async function loadSample() {
    try {
      const res = await fetch(SAMPLE_DB_PATH);
      if (!res.ok) throw new Error(String(res.status));
      const buf = await res.arrayBuffer();
      onFile(buf, "sample.db");
    } catch {
      showToast(t("dbviewer.upload.engineFailed"), "danger", 3000);
    }
  }

  const wellStateClass =
    drag === "over"
      ? "border-signal-accent bg-signal-accent-dim"
      : drag === "invalid"
        ? "border-danger bg-danger/10"
        : "border-border-control hover:border-signal-accent";

  return (
    <section className="machined-frame">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-grid bg-bg-rail px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 shrink-0 bg-signal-accent" aria-hidden="true" />
          <span className="text-[0.8125rem] font-semibold text-fg-primary">
            {t("dbviewer.upload.railTitle")}
          </span>
        </div>
        <span className="font-mono text-[0.8125rem] text-fg-muted">
          {t("dbviewer.upload.railSpec")}
        </span>
      </div>

      <div className="bg-bg-plate p-4 sm:p-6">
        <div
          onDragEnter={onDragEnter}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          className={`buffer-well flex flex-col items-center justify-center gap-4 rounded-[3px] border border-dashed px-6 py-12 text-center transition-[border-color,background-color] duration-150 ${wellStateClass} ${disabled ? "opacity-60 pointer-events-none" : ""}`}
        >
          <div className="grid h-12 w-12 place-items-center rounded-[4px] border border-border-grid bg-bg-plate text-signal-accent bevel-cap">
            {drag === "over" ? (
              <Upload size={22} aria-hidden="true" />
            ) : (
              <Database size={22} aria-hidden="true" />
            )}
          </div>

          <div className="max-w-md space-y-1">
            <p className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
              {drag === "over" ? t("dbviewer.upload.releaseToLoad") : t("dbviewer.upload.drop")}
            </p>
            <p className="text-[0.875rem] text-fg-secondary">{t("dbviewer.upload.click")}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <Button
              variant="primary"
              size="md"
              onClick={() => !disabled && inputRef.current?.click()}
              disabled={disabled}
            >
              <FolderOpen size={15} aria-hidden="true" />
              {t("dbviewer.upload.chooseFile")}
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => void loadSample()}
              disabled={disabled}
            >
              {t("dbviewer.upload.tryDemo")}
            </Button>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept={ACCEPT}
            className="hidden"
            onChange={onChange}
          />
        </div>
      </div>
    </section>
  );
}
