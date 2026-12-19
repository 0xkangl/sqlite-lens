import { ProductFooter } from "./products";
import { t, tRich } from "../i18n";
import { CONTACT_EMAIL, COPYRIGHT_OWNER, COPYRIGHT_OWNER_URL } from "../libs/site";
import { AppLink } from "./link";

export function Footer({ showTopBorder }: { showTopBorder: boolean }) {
  const year = new Date().getFullYear();

  return (
    <footer className={showTopBorder ? "border-t border-border-grid bg-bg-plate" : "bg-bg-plate"}>
      <ProductFooter />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-3 text-[0.8125rem] text-fg-muted sm:flex-row">
        <p>
          ©{" "}
          {tRich("site.footer.copyright", {
            year,
            owner: (
              <AppLink
                href={`${COPYRIGHT_OWNER_URL}/`}
                rel="noreferrer"
                className="transition-[color] duration-100 hover:text-signal-accent"
              >
                {COPYRIGHT_OWNER}
              </AppLink>
            ),
          })}
        </p>
        <nav
          aria-label={t("site.footer.legalLabel")}
          className="flex flex-wrap items-center justify-center gap-4"
        >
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
