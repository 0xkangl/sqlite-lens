import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { t } from "../../i18n";
import { showToast } from "../../libs/toast";
import { Button } from "./button";

interface CopyButtonProps {
  getContent: () => string;
  className?: string;
  toast?: boolean;
  timeout?: number;
  alwaysShow?: boolean;
  label?: string;
}

export function CopyButton({
  getContent,
  className = "",
  toast = true,
  timeout = 2400,
  alwaysShow = false,
  label,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const content = getContent();

  if (!alwaysShow && !content) return null;

  const disabled = alwaysShow && !content;

  async function handleCopy() {
    if (disabled) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), timeout);
      if (toast) {
        showToast(t("common.copied"), "success", timeout);
      }
    } catch {
      if (toast) {
        showToast(t("common.genericError"), "danger", timeout);
      }
    }
  }

  const icon = copied ? (
    <Check size={14} className="text-success" aria-hidden="true" />
  ) : (
    <Copy size={14} aria-hidden="true" />
  );

  if (label) {
    return (
      <Button
        variant="secondary"
        size="sm"
        onClick={() => void handleCopy()}
        disabled={disabled}
        className={className}
      >
        {icon}
        {label}
      </Button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      disabled={disabled}
      className={`inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-transparent text-fg-secondary transition-[background-color,border-color,color] duration-100 hover:border-border-grid hover:bg-bg-rail hover:text-fg-primary cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${className}`}
      title={t("common.copy")}
      aria-label={t("common.copy")}
    >
      {icon}
    </button>
  );
}
