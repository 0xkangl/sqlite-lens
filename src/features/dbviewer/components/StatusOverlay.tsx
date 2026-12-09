import { Loader2, Square } from "lucide-react";
import { t } from "../../../i18n";
import { Button } from "../../../components/ui/button";

interface StatusOverlayProps {
  variant: "initializing" | "running" | "error";
  errorMessage?: string;
  onAbort?: () => void;
}

export function StatusOverlay({ variant, errorMessage, onAbort }: StatusOverlayProps) {
  if (variant === "error") {
    return (
      <div className="machined-frame mt-3">
        <div className="bg-bg-readout px-4 py-6 text-center">
          <p className="text-[0.875rem] font-medium text-danger">
            {errorMessage ?? t("dbviewer.upload.engineFailed")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-3 bg-bg-readout py-12">
      <Loader2 size={22} className="animate-spin text-signal-accent" aria-hidden="true" />
      <p className="font-mono text-[0.875rem] text-fg-secondary">
        {variant === "initializing"
          ? t("dbviewer.upload.initializing")
          : t("dbviewer.result.running")}
      </p>
      {variant === "running" && onAbort && (
        <Button size="sm" variant="danger" onClick={onAbort}>
          <Square size={13} aria-hidden="true" />
          {t("dbviewer.editor.stop")}
        </Button>
      )}
    </div>
  );
}
