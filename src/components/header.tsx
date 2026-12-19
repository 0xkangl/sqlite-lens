import { ProductMenu } from "./products";
import { Moon, Sun } from "lucide-react";
import { t } from "../i18n";
import { resolveRoute } from "../libs/router";
import { useTheme } from "../libs/theme";
import BrandMark from "./brand-mark";
import { AppLink } from "./link";

export function Header({ pathname }: { pathname: string }) {
  const { theme, toggleTheme } = useTheme();
  const route = resolveRoute(pathname);
  const themeLabel = t(theme === "dark" ? "site.nav.switchToLight" : "site.nav.switchToDark");

  const navLinks = [
    { href: "/", label: t("site.nav.workspace"), active: route === "home" },
    { href: "/privacy", label: t("site.nav.privacy"), active: route === "privacy" },
    { href: "/terms", label: t("site.nav.terms"), active: route === "terms" },
  ] as const;

  return (
    <nav
      aria-label={t("site.nav.mainNavigation")}
      className="sticky top-0 z-40 border-b border-border-grid bg-bg-plate"
    >
      <div className="mx-auto flex min-h-[2.75rem] max-w-7xl items-stretch justify-between">
        <div className="flex min-w-0 flex-1 items-stretch">
          <AppLink
            href="/"
            className="flex shrink-0 items-center gap-2 border-r border-border-grid px-4 text-[0.9375rem] font-bold tracking-[-0.03em] text-fg-primary transition-[background-color] duration-100 hover:bg-bg-readout"
          >
            <BrandMark size={18} className="shrink-0" />
            <span>{t("site.title")}</span>
          </AppLink>
          <ProductMenu />

          <div className="hidden min-w-0 items-stretch overflow-x-auto scrollbar-none sm:flex">
            {navLinks.map((item) => (
              <AppLink
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={`flex shrink-0 items-center border-r border-border-grid border-t-2 px-3 text-[0.8125rem] whitespace-nowrap transition-[background-color,color] duration-100 ${
                  item.active
                    ? "border-t-signal-accent bg-bg-readout font-semibold text-fg-primary"
                    : "border-t-transparent font-medium text-fg-secondary hover:bg-bg-readout hover:text-fg-primary"
                }`}
              >
                {item.label}
              </AppLink>
            ))}
          </div>

          {route !== "home" && (
            <AppLink
              href="/"
              className="flex shrink-0 items-center border-r border-border-grid px-3 text-[0.8125rem] font-medium text-fg-secondary transition-[background-color,color] duration-100 hover:bg-bg-readout hover:text-fg-primary sm:hidden"
            >
              {t("site.nav.workspace")}
            </AppLink>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 px-3">
          <button
            type="button"
            className="grid h-8 w-8 place-items-center rounded-[3px] border border-transparent text-fg-secondary transition-[background-color,border-color,color] duration-100 hover:border-border-grid hover:bg-bg-rail hover:text-fg-primary cursor-pointer"
            title={themeLabel}
            aria-label={themeLabel}
            onClick={toggleTheme}
          >
            {theme === "dark" ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
