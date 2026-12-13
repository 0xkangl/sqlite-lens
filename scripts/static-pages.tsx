import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { renderToString } from "react-dom/server";
import { App, pageMetaForRoute } from "../src/app/app";
import type { RouteKind } from "../src/libs/router";
import { SITE_URL } from "../src/libs/site";
import { buildHomeJsonLd, serializeJsonLd } from "../src/libs/structured-data";

interface StaticPageEntry {
  path: string;
  route: RouteKind;
  outputFile: string;
}

const PAGES: StaticPageEntry[] = [
  { path: "/", route: "home", outputFile: "index.html" },
  { path: "/privacy", route: "privacy", outputFile: "privacy.html" },
  { path: "/terms", route: "terms", outputFile: "terms.html" },
  { path: "/404", route: "not-found", outputFile: "404.html" },
];

// 404 页面不进入 sitemap，也不会被推送给搜索引擎。
async function writeSearchFiles(outDir: string) {
  const urls = PAGES.filter((page) => page.route !== "not-found").map(
    (page) => `${SITE_URL}${page.path}`,
  );
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((url) => `  <url><loc>${escapeHtmlAttr(url)}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  await writeFile(join(outDir, "sitemap.xml"), sitemap, "utf8");
  await writeFile(join(outDir, "robots.txt"), robots, "utf8");
}

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function generate(outDir: string) {
  const template = await readFile(join(outDir, "index.html"), "utf8");

  for (const page of PAGES) {
    const meta = pageMetaForRoute(page.route);
    const body = renderToString(<App ssrPath={page.path} />);
    const escapedDesc = escapeHtmlAttr(meta.description);
    const escapedTitle = escapeHtmlAttr(meta.title);

    let html = template
      .replace(/<title>[^<]*<\/title>/, `<title>${escapedTitle}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escapedDesc}" />`,
      )
      .replace(
        /<meta property="og:title" content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${escapedTitle}" />`,
      )
      .replace(
        /<meta property="og:description" content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${escapedDesc}" />`,
      );

    if (page.route === "not-found") {
      html = html
        .replace(/[ \t]*<link rel="canonical" href="[^"]*"\s*\/?>\r?\n?/, "")
        .replace(/[ \t]*<meta property="og:url" content="[^"]*"\s*\/?>\r?\n?/, "");
    } else {
      const pageUrl = escapeHtmlAttr(`${SITE_URL}${page.path}`);
      html = html
        .replace(
          /<link rel="canonical" href="[^"]*"\s*\/?>/,
          `<link rel="canonical" href="${pageUrl}" />`,
        )
        .replace(
          /<meta property="og:url" content="[^"]*"\s*\/?>/,
          `<meta property="og:url" content="${pageUrl}" />`,
        );
    }

    if (page.route === "home") {
      const jsonLd = serializeJsonLd(buildHomeJsonLd());
      html = html.replace(
        "</head>",
        () => `    <script type="application/ld+json">${jsonLd}</script>\n  </head>`,
      );
    }

    html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);

    await writeFile(join(outDir, page.outputFile), html, "utf8");
  }

  await writeSearchFiles(outDir);
}
