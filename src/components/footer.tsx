import { t } from "../i18n";
import { CONTACT_EMAIL } from "../libs/site";
import { AppLink } from "./link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-grid bg-bg-plate">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-3 text-[0.8125rem] text-fg-muted sm:flex-row">
        <p>© {t("site.footer.copyright", { year })}</p>
        <nav aria-label={t("site.footer.legalLabel")} className="flex flex-wrap items-center gap-4">
          <AppLink
            href="/terms"
            className="transition-[color] duration-100 hover:text-signal-accent"
          >
            {t("site.footer.terms")}
          </AppLink>
          <AppLink
            href="/privacy"
            className="transition-[color] duration-100 hover:text-signal-accent"
          >
            {t("site.footer.privacy")}
          </AppLink>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono transition-[color] duration-100 hover:text-signal-accent"
          >
            {CONTACT_EMAIL}
          </a>
        </nav>
      </div>
    </footer>
  );
}
