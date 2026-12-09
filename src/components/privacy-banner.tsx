import { t } from "../i18n";
import { Lock } from "lucide-react";

interface PrivacyBannerProps {
  variant?: "text" | "files";
}

export default function PrivacyBanner({ variant = "text" }: PrivacyBannerProps) {
  const text =
    variant === "files" ? t("common.alert.filesNotTransferred") : t("common.alert.notTransferred");

  return (
    <div className="flex items-start gap-2 border-l-2 border-accent-cyan/50 pl-3 py-0.5 my-3">
      <Lock size={13} className="text-accent-cyan mt-0.5 shrink-0" aria-hidden="true" />
      <span className="text-xs text-fg-secondary leading-relaxed">{text}</span>
    </div>
  );
}
