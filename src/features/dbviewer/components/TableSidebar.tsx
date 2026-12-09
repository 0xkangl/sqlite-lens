import { useState } from "react";
import { ChevronDown, ChevronRight, ChevronUp, PanelLeftClose } from "lucide-react";
import { t } from "../../../i18n";
import type { SchemaItem, SchemaItemKind } from "../../../libs/dbviewer/types";
import { SchemaInspector } from "./SchemaInspector";

interface Props {
  items: SchemaItem[];
  onRunSelect: (sql: string) => void;
  width: number;
  onToggle?: () => void;
  collapsed?: boolean;
}

const SECTIONS: Array<{ kind: SchemaItemKind; key: "tables" | "views" | "indexes" | "triggers" }> =
  [
    { kind: "table", key: "tables" },
    { kind: "view", key: "views" },
    { kind: "index", key: "indexes" },
    { kind: "trigger", key: "triggers" },
  ];

export function TableSidebar({ items, onRunSelect, width, onToggle, collapsed }: Props) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    table: true,
    view: true,
    index: false,
    trigger: false,
  });
  const [openItem, setOpenItem] = useState<string | null>(null);

  const tableCount = items.filter((i) => i.kind === "table").length;

  if (collapsed) {
    return (
      <nav
        aria-label={t("dbviewer.sidebar.ariaLabel")}
        className="shrink-0 bg-bg-plate px-3 py-2 max-md:!w-full md:hidden"
      >
        <div className="flex items-center">
          <span className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-fg-secondary">
            {t("dbviewer.sidebar.tables")}
            <span className="font-mono text-fg-muted">({tableCount})</span>
          </span>
          {onToggle && (
            <button
              type="button"
              onClick={onToggle}
              className="ml-auto grid h-7 w-7 place-items-center rounded-[2px] text-fg-muted hover:bg-bg-rail hover:text-fg-primary transition-[background-color,color] duration-100 cursor-pointer"
              title={t("dbviewer.sidebar.expand")}
              aria-label={t("dbviewer.sidebar.expand")}
            >
              <ChevronDown size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </nav>
    );
  }

  return (
    <div style={{ width }} className="relative shrink-0 bg-bg-plate max-md:!w-full">
      <nav
        aria-label={t("dbviewer.sidebar.ariaLabel")}
        className="p-2 overflow-auto scrollbar-thin max-md:max-h-[45vh] md:absolute md:inset-0"
      >
        <div className="space-y-1">
        {SECTIONS.map(({ kind, key }) => {
          const sub = items.filter((i) => i.kind === kind);
          const open = openSections[kind];
          return (
            <div key={kind}>
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => setOpenSections((s) => ({ ...s, [kind]: !s[kind] }))}
                  className={`flex items-center gap-1.5 rounded-[2px] px-1.5 py-1 text-[0.8125rem] font-semibold text-fg-muted hover:bg-bg-rail hover:text-fg-primary transition-[background-color,color] duration-100 cursor-pointer ${kind === "table" && onToggle ? "flex-1" : "w-full"}`}
                  aria-expanded={open}
                >
                  {open ? (
                    <ChevronDown size={13} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={13} aria-hidden="true" />
                  )}
                  <span>{t(`dbviewer.sidebar.${key}`)}</span>
                  <span className="ml-auto font-mono text-[0.75rem] text-fg-muted">
                    {sub.length}
                  </span>
                </button>
                {kind === "table" && onToggle && (
                  <button
                    type="button"
                    onClick={onToggle}
                    className="ml-1 grid h-7 w-7 place-items-center rounded-[2px] text-fg-muted hover:bg-bg-rail hover:text-fg-primary transition-[background-color,color] duration-100 cursor-pointer"
                    title={t("dbviewer.sidebar.collapse")}
                    aria-label={t("dbviewer.sidebar.collapse")}
                  >
                    <ChevronUp size={14} className="md:hidden" aria-hidden="true" />
                    <PanelLeftClose size={14} className="hidden md:block" aria-hidden="true" />
                  </button>
                )}
              </div>
              {open && (
                <ul role="tree" className="mt-1 space-y-0.5 pl-1">
                  {sub.map((it) => {
                    const id = `${it.kind}:${it.name}`;
                    const expanded = openItem === id;
                    return (
                      <li
                        key={id}
                        role="treeitem"
                        aria-selected={expanded}
                        aria-expanded={expanded}
                      >
                        <button
                          type="button"
                          onDoubleClick={() => {
                            if (it.kind === "table" || it.kind === "view") {
                              onRunSelect(
                                `SELECT * FROM "${it.name.replace(/"/g, '""')}" LIMIT 100;`,
                              );
                            }
                          }}
                          onClick={() => setOpenItem(expanded ? null : id)}
                          className={`flex w-full items-center gap-1.5 border-l-2 px-2 py-1 text-left font-mono text-[0.8125rem] transition-[background-color,border-color,color] duration-100 cursor-pointer ${
                            expanded
                              ? "border-l-signal-accent bg-bg-readout font-semibold text-fg-primary"
                              : "border-l-transparent text-fg-secondary hover:bg-bg-rail hover:text-fg-primary"
                          }`}
                        >
                          {expanded ? (
                            <ChevronDown size={12} className="shrink-0" aria-hidden="true" />
                          ) : (
                            <ChevronRight size={12} className="shrink-0" aria-hidden="true" />
                          )}
                          <span className="truncate">{it.name}</span>
                        </button>
                        {expanded && <SchemaInspector item={it} onRunSelect={onRunSelect} />}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
        </div>
      </nav>
    </div>
  );
}
