import { X } from "lucide-react";
import { t } from "../../../i18n";
import { Button } from "../../../components/ui/button";
import type { DbInfo, SchemaItem } from "../../../libs/dbviewer/types";

function humanSize(bytes: number): string {
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${n < 10 ? n.toFixed(1) : Math.round(n)} ${units[i]}`;
}

interface Props {
  info: DbInfo;
  schema: SchemaItem[];
  onClose: () => void;
}

export function DatabaseInfoBar({ info, schema, onClose }: Props) {
  const tableCount = schema.filter((item) => item.kind === "table").length;
  const viewCount = schema.filter((item) => item.kind === "view").length;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-grid bg-bg-rail px-3 py-2">
      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-2 min-w-0">
          <span className="inline-block h-1.5 w-1.5 shrink-0 bg-signal-accent" aria-hidden="true" />
          <span className="truncate font-mono text-[0.875rem] font-semibold text-fg-primary">
            {info.name}
          </span>
        </span>
        <span className="font-mono text-[0.8125rem] text-fg-muted">
          {humanSize(info.sizeBytes)} · {t("dbviewer.info.tablesCount", { count: tableCount })}
          {viewCount > 0 ? ` · ${t("dbviewer.info.viewsCount", { count: viewCount })}` : ""}
        </span>
      </div>

      <Button
        variant="danger"
        size="sm"
        onClick={onClose}
        aria-label={t("dbviewer.info.close")}
      >
        <X size={14} aria-hidden="true" />
        {t("dbviewer.info.close")}
      </Button>
    </div>
  );
}
