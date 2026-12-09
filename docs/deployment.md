# Cloudflare Pages 部署

生产站点（`https://sqlite.omnikit.run`）使用独立的 Cloudflare Pages Direct Upload 项目，生产分支设为 `main`。GitHub Actions 用 Node.js 26 和 pnpm 构建，Wrangler 上传当次验证通过的 `dist/`。站点以域名根路径为入口。

在 GitHub 仓库的 Settings → Secrets and variables → Actions 配置以下值。

| 名称 | 位置 | 用途 |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Secret | 目标账户 ID |
| `CLOUDFLARE_API_TOKEN` | Secret | 限定到目标账户的 Cloudflare Pages Edit API Token |
| `CLOUDFLARE_PAGES_PROJECT` | Variable | 独立 SQLite Lens 的 Pages 项目名 |

拉取请求运行检查。推送到 `main` 或手动从 `main` 运行工作流时，通过检查的最新提交会自动发布。手工发布可在已验证的生产提交检出目录中导出上述变量，再执行 `make install`、`make check`、`make deploy`。

发布后打开站点首页并加载示例，确认表结构能够显示，执行 `SELECT 42 AS answer;` 并导出结果。确认 `/assets/sql-wasm-browser-<hash>.wasm` 可加载、响应类型为 `application/wasm`，且数据库操作期间的网络请求仅访问同源静态资源。

回滚时，在 Cloudflare Pages 项目的 Deployments 中选择上一条已验证的生产部署并执行 Rollback，再重复上述检查。

[Cloudflare Direct Upload](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/) · [Pages 回滚](https://developers.cloudflare.com/pages/configuration/rollbacks/)
