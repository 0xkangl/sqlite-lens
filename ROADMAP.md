# Roadmap — SQLite Lens

## Done

- 2026-12-09 · 参照 omnikit：部署由 Cloudflare Pages 改为 Workers 静态资源（`wrangler.jsonc`、`workers.yml`、`docs/deployment.md`），并新增 `make index` / `make index-dry`（IndexNow）、`sitemap.xml`、`robots.txt` 与密钥文件。已通过类型检查、101 单测、IndexNow 5 项测试、构建及 9 项产物检查；`wrangler deploy --dry-run` 与真实发布因需联网/凭据尚未验证。

- 2026-12-09 · 更名为 **SQLite Lens** 并启用生产域名 `https://sqlite.omnikit.run`（同步更新站点配置、英文文案、HTML/预渲染 canonical 与 Open Graph、OG 图像、项目文档与测试）。通过 `make check`（类型检查 + 101 单测 + 预渲染构建 + 5 项产物/CSP 校验）及 `pnpm install --frozen-lockfile --offline`。
- 2026-12-09 · 重设计精密仪器主题系统（Light/Dark）、L1 几何 Logo、文案润色、Footer 与 `/privacy`、`/terms`、`/404` 静态预渲染页面（见 [计划](./docs/plans/2026-12-09-redesign-and-legal-pages.md)）。通过 `make check`（类型检查 + 90 单测 + 预渲染构建 + 5 项产物/CSP 哈希校验）及 Chrome Headless 明暗与法务页视觉验收。
- 2026-12-09 · 移除多语言支持，仅保留英语（集中文案目录方案，见 [计划](./docs/plans/2026-12-09-remove-i18n.md)）。通过 `make check`（64 单测 + 2 产物检查）和浏览器验收（英文界面、无语言选择器、主题切换、示例库查询与 CSV 导出、旧语言存储项不再生效），已合回 main。
- 2026-12-06 · 从 omnikit 迁移 SQLite Viewer，接入 React、Vite、Cloudflare Pages 和 GitHub Actions。已通过冻结锁文件安装、`make check` 和 Wrangler Pages 本地浏览器验收。

## Open Questions

- 首次生产发布需要确认 GitHub 远端、`sqlite-lens` Worker 名称可用、发布凭据，以及 `sqlite.omnikit.run` 从 Pages 切换到 Worker Custom Domain 的窗口。
