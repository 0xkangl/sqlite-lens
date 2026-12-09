import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { t } from "../../../i18n";
import { CopyButton } from "../../../components/ui/copy-btn";

interface LongTextModalProps {
  text: string;
  open: boolean;
  onClose: () => void;
}

export function LongTextModal({ text, open, onClose }: LongTextModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      className="instrument-dialog"
    >
      <div className="flex items-center justify-between border-b border-border-grid bg-bg-rail px-4 py-2.5">
        <h2 id={titleId} className="text-[0.875rem] font-semibold text-fg-primary">
          {t("dbviewer.cell.fullTextTitle")}
        </h2>
        <div className="flex items-center gap-1.5">
          <CopyButton getContent={() => text} />
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="grid h-7 w-7 place-items-center rounded-[2px] border border-transparent text-fg-secondary transition-[background-color,border-color,color] duration-100 hover:border-border-grid hover:bg-bg-plate hover:text-fg-primary cursor-pointer"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="buffer-well max-h-[70dvh] overflow-auto p-4 scrollbar-thin">
        <pre className="whitespace-pre-wrap break-words font-mono text-[0.8125rem] text-fg-primary leading-relaxed">
          {text}
        </pre>
      </div>
    </dialog>
  );
}
