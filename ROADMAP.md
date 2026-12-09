# Roadmap — sqlite-viewer

## Done

- 2026-12-09 · 移除多语言支持，仅保留英语（集中文案目录方案，见 [计划](./docs/plans/2026-12-09-remove-i18n.md)）。通过 `make check`（64 单测 + 2 产物检查）和浏览器验收（英文界面、无语言选择器、主题切换、示例库查询与 CSV 导出、旧语言存储项不再生效），已合回 main。
- 2026-12-06 · 从 omnikit 迁移 SQLite Viewer，接入 React、Vite、Cloudflare Pages 和 GitHub Actions。已通过冻结锁文件安装、`make check` 和 Wrangler Pages 本地浏览器验收。

## Open Questions

- 首次生产发布需要确认 GitHub 远端、目标 Pages 项目和发布凭据。
