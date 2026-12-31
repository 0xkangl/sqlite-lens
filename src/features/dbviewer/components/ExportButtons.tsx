import { useId, useState } from "react";
import { Download } from "lucide-react";
import { t } from "../../../i18n";
import { Button } from "../../../components/ui/button";
import type { CellValue, ColumnMeta } from "../../../libs/dbviewer/types";
import { findDuplicateColumnNames, toCsv, toJson } from "../../../libs/dbviewer/export";

interface ExportButtonsProps {
  columns: ColumnMeta[];
  rows: CellValue[][];
  done: boolean;
  onLoadAll: () => void;
}

function downloadBlob(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ExportButtons({ columns, rows, done, onLoadAll }: ExportButtonsProps) {
  const warningId = useId();
  const [confirming, setConfirming] = useState(false);
  const [exported, setExported] = useState<"csv" | "json" | null>(null);
  const nextStep = exported && (
    <span role="status">
      <a
        href={`https://omnikit.run/${exported}`}
        rel="noreferrer"
        target="_blank"
        className="text-signal-accent hover:underline"
      >
        {t(`products.${exported}`)} ↗
      </a>
    </span>
  );

  function doExport(format: "csv" | "json") {
    const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    if (format === "csv") {
      downloadBlob(toCsv(columns, rows), `data-result-${ts}.csv`, "text/csv;charset=utf-8");
    } else {
      downloadBlob(toJson(columns, rows), `data-result-${ts}.json`, "application/json");
    }
    setExported(format);
    setConfirming(false);
  }

  if (!done && !confirming) {
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {nextStep}
        <Button size="sm" variant="secondary" onClick={() => setConfirming(true)}>
          <Download size={13} aria-hidden="true" />
          {t("dbviewer.result.exportCsv")}
        </Button>
      </div>
    );
  }

  if (!done && confirming) {
    return (
      <div className="flex flex-wrap items-center gap-2 rounded-[3px] border border-warning/40 bg-bg-readout px-2.5 py-1.5 text-[0.8125rem] text-fg-secondary">
        <span>{t("dbviewer.result.exportConfirm", { loaded: rows.length })}</span>
        <Button size="sm" variant="outline" onClick={() => doExport("csv")}>
          {t("dbviewer.result.exportLoaded")}
        </Button>
        <Button
          size="sm"
          variant="outline-cyan"
          onClick={() => {
            setConfirming(false);
            onLoadAll();
          }}
        >
          {t("dbviewer.result.exportLoadAll")}
        </Button>
      </div>
    );
  }

  const duplicates = findDuplicateColumnNames(columns);
  const jsonDisabled = duplicates.length > 0;

  return (
    <div className="flex flex-wrap items-center justify-end gap-1.5">
      {nextStep}
      <Button size="sm" variant="secondary" onClick={() => doExport("csv")}>
        <Download size={13} aria-hidden="true" />
        {t("dbviewer.result.exportCsv")}
      </Button>
      <Button
        size="sm"
        variant="secondary"
        disabled={jsonDisabled}
        aria-describedby={jsonDisabled ? warningId : undefined}
        onClick={() => doExport("json")}
      >
        <Download size={13} aria-hidden="true" />
        {t("dbviewer.result.exportJson")}
      </Button>
      {jsonDisabled && (
        <span
          id={warningId}
          role="status"
          className="basis-full text-right whitespace-pre-wrap wrap-anywhere text-warning"
        >
          {t("dbviewer.result.duplicateColumns", {
            names: duplicates.map((name) => JSON.stringify(name)).join(", "),
          })}
        </span>
      )}
    </div>
  );
}
