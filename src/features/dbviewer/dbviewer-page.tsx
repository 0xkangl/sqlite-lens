import { useState, useRef, useCallback } from "react";
import { t } from "../../i18n";
import { showToast } from "../../libs/toast";
import { useDatabase } from "../../libs/dbviewer/engine";
import type { ExecResult, RowsPayload } from "../../libs/dbviewer/types";
import { PAGE_SIZE } from "../../libs/dbviewer/constants";
import { FileUpload } from "./components/FileUpload";
import { DatabaseInfoBar } from "./components/DatabaseInfoBar";
import { TableSidebar } from "./components/TableSidebar";
import { SqlEditor } from "./components/SqlEditor";
import { ResultTable } from "./components/ResultTable";
import { StatusOverlay } from "./components/StatusOverlay";
import { LongTextModal } from "./components/LongTextModal";
import { Accordion } from "../../components/ui/accordion";

const DEFAULT_SIDEBAR_WIDTH = 256;
const COLLAPSE_THRESHOLD = 80;

function DescriptionSection() {
  const useCases = ([1, 2, 3] as const).map((n) => ({
    title: t(`dbviewer.descriptions.useCasesDesc${n}`),
    body: t(`dbviewer.descriptions.useCasesP${n}`),
  }));

  const steps = ([1, 2, 3] as const).map((n) => ({
    title: t(`dbviewer.descriptions.step${n}Title`),
    text: t(`dbviewer.descriptions.step${n}Text`),
  }));

  const faqItems = ([1, 2, 3, 4, 5] as const).map((n) => ({
    title: t(`dbviewer.descriptions.faq${n}Q`),
    content: <p>{t(`dbviewer.descriptions.faq${n}A`)}</p>,
  }));

  return (
    <section
      id="description"
      className="deferred-section mt-8 border-t border-border-grid pt-6"
    >
      <div className="space-y-6">
        <p className="border-l-2 border-signal-accent pl-3.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
          {t("dbviewer.descriptions.aeoDefinition")}
        </p>

        <div>
          <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
            {t("dbviewer.descriptions.whatIsTitle")}
          </h2>
          <div className="mt-2 space-y-2 text-[0.9375rem] leading-relaxed text-fg-secondary">
            <p>{t("dbviewer.descriptions.whatIsP1")}</p>
            <p>{t("dbviewer.descriptions.whatIsP2")}</p>
          </div>
        </div>

        <div>
          <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
            {t("dbviewer.descriptions.useCasesTitle")}
          </h2>
          <div className="mt-2 space-y-3 text-[0.9375rem] leading-relaxed text-fg-secondary">
            {useCases.map((item, idx) => (
              <div key={idx}>
                <p className="font-medium text-fg-primary">{item.title}</p>
                <p className="mt-0.5">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
            {t("dbviewer.descriptions.stepsTitle")}
          </h2>
          <ol className="mt-2.5 space-y-2.5">
            {steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border border-border-grid bg-bg-plate font-mono text-[0.8125rem] font-semibold text-fg-primary">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[0.9375rem] font-medium text-fg-primary">{step.title}</p>
                  <p className="mt-0.5 text-[0.9375rem] leading-relaxed text-fg-secondary">
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="pt-2">
          <h2 className="mb-3 text-[1rem] font-semibold tracking-[-0.015em] text-fg-primary">
            {t("common.descriptions.faqTitle")}
          </h2>
          <Accordion items={faqItems} />
        </div>
      </div>
    </section>
  );
}

export default function DbViewerPage() {
  const db = useDatabase();

  const [execResult, setExecResult] = useState<ExecResult | null>(null);
  const [longText, setLongText] = useState<string | null>(null);
  const [sidebarWidth, setSidebarWidth] = useState(DEFAULT_SIDEBAR_WIDTH);
  const prevWidthRef = useRef(DEFAULT_SIDEBAR_WIDTH);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const sidebarCollapsed = sidebarWidth < COLLAPSE_THRESHOLD;

  const isOpen = db.status === "open";
  const isRunning = db.status === "running";
  const isInitializing = db.status === "initializing" || db.status === "opening";
  const hasError = db.status === "error";

  const toggleSidebar = useCallback(() => {
    if (sidebarCollapsed) {
      setSidebarWidth(prevWidthRef.current);
    } else {
      prevWidthRef.current = sidebarWidth;
      setSidebarWidth(0);
    }
  }, [sidebarCollapsed, sidebarWidth]);

  const handleResizeStart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const startX = e.clientX;
      const startWidth = sidebarWidth;
      const container = containerRef.current;

      function onMouseMove(ev: MouseEvent) {
        const delta = ev.clientX - startX;
        let next = startWidth + delta;
        const maxW = container ? container.offsetWidth / 2 : 600;
        if (next < 0) next = 0;
        if (next > maxW) next = maxW;
        setSidebarWidth(next);
      }
      function onMouseUp() {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
        document.body.style.cursor = "";
        document.body.style.userSelect = "";
      }
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    },
    [sidebarWidth],
  );

  async function handleFile(buffer: ArrayBuffer, name: string) {
    try {
      await db.open(buffer, name);
      setExecResult(null);
    } catch (e) {
      showToast(e instanceof Error ? e.message : t("common.genericError"), "danger", 4000);
    }
  }

  async function handleRun(sql: string) {
    try {
      const result = await db.exec(sql, PAGE_SIZE);
      setExecResult(result);
    } catch (e) {
      showToast(e instanceof Error ? e.message : t("common.genericError"), "danger", 4000);
    }
  }

  async function handleLoadMore(cursorId: string): Promise<RowsPayload> {
    return db.fetchMore(cursorId, PAGE_SIZE);
  }

  async function handleAbort() {
    await db.abort();
    setExecResult(null);
    showToast(t("dbviewer.result.aborted"), "info", 2000);
  }

  async function handleClose() {
    await db.close();
    setExecResult(null);
  }

  function handleRunSelect(sql: string) {
    void handleRun(sql);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4">
      <header className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <h1 className="text-[1.375rem] font-semibold leading-tight tracking-[-0.025em] text-fg-primary">
            {t("site.title")}
          </h1>
          <p className="text-[0.875rem] text-fg-secondary">{t("site.summary")}</p>
        </div>
        <p className="font-mono text-[0.8125rem] text-fg-muted">{t("site.trustSpec")}</p>
      </header>

      {(db.status === "idle" || db.status === "ready" || hasError) && (
        <FileUpload onFile={handleFile} disabled={isInitializing} />
      )}

      {isInitializing && (
        <div className="machined-frame">
          <StatusOverlay variant="initializing" />
        </div>
      )}

      {hasError && db.lastError && <StatusOverlay variant="error" errorMessage={db.lastError} />}

      {(isOpen || isRunning) && db.dbInfo && (
        <div className="machined-frame">
          <DatabaseInfoBar
            info={db.dbInfo}
            schema={db.schema}
            onClose={() => void handleClose()}
          />

          <div
            ref={containerRef}
            className="flex flex-col gap-px bg-border-grid md:flex-row"
          >
            <TableSidebar
              items={db.schema}
              onRunSelect={handleRunSelect}
              width={sidebarWidth}
              onToggle={toggleSidebar}
              collapsed={sidebarCollapsed}
            />
            {!sidebarCollapsed && (
              // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- resize handle (mouse only)
              <div
                onMouseDown={handleResizeStart}
                className="hidden md:flex w-1.5 shrink-0 cursor-col-resize items-center justify-center bg-bg-plate hover:bg-signal-accent-dim transition-[background-color] duration-100"
              >
                <div className="h-8 w-0.5 rounded-full bg-border-control" />
              </div>
            )}

            <div className="flex-1 min-w-0 flex flex-col gap-px bg-border-grid">
              <SqlEditor
                schema={db.schema}
                isRunning={isRunning}
                onRun={(sql) => void handleRun(sql)}
                onAbort={() => void handleAbort()}
                sidebarCollapsed={sidebarCollapsed}
                onToggleSidebar={toggleSidebar}
                fillHeight={!isRunning && !execResult}
              />

              {isRunning && (
                <StatusOverlay variant="running" onAbort={() => void handleAbort()} />
              )}

              {execResult && !isRunning && (
                <ResultTable
                  execResult={execResult}
                  onLoadMore={handleLoadMore}
                  onExpandLong={setLongText}
                />
              )}
            </div>
          </div>
        </div>
      )}

      <LongTextModal
        text={longText ?? ""}
        open={longText !== null}
        onClose={() => setLongText(null)}
      />
      <DescriptionSection />
    </div>
  );
}
