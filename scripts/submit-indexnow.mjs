// IndexNow 提交脚本：抓取线上 sitemap.xml，解析全部 URL，并推送到参与的搜索引擎。
// 用法：node scripts/submit-indexnow.mjs [--dry-run]
//   --dry-run 只构造请求体并写入根目录 INDEXNOW.md，不发送请求。
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = (process.env.SITE_URL || "https://sqlite.omnikit.run").replace(/\/+$/, "");
const KEY = "3f4542551ae648ed67f615542a2b27b3";
const HOST = new URL(SITE_URL).host;
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const DRY_RUN = process.argv.includes("--dry-run");

// 参与引擎之间会同步提交，逐个提交作为冗余。
const ENDPOINTS = [
  "https://api.indexnow.org/indexnow",
  "https://www.bing.com/indexnow",
  "https://yandex.com/indexnow",
  "https://searchadvisor.naver.com/indexnow",
  "https://search.seznam.cz/indexnow",
  "https://indexnow.yep.com/indexnow",
];

// 1. 抓取线上 sitemap，仅提取 <loc> 中的规范 URL。
const sitemapUrl = `${SITE_URL}/sitemap.xml`;
console.log(`抓取 ${sitemapUrl} ...`);
const res = await fetch(sitemapUrl);
if (!res.ok) {
  console.error(`sitemap 抓取失败: ${res.status} ${res.statusText}`);
  process.exit(1);
}
const xml = await res.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) {
  console.error("sitemap 中未解析到任何 <loc> URL");
  process.exit(1);
}
console.log(`解析到 ${urlList.length} 条 URL`);

// 2. 构造请求体（单次上限 1 万条，当前站点无需分片）。
const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList };
const bodyJson = JSON.stringify(body, null, 2);

// 3. 提交；dry-run 只输出请求体。
const results = [];
if (DRY_RUN) {
  console.log("\n[dry-run] 请求体如下，未发送任何请求：\n");
  console.log(bodyJson);
} else {
  for (const endpoint of ENDPOINTS) {
    try {
      const r = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(body),
      });
      results.push({ endpoint, status: `${r.status} ${r.statusText}` });
      console.log(`${endpoint} -> ${r.status} ${r.statusText}`);
    } catch (e) {
      results.push({ endpoint, status: `请求失败: ${e.message}` });
      console.error(`${endpoint} -> 请求失败: ${e.message}`);
    }
  }
}

// 4. 将端点、请求体与本次记录写入根目录 INDEXNOW.md。
const now = new Date().toISOString();
const table = DRY_RUN
  ? ""
  : `### 各端点响应\n\n| 端点 | 状态 |\n| --- | --- |\n${results
      .map((r) => `| \`${r.endpoint}\` | ${r.status} |`)
      .join("\n")}\n\n`;
const doc = `# IndexNow

SQLite Lens 通过 [IndexNow](https://www.indexnow.org/documentation) 协议向搜索引擎主动推送 URL。

## Key 验证

- Key：\`${KEY}\`
- Key 文件：[\`${KEY_LOCATION}\`](${KEY_LOCATION})（源文件 \`public/${KEY}.txt\`）

## 提交端点

${ENDPOINTS.map((e) => `- \`${e}\``).join("\n")}

## 使用方式

\`\`\`bash
make index-dry   # 只构造请求体并写入本文档，不发送请求
make index       # 正式提交到全部端点
\`\`\`

## 最近一次运行记录

> 本节由 \`scripts/submit-indexnow.mjs\` 每次运行自动覆写。

- 时间：${now}
- 模式：${DRY_RUN ? "dry-run（未发送请求）" : "正式提交"}
- URL 数量：${urlList.length}

${table}### 请求体

\`\`\`json
${bodyJson}
\`\`\`
`;
writeFileSync(join(ROOT, "INDEXNOW.md"), doc);
console.log(`\n已写入 INDEXNOW.md（${DRY_RUN ? "dry-run 记录" : "提交记录"}）`);
