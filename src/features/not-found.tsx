import { t } from "../i18n";
import { AppLink } from "../components/link";

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col justify-center px-4 py-16">
      <p className="font-mono text-[0.8125rem] font-semibold text-signal-accent">
        {t("site.notFound.code")}
      </p>
      <h1 className="mt-1.5 text-[1.75rem] font-semibold tracking-[-0.03em] text-fg-primary">
        {t("site.notFound.title")}
      </h1>
      <p className="mt-2 max-w-[55ch] text-[0.9375rem] leading-relaxed text-fg-secondary">
        {t("site.notFound.description")}
      </p>

      <div className="mt-6">
        <AppLink
          href="/"
          className="inline-flex min-h-[2.25rem] items-center rounded-[3px] border border-cta-bg bg-cta-bg px-4 py-1.5 text-[0.875rem] font-medium text-cta-fg transition-[opacity] duration-100 hover:opacity-90"
        >
          {t("site.notFound.backToWorkspace")} &rarr;
        </AppLink>
      </div>
    </div>
  );
}
