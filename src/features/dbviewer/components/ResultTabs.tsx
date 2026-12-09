import { t } from "../../../i18n";
import { Badge } from "../../../components/ui/badge";
import type { ExecResult } from "../../../libs/dbviewer/types";

export interface TabData {
  index: number;
  sql: string;
  kind: "ok" | "error" | "rejected";
  message?: string;
}

export function tabsFromResult(result: ExecResult): TabData[] {
  return result.results.map((r) => ({
    index: r.statementIndex,
    sql: r.sql,
    kind: r.kind,
    message: r.kind === "error" ? r.message : r.kind === "rejected" ? r.reason : undefined,
  }));
}

interface ResultTabsProps {
  result: ExecResult;
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function ResultTabs({ result, activeIndex, onSelect }: ResultTabsProps) {
  const tabs = tabsFromResult(result);

  if (tabs.length <= 1) return null;

  return (
    <div
      role="tablist"
      className="flex overflow-x-auto border-b border-border-grid bg-bg-plate scrollbar-none"
    >
      {tabs.map((tab) => {
        const isActive = tab.index === activeIndex;
        const isBad = tab.kind === "error" || tab.kind === "rejected";
        return (
          <button
            key={tab.index}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`result-panel-${tab.index}`}
            onClick={() => onSelect(tab.index)}
            className={`flex items-center gap-1.5 whitespace-nowrap border-r border-border-grid border-t-2 px-3 py-2 text-[0.8125rem] transition-[background-color,color] duration-100 cursor-pointer ${
              isActive
                ? isBad
                  ? "border-t-danger bg-bg-readout font-semibold text-danger"
                  : "border-t-signal-accent bg-bg-readout font-semibold text-fg-primary"
                : "border-t-transparent font-medium text-fg-secondary hover:bg-bg-readout hover:text-fg-primary"
            }`}
          >
            <span>{t("dbviewer.result.tabName", { n: tab.index + 1 })}</span>
            {isBad && <Badge variant="danger">!</Badge>}
          </button>
        );
      })}
    </div>
  );
}
