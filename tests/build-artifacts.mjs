import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const dist = new URL("../dist/", import.meta.url);

function extractInlineBootstrapScript(html) {
  const matches = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const inlineScripts = matches
    .filter(([, attrs, body]) => {
      const hasSrc = /\bsrc\s*=/i.test(attrs);
      const isModule = /\btype\s*=\s*["']module["']/i.test(attrs);
      const isJsonLd = /\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs);
      return !hasSrc && !isModule && !isJsonLd && body.trim().length > 0;
    })
    .map(([, , body]) => body);

  return inlineScripts[0] ?? null;
}

function extractJsonLdScripts(html) {
  const matches = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  return matches
    .filter(([, attrs]) => /\btype\s*=\s*["']application\/ld\+json["']/i.test(attrs))
    .map(([, , body]) => body.trim());
}

function decodeHtmlEntities(text) {
  return text
    .replace(/&#x27;|&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function hasTagWithAttributes(html, tagName, expectedAttrs) {
  const tagRegex = new RegExp(`<${tagName}\\b([^>]*)>`, "gi");
  for (const [, attrText] of html.matchAll(tagRegex)) {
    const attrs = new Map();
    for (const [, name, doubleQuoted, singleQuoted] of attrText.matchAll(
      /\b([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g,
    )) {
      attrs.set(name.toLowerCase(), doubleQuoted ?? singleQuoted);
    }
    const matched = Object.entries(expectedAttrs).every(
      ([key, value]) => attrs.get(key.toLowerCase()) === value,
    );
    if (matched) return true;
  }
  return false;
}

test("the production homepage and SQLite worker link to deployable assets", async () => {
  const homepage = new URL("index.html", dist);
  assert.ok(existsSync(homepage), "the build must publish dist/index.html");

  const html = await readFile(homepage, "utf8");
  const entryPath = html.match(/<script\b[^>]*\bsrc="(\/assets\/[^"]+\.js)"/)?.[1];
  assert.match(html, /<title>SQLite Lens<\/title>/i);
  assert.ok(
    hasTagWithAttributes(html, "link", {
      rel: "canonical",
      href: "https://sqlite.omnikit.run/",
    }),
    "the homepage must declare canonical URL https://sqlite.omnikit.run/",
  );
  assert.ok(
    hasTagWithAttributes(html, "meta", {
      property: "og:site_name",
      content: "SQLite Lens",
    }),
    "the homepage must declare og:site_name SQLite Lens",
  );
  assert.ok(
    hasTagWithAttributes(html, "meta", {
      property: "og:title",
      content: "SQLite Lens",
    }),
    "the homepage must declare og:title SQLite Lens",
  );
  assert.ok(
    hasTagWithAttributes(html, "meta", {
      property: "og:url",
      content: "https://sqlite.omnikit.run/",
    }),
    "the homepage must declare og:url https://sqlite.omnikit.run/",
  );
  assert.ok(
    hasTagWithAttributes(html, "meta", {
      property: "og:image",
      content: "https://sqlite.omnikit.run/og-image.svg",
    }),
    "the homepage must declare og:image https://sqlite.omnikit.run/og-image.svg",
  );
  assert.match(
    html,
    /<meta\b[^>]*\bname="color-scheme"[^>]*\bcontent="light dark"[^>]*>/i,
    "the homepage must declare color-scheme metadata",
  );
  assert.match(
    html,
    /<link\b[^>]*\brel="icon"[^>]*\bhref="\/favicon\.svg"[^>]*\btype="image\/svg\+xml"[^>]*>/i,
    "the homepage must link to /favicon.svg",
  );

  const inlineScript = extractInlineBootstrapScript(html);
  assert.ok(inlineScript, "the homepage must include a synchronous inline theme bootstrap script");
  assert.ok(
    inlineScript.includes("sqlv:th"),
    "the inline theme bootstrap script must reference the sqlv:th cookie",
  );

  assert.ok(entryPath, "the homepage must link to the built application");
  assert.ok(existsSync(new URL(entryPath.slice(1), dist)), "the entry must exist");

  const assets = new URL("assets/", dist);
  const scripts = (await readdir(assets)).filter((file) => file.endsWith(".js"));
  const bundles = await Promise.all(
    scripts.map((file) => readFile(new URL(file, assets), "utf8")),
  );
  const wasmPaths = bundles
    .filter((bundle) => bundle.includes("WebAssembly"))
    .flatMap((bundle) => bundle.match(/\/assets\/sql-wasm-browser-[\w-]+\.wasm/g) ?? []);
  const [wasmPath] = new Set(wasmPaths);

  assert.ok(wasmPath, "the SQLite worker must link to versioned, same-origin WASM");
  const wasm = await readFile(new URL(wasmPath.slice(1), dist));

  assert.ok(WebAssembly.validate(wasm), "the worker's WASM response must be loadable");
});

test("the production build serves the sample SQLite database", async () => {
  const samplePath = new URL("dbviewer/sample.db", dist);
  assert.ok(existsSync(samplePath), "the sample database must be published");

  const sample = await readFile(samplePath);

  assert.equal(sample.subarray(0, 16).toString(), "SQLite format 3\0");
});

test("the production build publishes static SVG brand assets", async () => {
  for (const asset of ["favicon.svg", "og-image.svg"]) {
    const assetPath = new URL(asset, dist);
    assert.ok(existsSync(assetPath), `dist/${asset} must exist`);

    const content = await readFile(assetPath, "utf8");
    assert.ok(
      content.trimStart().startsWith("<svg"),
      `dist/${asset} must start with <svg`,
    );

    if (asset === "og-image.svg") {
      assert.ok(
        content.includes("SQLite Lens"),
        "dist/og-image.svg must contain SQLite Lens",
      );
      assert.ok(
        content.includes("sqlite.omnikit.run"),
        "dist/og-image.svg must contain sqlite.omnikit.run",
      );
      assert.ok(
        !content.includes("SQLite Viewer"),
        "dist/og-image.svg must not contain SQLite Viewer",
      );
    }
  }
});

test("dist/_headers enforces CSP without unsafe-inline and matches the inline theme script hash", async () => {
  const headersPath = new URL("_headers", dist);
  const homepagePath = new URL("index.html", dist);
  assert.ok(existsSync(headersPath), "dist/_headers must exist");
  assert.ok(existsSync(homepagePath), "dist/index.html must exist");

  const [headers, html] = await Promise.all([
    readFile(headersPath, "utf8"),
    readFile(homepagePath, "utf8"),
  ]);

  const scriptSrc = headers.match(/script-src\s+([^;\r\n]+)/i)?.[1];
  assert.ok(scriptSrc, "dist/_headers must define a script-src CSP directive");
  assert.doesNotMatch(
    scriptSrc,
    /'unsafe-inline'/i,
    "script-src must not include 'unsafe-inline'",
  );

  const inlineScript = extractInlineBootstrapScript(html);
  assert.ok(inlineScript, "dist/index.html must contain the inline theme bootstrap script");

  const digest = createHash("sha256").update(inlineScript).digest("base64");
  assert.ok(
    scriptSrc.includes(`'sha256-${digest}'`),
    `script-src must include 'sha256-${digest}' for the inline theme bootstrap script`,
  );
});

test("the production build prerenders legal and 404 static pages with matching theme bootstrap", async () => {
  const homepageHtml = await readFile(new URL("index.html", dist), "utf8");
  const expectedBootstrap = extractInlineBootstrapScript(homepageHtml);
  assert.ok(expectedBootstrap, "dist/index.html must contain the theme bootstrap script");

  const privacyPath = new URL("privacy.html", dist);
  assert.ok(existsSync(privacyPath), "dist/privacy.html must exist");
  const privacyHtml = await readFile(privacyPath, "utf8");
  assert.match(privacyHtml, /<title>Privacy Policy \| SQLite Lens<\/title>/i);
  assert.ok(
    hasTagWithAttributes(privacyHtml, "link", {
      rel: "canonical",
      href: "https://sqlite.omnikit.run/privacy",
    }),
    "privacy page must declare canonical URL https://sqlite.omnikit.run/privacy",
  );
  assert.ok(
    hasTagWithAttributes(privacyHtml, "meta", {
      property: "og:url",
      content: "https://sqlite.omnikit.run/privacy",
    }),
    "privacy page must declare og:url https://sqlite.omnikit.run/privacy",
  );
  assert.ok(privacyHtml.includes("sqlv:th"), "privacy page must mention sqlv:th");
  assert.ok(privacyHtml.includes("sqlv:history"), "privacy page must mention sqlv:history");
  assert.ok(
    privacyHtml.includes("contact@omnikit.run"),
    "privacy page must mention contact@omnikit.run",
  );
  assert.ok(privacyHtml.includes("OmniKit"), "privacy page must mention OmniKit");
  assert.ok(
    privacyHtml.includes("Cloudflare Workers"),
    "privacy page must reference Cloudflare Workers",
  );
  assert.ok(
    !privacyHtml.includes("Cloudflare Pages"),
    "privacy page must not reference Cloudflare Pages",
  );
  assert.equal(
    extractInlineBootstrapScript(privacyHtml),
    expectedBootstrap,
    "privacy page must include the same theme bootstrap script as index.html",
  );

  const termsPath = new URL("terms.html", dist);
  assert.ok(existsSync(termsPath), "dist/terms.html must exist");
  const termsHtml = await readFile(termsPath, "utf8");
  assert.match(termsHtml, /<title>Terms of Service \| SQLite Lens<\/title>/i);
  assert.ok(
    hasTagWithAttributes(termsHtml, "link", {
      rel: "canonical",
      href: "https://sqlite.omnikit.run/terms",
    }),
    "terms page must declare canonical URL https://sqlite.omnikit.run/terms",
  );
  assert.ok(
    hasTagWithAttributes(termsHtml, "meta", {
      property: "og:url",
      content: "https://sqlite.omnikit.run/terms",
    }),
    "terms page must declare og:url https://sqlite.omnikit.run/terms",
  );
  assert.ok(
    termsHtml.includes("contact@omnikit.run"),
    "terms page must mention contact@omnikit.run",
  );
  assert.ok(termsHtml.includes("OmniKit"), "terms page must mention OmniKit");
  assert.equal(
    extractInlineBootstrapScript(termsHtml),
    expectedBootstrap,
    "terms page must include the same theme bootstrap script as index.html",
  );

  const notFoundPath = new URL("404.html", dist);
  assert.ok(existsSync(notFoundPath), "dist/404.html must exist");
  const notFoundHtml = await readFile(notFoundPath, "utf8");
  assert.match(notFoundHtml, /<title>Page Not Found \| SQLite Lens<\/title>/i);
  assert.doesNotMatch(
    notFoundHtml,
    /\brel\s*=\s*["']canonical["']/i,
    '404 page must not contain rel="canonical"',
  );
  assert.doesNotMatch(
    notFoundHtml,
    /\bproperty\s*=\s*["']og:url["']/i,
    '404 page must not contain property="og:url"',
  );
  assert.match(notFoundHtml, /<a\b[^>]*\bhref="\/"[^>]*>/i, "404 page must link back to /");
  assert.equal(
    extractInlineBootstrapScript(notFoundHtml),
    expectedBootstrap,
    "404 page must include the same theme bootstrap script as index.html",
  );
});

test("dist/index.html embeds WebApplication and FAQPage JSON-LD matching prerendered body, while other pages omit FAQPage", async () => {
  const homepageHtml = await readFile(new URL("index.html", dist), "utf8");
  const jsonLdBlocks = extractJsonLdScripts(homepageHtml);
  assert.ok(
    jsonLdBlocks.length > 0,
    "dist/index.html must contain a <script type=\"application/ld+json\"> block",
  );

  const parsedBlocks = jsonLdBlocks.map((raw) => JSON.parse(raw));
  const homeGraph = parsedBlocks.find(
    (block) => block?.["@context"] === "https://schema.org" && Array.isArray(block?.["@graph"]),
  );
  assert.ok(
    homeGraph,
    'JSON-LD block must declare "@context": "https://schema.org" and an "@graph" array',
  );

  const webApp = homeGraph["@graph"].find((node) => node?.["@type"] === "WebApplication");
  const faqPage = homeGraph["@graph"].find((node) => node?.["@type"] === "FAQPage");
  assert.ok(webApp, "JSON-LD @graph must include a WebApplication node");
  assert.ok(faqPage, "JSON-LD @graph must include a FAQPage node");
  assert.ok(
    Array.isArray(faqPage.mainEntity) && faqPage.mainEntity.length > 0,
    "FAQPage.mainEntity must contain Question items",
  );

  const bodyMatch = homepageHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  assert.ok(bodyMatch, "dist/index.html must contain a <body> element");
  const bodyWithoutScripts = bodyMatch[1]
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const decodedBody = decodeHtmlEntities(bodyWithoutScripts);

  for (const item of faqPage.mainEntity) {
    assert.ok(
      typeof item?.name === "string" && item.name.trim().length > 0,
      "each FAQPage question must have a non-empty name",
    );
    assert.ok(
      typeof item?.acceptedAnswer?.text === "string" && item.acceptedAnswer.text.trim().length > 0,
      "each FAQPage question must have a non-empty acceptedAnswer.text",
    );
    assert.ok(
      decodedBody.includes(item.name),
      `prerendered HTML body must contain FAQ question: ${item.name}`,
    );
    assert.ok(
      decodedBody.includes(item.acceptedAnswer.text),
      `prerendered HTML body must contain FAQ answer: ${item.acceptedAnswer.text}`,
    );
  }

  for (const page of ["privacy.html", "terms.html", "404.html"]) {
    const html = await readFile(new URL(page, dist), "utf8");
    const blocks = extractJsonLdScripts(html);
    for (const raw of blocks) {
      const parsed = JSON.parse(raw);
      const nodes = Array.isArray(parsed?.["@graph"]) ? parsed["@graph"] : [parsed];
      assert.ok(
        !nodes.some((node) => node?.["@type"] === "FAQPage"),
        `dist/${page} must not include FAQPage JSON-LD`,
      );
    }
    assert.ok(
      !html.includes('"FAQPage"'),
      `dist/${page} must not include FAQPage JSON-LD`,
    );
  }
});

const siteOrigin = "https://sqlite.omnikit.run";
const indexNowKey = "3f4542551ae648ed67f615542a2b27b3";

test("sitemap.xml 恰好包含首页、隐私与条款三条 loc", async () => {
  const xml = await readFile(new URL("sitemap.xml", dist), "utf8");
  const locs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(locs.sort(), [`${siteOrigin}/`, `${siteOrigin}/privacy`, `${siteOrigin}/terms`].sort());
  assert.ok(!xml.includes("404"), "sitemap 不得包含 404");
});

test("robots.txt 允许抓取并声明 sitemap", async () => {
  const robots = await readFile(new URL("robots.txt", dist), "utf8");
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${siteOrigin}/sitemap.xml`));
});

test("IndexNow key 文件内容等于 key", async () => {
  const content = await readFile(new URL(`${indexNowKey}.txt`, dist), "utf8");
  assert.equal(content.trim(), indexNowKey);
});

test("wrangler.jsonc 使用 Workers 静态资源配置", async () => {
  const raw = await readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8");
  const stripped = raw
    .replace(/"(?:\\.|[^"\\])*"|\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, s => (s.startsWith('"') ? s : ""))
    .replace(/,(\s*[}\]])/g, "$1");
  const config = JSON.parse(stripped);
  assert.equal(config.name, "sqlite-lens");
  assert.equal(config.assets?.directory, "./dist");
  assert.equal(config.assets?.not_found_handling, "404-page");
  assert.equal(config.assets?.html_handling, "drop-trailing-slash");
  assert.ok(!("pages_build_output_dir" in config), "不得包含 pages_build_output_dir");
});
