import type { ReactNode } from "react";
import { t } from "../i18n";
import { resolveRoute } from "../libs/router";
import { Footer } from "./footer";
import { Header } from "./header";

export function Layout({
  pathname,
  children,
}: {
  pathname: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-bg-chassis text-fg-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[3px] focus:border focus:border-signal-accent focus:bg-bg-plate focus:px-3.5 focus:py-2 focus:text-[0.875rem] focus:text-fg-primary focus:outline-none"
      >
        {t("site.skipToMain")}
      </a>
      <Header pathname={pathname} />
      <main id="main-content" className="flex-1 pb-8">
        {children}
      </main>
      <Footer showTopBorder={resolveRoute(pathname) !== "home"} />
    </div>
  );
}
