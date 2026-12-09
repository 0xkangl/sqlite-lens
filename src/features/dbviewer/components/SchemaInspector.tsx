import { useEffect, useState } from "react";
import { t } from "../../../i18n";
import type { SchemaItem, TableSchema } from "../../../libs/dbviewer/types";
import { getEngine } from "../../../libs/dbviewer/engine";

interface Props {
  item: SchemaItem;
  onRunSelect?: (sql: string) => void;
}

export function SchemaInspector({ item, onRunSelect }: Props) {
  const [schema, setSchema] = useState<TableSchema | null>(null);
  const [rowCount, setRowCount] = useState<string | null>(null);

  useEffect(() => {
    if (item.kind !== "table" && item.kind !== "view") return;
    let cancelled = false;
    void (async () => {
      const eng = getEngine();
      const s = await eng.tableSchema(item.name);
      if (!cancelled) setSchema(s);
      const c = await eng.rowCount(item.name);
      if (!cancelled) setRowCount(typeof c === "bigint" ? c.toString() : String(c));
    })();
    return () => {
      cancelled = true;
    };
  }, [item.kind, item.name]);

  if (item.kind === "trigger" || item.kind === "index") {
    return (
      <div className="my-1.5 ml-2 rounded-[3px] border border-border-grid bg-bg-readout p-2.5 text-[0.75rem]">
        <pre className="whitespace-pre-wrap break-words font-mono text-fg-secondary">
          {item.sql ?? "—"}
        </pre>
      </div>
    );
  }

  if (!schema) {
    return (
      <div className="my-1.5 ml-2 px-2 text-[0.75rem] text-fg-muted">
        {t("dbviewer.schema.rowCountLoading")}
      </div>
    );
  }

  return (
    <div className="my-1.5 ml-2 rounded-[3px] border border-border-grid bg-bg-readout">
      <div className="flex items-center justify-between border-b border-border-grid bg-bg-plate px-2.5 py-1.5">
        <span className="font-mono text-[0.75rem] text-fg-muted">
          {rowCount === null
            ? t("dbviewer.schema.rowCountLoading")
            : t("dbviewer.schema.rowCount", { count: rowCount })}
        </span>
        {onRunSelect && (
          <button
            type="button"
            onClick={() =>
              onRunSelect(`SELECT * FROM "${item.name.replace(/"/g, '""')}" LIMIT 100;`)
            }
            className="font-mono text-[0.75rem] font-semibold text-signal-accent hover:underline cursor-pointer"
          >
            {t("dbviewer.schema.preview")}
          </button>
        )}
      </div>

      <div className="px-2.5 py-2 overflow-x-auto">
        <table className="w-full text-[0.75rem]">
          <thead>
            <tr className="text-fg-muted border-b border-border-grid">
              <th className="pb-1 pr-2 text-left font-medium">{t("dbviewer.schema.name")}</th>
              <th className="pb-1 pr-2 text-left font-medium">{t("dbviewer.schema.type")}</th>
              <th className="pb-1 pr-2 text-left font-medium">{t("dbviewer.schema.nullable")}</th>
              <th className="pb-1 pr-2 text-left font-medium">{t("dbviewer.schema.default")}</th>
              <th className="pb-1 text-left font-medium">{t("dbviewer.schema.pk")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-grid/60">
            {schema.columns.map((c) => (
              <tr key={c.name} className="text-fg-secondary">
                <td className="pr-2 py-1 font-mono text-fg-primary">{c.name}</td>
                <td className="pr-2 py-1 font-mono">{c.type || "—"}</td>
                <td className="pr-2 py-1 font-mono">{c.notnull ? "NO" : "YES"}</td>
                <td className="pr-2 py-1 font-mono truncate max-w-[6rem]">
                  {c.dflt_value ?? "—"}
                </td>
                <td className="py-1 font-mono text-signal-accent font-semibold">
                  {c.pk > 0 ? "PK" : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {schema.foreignKeys.length > 0 && (
          <div className="mt-2.5 border-t border-border-grid pt-2">
            <p className="text-fg-muted text-[0.75rem] font-medium mb-1">
              {t("dbviewer.schema.foreignKeys")}
            </p>
            <ul className="text-[0.75rem] text-fg-secondary space-y-0.5">
              {schema.foreignKeys.map((fk) => (
                <li key={`${fk.id}-${fk.seq}`} className="font-mono">
                  {fk.from} &rarr; {fk.to_table}.{fk.to_column}
                  {fk.on_delete && fk.on_delete !== "NO ACTION" ? ` (DEL ${fk.on_delete})` : ""}
                </li>
              ))}
            </ul>
          </div>
        )}

        {schema.indexes.length > 0 && (
          <div className="mt-2.5 border-t border-border-grid pt-2">
            <p className="text-fg-muted text-[0.75rem] font-medium mb-1">
              {t("dbviewer.schema.indexes")}
            </p>
            <ul className="text-[0.75rem] text-fg-secondary space-y-0.5">
              {schema.indexes.map((i) => (
                <li key={i.name} className="font-mono">
                  {i.unique ? "UNIQUE " : ""}
                  {i.name} ({i.columns.join(", ")})
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
