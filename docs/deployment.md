# Cloudflare Workers 部署

生产站点（`https://sqlite.omnikit.run`）由名为 `sqlite-lens` 的 Cloudflare Worker 以静态资源方式提供。Wrangler 从仓库根目录读取 [wrangler.jsonc](../wrangler.jsonc)，上传 `dist/`。GitHub Actions 用 Node.js 26 和 pnpm 构建并验证，再发布当次产物。站点以域名根路径为入口，`/privacy`、`/terms` 由 `drop-trailing-slash` 映射到预渲染的 HTML，未知路径返回 `404.html` 与 HTTP 404。`public/_headers` 中的安全响应头和资源缓存规则由 Workers 静态资源执行。

首次发布前，确认目标账户已启用 workers.dev 子域，且 `sqlite-lens` 可用。首次部署会创建 Worker，以后发布会更新它。

## 发布入口

在 GitHub 仓库的 Settings → Secrets and variables → Actions 配置以下值。

| 名称 | 位置 | 用途 |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Secret | 目标 Cloudflare 账户 ID |
| `CLOUDFLARE_API_TOKEN` | Secret | 限定到目标账户，授予 Workers Scripts Edit 权限 |

拉取请求运行 `make check`。推送到 `main` 或手动从 `main` 运行工作流时，CI 核对当前提交仍是 `main` 最新提交，再用 `make deploy` 发布已验证的同一份 `dist/`。只有部署步骤读取 Cloudflare 凭据。

本地发布时，在仓库根目录导出上表两个变量（名称见 `.env.example`），依次运行 `make install`、`make check`、`make deploy`。仅预检可在构建后运行 `pnpm dlx wrangler@4.171.0 deploy --dry-run`。

## 搜索引擎索引

构建会生成 `dist/sitemap.xml`（`/`、`/privacy`、`/terms`）和 `dist/robots.txt`；`public/3f4542551ae648ed67f615542a2b27b3.txt` 是 IndexNow 密钥文件。发布并确认线上 `sitemap.xml` 可访问后：

```sh
make index-dry   # 读取线上 sitemap，生成请求体并写入 INDEXNOW.md，不发送
make index       # 提交到全部 IndexNow 端点
```

`SITE_URL` 环境变量可覆盖默认站点 `https://sqlite.omnikit.run`。`make index` 不属于 CI，需要人工在发布验证后触发；任一端点的结果记录在 `INDEXNOW.md`。

## 从 Pages 切换

先在 Wrangler 输出的 workers.dev 地址验收：加载首页和示例库，执行 `SELECT 42 AS answer;` 并导出，确认 `/assets/sql-wasm-browser-<hash>.wasm` 的响应类型为 `application/wasm`；检查 `/privacy`、`/terms`、`/sitemap.xml`、`/robots.txt` 和密钥文件；访问不存在的路径，确认 HTTP 404；检查响应头里的 Content-Security-Policy 与 `/assets/*` 的 Cache-Control。

验收通过后，将 `sqlite.omnikit.run` 作为 Worker 的 Custom Domain 绑定。若域名仍由原 Pages 项目使用，先记录原绑定和 DNS 配置，在切换窗口解除冲突的绑定与记录，再绑定 Worker 并在生产域名复核上述检查。保留原 Pages 项目，直到切换验证完成；之后可移除 `CLOUDFLARE_PAGES_PROJECT` 变量。

## 回滚

已有可用 Worker 版本时，运行 `pnpm dlx wrangler@4.171.0 deployments list` 找到上一条验证通过的版本 ID，再运行 `pnpm dlx wrangler@4.171.0 rollback <VERSION_ID>` 并复核生产入口。若首次切流后需要恢复，解除 Worker 的生产域名绑定，按切换前的记录恢复 Pages 自定义域名和 DNS。

[Workers 静态资源](https://developers.cloudflare.com/workers/static-assets/) · [Pages 迁移指南](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/) · [自定义域名](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) · [Workers 回滚](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/) · [IndexNow](https://www.indexnow.org/documentation)
