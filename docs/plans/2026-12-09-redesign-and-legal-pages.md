# 重设计主题系统、Logo、文案与法务页面

依据 [sqlite-viewer spec](../specs/sqlite-viewer.md)。

## 目标

1. 升级视觉设计系统为精密袖珍仪器风格（Light 银锌机壳 / Dark 钨钢石墨 + A1 工业朱红基准色），补齐零闪烁明暗主题与严格 CSP SHA-256 哈希校验，升级 CodeMirror 为双态高对比 SQL 高亮，收敛为 Inter + JetBrains Mono 双字体。
2. 设计并落地 L1 精密分度页盘几何 Logo（`BrandMark`、`favicon.svg`、`og-image.svg`）。
3. 重构 Header、Tool Masthead、一体化 `.machined-frame` 工作台、空状态拖放舱与 Footer；用原生 `<details>` 与 `<dialog>` 替代 `@headlessui/react`。
4. 润色并增减 `src/i18n/en.json` 文案（去重、Sentence case、补漏、扩充应用场景 / 步骤 / 5 条 FAQ），并将存储键切换为独立前缀 `sqlv:th` 与 `sqlv:history`。
5. 新增 `/privacy`、`/terms` 法务页与 `404` 兜底页（版权 `OmniKit`，联系邮箱 `contact@omnikit.run`），实现轻量客户端路由与构建期静态预渲染。

## 验收标准

- `make check`（typecheck + vitest + build + `tests/build-artifacts.mjs`）全部通过。
- `tests/build-artifacts.mjs` 校验 `dist/index.html`、`dist/privacy.html`、`dist/terms.html`、`dist/404.html`、`dist/favicon.svg`、`dist/og-image.svg`、WASM、示例库以及 `dist/_headers` 中内联主题脚本的 SHA-256 CSP 哈希一致性。
- 浏览器实测桌面与移动端下的 Light/Dark 主题、无闪烁刷新、示例库加载、SQL 执行与导出、`/privacy` 与 `/terms` 页面切换及锚点目录。
