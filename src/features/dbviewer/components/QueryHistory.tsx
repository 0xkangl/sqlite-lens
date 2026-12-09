import { useState, useRef, useEffect } from "react";
import { Clock, Trash2 } from "lucide-react";
import { t } from "../../../i18n";
import { listHistory, clearHistory, type HistoryEntry } from "../../../libs/dbviewer/history";

interface QueryHistoryProps {
  onPick: (sql: string) => void;
}

export function QueryHistory({ onPick }: QueryHistoryProps) {
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleOpen = () => {
    const next = !open;
    if (next) setEntries(listHistory());
    setOpen(next);
  };

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  function handleClear() {
    clearHistory();
    setEntries([]);
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={handleOpen}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex min-h-[1.875rem] items-center gap-1.5 rounded-[3px] border border-border-grid bg-bg-readout px-2.5 py-1 text-[0.8125rem] font-medium text-fg-secondary transition-[border-color,color,background-color] duration-100 hover:border-border-control hover:text-fg-primary cursor-pointer"
      >
        <Clock size={13} aria-hidden="true" />
        <span>{t("dbviewer.editor.history")}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-1 z-30 w-80 max-h-64 overflow-auto rounded-[4px] border border-border-control bg-bg-plate shadow-lg scrollbar-thin"
        >
          {entries.length === 0 ? (
            <p className="px-3 py-4 text-[0.8125rem] text-fg-muted text-center">
              {t("dbviewer.editor.noHistory")}
            </p>
          ) : (
            <>
              <div className="border-b border-border-grid bg-bg-rail px-3 py-1.5 flex items-center justify-between">
                <span className="font-mono text-[0.75rem] text-fg-muted">
                  {entries.length}
                </span>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1 text-[0.75rem] font-medium text-fg-secondary hover:text-danger transition-[color] duration-100 cursor-pointer"
                >
                  <Trash2 size={11} aria-hidden="true" />
                  {t("dbviewer.editor.clearHistory")}
                </button>
              </div>
              <ul className="divide-y divide-border-grid">
                {entries.map((e, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onPick(e.sql);
                        setOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-[0.8125rem] font-mono text-fg-secondary hover:bg-bg-readout hover:text-fg-primary transition-[background-color,color] duration-100 truncate cursor-pointer"
                      title={e.sql}
                    >
                      {e.sql.length > 80 ? `${e.sql.slice(0, 80)}…` : e.sql}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
