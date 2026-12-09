import { createContext, useContext, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { t } from "../../i18n";

type ToastType = "success" | "danger" | "info" | "warning";

interface Toast {
  id: number;
  group?: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  addToast: (message: string, type: ToastType, timeout?: number, group?: string) => void;
}

const ToastContext = createContext<ToastContextValue>({ addToast: () => {} });

export function useToastContext() {
  return useContext(ToastContext);
}

let globalNextId = 0;

const typeBorderColors: Record<ToastType, string> = {
  success: "border-l-success",
  danger: "border-l-danger",
  info: "border-l-info",
  warning: "border-l-warning",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: ToastType, timeout = 3000, group?: string) => {
    const id = globalNextId++;
    setToasts((prev) => [
      ...(group ? prev.filter((item) => item.group !== group) : prev),
      { id, message, type, group },
    ]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, timeout);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div
        className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2"
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-[3px] bg-bg-plate border border-border-control border-l-[3px] bevel-cap min-w-[260px] max-w-[360px] animate-[slideIn_0.16s_ease-out] ${typeBorderColors[toast.type]}`}
          >
            <span className="text-fg-primary text-[0.875rem] flex-1">{toast.message}</span>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="grid h-6 w-6 place-items-center rounded-[2px] text-fg-muted hover:bg-bg-rail hover:text-fg-primary transition-[background-color,color] duration-100 cursor-pointer"
              aria-label={t("common.close")}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
