import { t } from "../i18n";
import { COPYRIGHT_OWNER, COPYRIGHT_OWNER_URL, SITE_NAME, SITE_URL } from "./site";

export const FAQ_INDICES = [1, 2, 3, 4, 5] as const;

export function buildHomeJsonLd() {
  const homeUrl = `${SITE_URL}/`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${homeUrl}#app`,
        name: SITE_NAME,
        url: homeUrl,
        description: t("site.metaDescription"),
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript and WebAssembly",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: {
          "@type": "Organization",
          name: COPYRIGHT_OWNER,
          url: COPYRIGHT_OWNER_URL,
        },
        featureList: [
          "Open local SQLite 3 files (.db, .sqlite, .sqlite3) up to 200 MB in browser memory",
          "Inspect tables, views, indexes, triggers, columns, and foreign keys",
          "Run read-only SQL queries with autocomplete, syntax linting, formatting, and history",
          "Stream paginated results with column sorting and query cancellation",
          "Export query results to RFC 4180 CSV or JSON locally",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${homeUrl}#faq`,
        url: homeUrl,
        mainEntity: FAQ_INDICES.map((n) => ({
          "@type": "Question",
          name: t(`dbviewer.descriptions.faq${n}Q`),
          acceptedAnswer: {
            "@type": "Answer",
            text: t(`dbviewer.descriptions.faq${n}A`),
          },
        })),
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  // 转义 '<' 防止内容中出现 '</script>' 破坏 HTML 脚本边界。
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}
