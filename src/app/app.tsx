import { useEffect } from "react";
import { t } from "../i18n";
import { resolveRoute, usePathname, type RouteKind } from "../libs/router";
import { Layout } from "../components/layout";
import { Providers } from "./providers";
import DbViewerPage from "../features/dbviewer/dbviewer-page";
import PrivacyPage from "../features/legal/privacy-page";
import TermsPage from "../features/legal/terms-page";
import NotFoundPage from "../features/not-found";

export function pageMetaForRoute(route: RouteKind): { title: string; description: string } {
  switch (route) {
    case "privacy":
      return {
        title: t("privacy.metaTitle"),
        description: t("privacy.metaDescription"),
      };
    case "terms":
      return {
        title: t("terms.metaTitle"),
        description: t("terms.metaDescription"),
      };
    case "not-found":
      return {
        title: t("site.notFound.metaTitle"),
        description: t("site.notFound.description"),
      };
    default:
      return {
        title: t("site.title"),
        description: t("site.metaDescription"),
      };
  }
}

function PageContent({ route }: { route: RouteKind }) {
  switch (route) {
    case "privacy":
      return <PrivacyPage />;
    case "terms":
      return <TermsPage />;
    case "not-found":
      return <NotFoundPage />;
    default:
      return <DbViewerPage />;
  }
}

export function App({ ssrPath }: { ssrPath?: string }) {
  const pathname = usePathname(ssrPath);
  const route = resolveRoute(pathname);

  useEffect(() => {
    const meta = pageMetaForRoute(route);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);
  }, [route]);

  return (
    <Providers>
      <Layout pathname={pathname}>
        <PageContent route={route} />
      </Layout>
    </Providers>
  );
}
