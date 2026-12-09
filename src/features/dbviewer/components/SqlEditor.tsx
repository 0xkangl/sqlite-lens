import { useEffect, useRef, useState } from "react";
import { Play, Square, FileText, Minimize2, Trash2, PanelLeftOpen } from "lucide-react";
import {
  EditorView,
  lineNumbers,
  keymap,
  highlightActiveLine,
  drawSelection,
} from "@codemirror/view";
import { EditorState, Compartment } from "@codemirror/state";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { sql, SQLite } from "@codemirror/lang-sql";
import { autocompletion, closeBrackets, completionKeymap } from "@codemirror/autocomplete";
import { linter } from "@codemirror/lint";
import { t } from "../../../i18n";
import { Button } from "../../../components/ui/button";
import { useTheme } from "../../../libs/theme";
import { lightTheme, darkTheme } from "../../../libs/dbviewer/codemirror-theme";
import { formatSql, compressSql } from "../../../libs/dbviewer/format";
import { createSqlLintSource } from "../../../libs/dbviewer/sql-linter";
import {
  buildSchemaIndex,
  makeCompletionSource,
  type SchemaIndex,
} from "../../../libs/dbviewer/autocomplete";
import type { SchemaItem, TableSchema } from "../../../libs/dbviewer/types";
import { getEngine } from "../../../libs/dbviewer/engine";
import { QueryHistory } from "./QueryHistory";

interface Props {
  schema: SchemaItem[];
  isRunning: boolean;
  onRun: (sql: string) => void;
  onAbort: () => void;
  initialSql?: string;
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
  fillHeight?: boolean;
}

export function SqlEditor({
  schema,
  isRunning,
  onRun,
  onAbort,
  initialSql,
  sidebarCollapsed,
  onToggleSidebar,
  fillHeight = false,
}: Props) {
  const { theme } = useTheme();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [themeCompartment] = useState(() => new Compartment());
  const [completionCompartment] = useState(() => new Compartment());
  const indexRef = useRef<SchemaIndex | null>(null);
  const isRunningRef = useRef(isRunning);
  const onRunRef = useRef(onRun);
  const onAbortRef = useRef(onAbort);

  useEffect(() => {
    isRunningRef.current = isRunning;
    onRunRef.current = onRun;
    onAbortRef.current = onAbort;
  });

  useEffect(() => {
    if (!hostRef.current || viewRef.current) return;
    const themeExt = theme === "dark" ? darkTheme : lightTheme;
    const completion = autocompletion({
      override: [makeCompletionSource(() => indexRef.current)],
    });
    const state = EditorState.create({
      doc: initialSql ?? "",
      extensions: [
        lineNumbers(),
        history(),
        highlightActiveLine(),
        drawSelection(),
        closeBrackets(),
        sql({ dialect: SQLite, upperCaseKeywords: true }),
        linter(createSqlLintSource(), { delay: 500 }),
        themeCompartment.of(themeExt),
        completionCompartment.of(completion),
        keymap.of([
          ...defaultKeymap,
          ...historyKeymap,
          ...completionKeymap,
          indentWithTab,
          {
            key: "Mod-Enter",
            run: (v) => {
              const sel = v.state.selection.main;
              const text =
                sel.from !== sel.to
                  ? v.state.sliceDoc(sel.from, sel.to).trim()
                  : v.state.doc.toString().trim();
              if (text) onRunRef.current(text);
              return true;
            },
          },
          {
            key: "Escape",
            run: () => {
              if (!isRunningRef.current) return false;
              onAbortRef.current();
              return true;
            },
          },
        ]),
      ],
    });
    viewRef.current = new EditorView({ state, parent: hostRef.current });
    return () => {
      viewRef.current?.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const v = viewRef.current;
    if (!v) return;
    v.dispatch({
      effects: themeCompartment.reconfigure(theme === "dark" ? darkTheme : lightTheme),
    });
  }, [theme, themeCompartment]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const perTable: Record<string, TableSchema> = {};
      for (const it of schema) {
        if (it.kind === "table" || it.kind === "view") {
          try {
            perTable[it.name] = await getEngine().tableSchema(it.name);
          } catch {}
        }
      }
      if (cancelled) return;
      indexRef.current = buildSchemaIndex(schema, perTable);
    })();
    return () => {
      cancelled = true;
    };
  }, [schema]);

  function getValue(): string {
    return viewRef.current?.state.doc.toString() ?? "";
  }
  function setValue(text: string) {
    const v = viewRef.current;
    if (!v) return;
    v.dispatch({ changes: { from: 0, to: v.state.doc.length, insert: text } });
  }

  function getSelectionOrAll(): string {
    const v = viewRef.current;
    if (!v) return "";
    const sel = v.state.selection.main;
    if (sel.from !== sel.to) return v.state.sliceDoc(sel.from, sel.to).trim();
    return v.state.doc.toString().trim();
  }

  function onClickRun() {
    const text = getSelectionOrAll();
    if (text) onRun(text);
  }
  function onClickFormat() {
    const text = getValue();
    if (!text.trim()) return;
    setValue(formatSql(text));
  }
  function onClickMinify() {
    const text = getValue();
    if (!text.trim()) return;
    setValue(compressSql(text));
  }
  function onClickClear() {
    setValue("");
  }
  function onPickHistory(sqlText: string) {
    const v = viewRef.current;
    if (!v) return;
    const prev = v.state.doc.toString();
    const separator = prev && !prev.endsWith("\n") ? "\n" : "";
    v.dispatch({
      changes: { from: v.state.doc.length, insert: separator + sqlText },
    });
  }

  return (
    <section
      aria-label={t("dbviewer.editor.title")}
      className={`flex flex-col bg-bg-plate ${fillHeight ? "flex-1" : ""}`}
    >
      <div className="flex flex-wrap items-center gap-1.5 border-b border-border-grid bg-bg-plate px-3 py-2">
        {sidebarCollapsed && onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            className="hidden md:grid h-7 w-7 place-items-center rounded-[2px] border border-transparent text-fg-secondary hover:border-border-grid hover:bg-bg-rail hover:text-fg-primary transition-[background-color,border-color,color] duration-100 cursor-pointer"
            title={t("dbviewer.sidebar.expand")}
            aria-label={t("dbviewer.sidebar.expand")}
          >
            <PanelLeftOpen size={15} aria-hidden="true" />
          </button>
        )}
        <Button onClick={onClickRun} size="sm" variant="primary" disabled={isRunning}>
          <Play size={13} aria-hidden="true" />
          <span>{t("dbviewer.editor.run")}</span>
          <kbd aria-hidden="true" className="keycap hidden sm:inline-flex">
            ⌘↵
          </kbd>
        </Button>
        {isRunning && (
          <Button onClick={onAbort} size="sm" variant="danger">
            <Square size={13} aria-hidden="true" />
            {t("dbviewer.editor.stop")}
          </Button>
        )}
        <Button onClick={onClickFormat} size="sm" variant="ghost">
          <FileText size={13} aria-hidden="true" />
          {t("dbviewer.editor.format")}
        </Button>
        <Button onClick={onClickMinify} size="sm" variant="ghost">
          <Minimize2 size={13} aria-hidden="true" />
          {t("dbviewer.editor.minify")}
        </Button>
        <Button onClick={onClickClear} size="sm" variant="ghost">
          <Trash2 size={13} aria-hidden="true" />
          {t("dbviewer.editor.clear")}
        </Button>
        <div className="ml-auto">
          <QueryHistory onPick={onPickHistory} />
        </div>
      </div>
      <div
        ref={hostRef}
        className={`buffer-well overflow-auto ${fillHeight ? "min-h-[20rem] flex-1" : "min-h-[11rem] max-h-[38vh]"}`}
      />
    </section>
  );
}
