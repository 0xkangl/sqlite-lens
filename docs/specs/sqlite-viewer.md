# SQLite Lens

首页提供独立部署的 SQLite Lens（`https://sqlite.omnikit.run`），保留拖放和选择本地文件、内置示例、结构浏览、SQL 编辑与执行、查询历史、结果分页和 CSV、JSON 导出。界面仅支持英语，采用精密仪器风格（阳极氧化银锌亮色 / PVD 钨钢石墨暗色 + 工业朱红基准色）与专属几何徽标（Datum Page Cylinder），仅加载 Inter 与 JetBrains Mono 两套可变字体。

## 主题、存储与安全契约

- 主题切换支持跟随系统与手动覆盖，使用首屏同步脚本与 `<meta name="color-scheme">` 消除明暗闪烁；当用户切换回与系统一致的主题时清除覆盖 Cookie。
- 浏览器存储使用独立站点前缀：主题 Cookie 为 `sqlv:th`，SQL 查询历史在 `localStorage` 中使用 `sqlv:history`（上限 50 条）。
- SQLite 通过静态站同源提供的 `sql.js` WebAssembly 和 Web Worker 在浏览器中运行。文件字节和 SQL 留在浏览器，不上传到任何服务器。编辑器只允许只读 SQL，输入文件保持原样。
- `public/_headers` 的 CSP 保持禁用 `'unsafe-inline'`，首屏同步主题脚本通过精确的 `'sha256-...'` 哈希放行。

## 查询结果导出

- JSON 每行输出一个对象，键与结果列名完全一致。按原字符串区分大小写和空白，保留空列名及 `__proto__` 等特殊名称。
- 当前结果非空且加载完成后，若有完全相同的列名，禁用 JSON 导出，列出重复名称并提示使用 `AS` 指定唯一别名。不得自动改名、下载不完整的 JSON 或显示 JSON 导出成功后的链接。空结果沿用空状态，不显示导出操作。
- JSON 序列化函数在处理行前检查列名，即使行数为零也拒绝重复列名。
- 表格和 CSV 按列位置保留全部值。执行 `SELECT 11 AS id, 22 AS id, 33 AS id_2;` 时两者均保留三列，JSON 导出提示 `id` 重复。将第二列改为 `other_id` 后重新执行，可导出含三个原值的 JSON。切换结果标签后按当前结果判断。

## 路由、Footer 与法务页面

- 站点提供 3 个主要路由与自定义 404 页：
  - `/`：SQLite Lens 工作台、技术说明与 FAQ
  - `/privacy`：隐私政策（含浏览器存储透明矩阵）
  - `/terms`：服务条款
  - `/404.html`：未匹配路径兜底页
- 全站底部展示统一 Footer，包含版权署名（`OmniKit`，链接到 `https://omnikit.run`）、`/terms`、`/privacy` 与联系邮箱 `contact@omnikit.run`。
- 文案集中存放在 `src/i18n/en.json`，由 `src/i18n/index.ts` 提供类型安全的取值函数，不引入国际化运行时。

## 构建与部署

沿用 React、TypeScript、Vite 和 pnpm。生产构建生成预渲染的静态页面（`dist/index.html`、`dist/privacy.html`、`dist/terms.html`、`dist/404.html`）以及同源 WASM、Worker、示例库、`favicon.svg` 与 `og-image.svg`。GitHub Actions 在拉取请求和 `main` 上验证同一构建流程，`main` 的验证产物由 Wrangler 作为静态资源发布到 Cloudflare Worker `sqlite-lens`。构建同时生成 `sitemap.xml`（`/`、`/privacy`、`/terms`）与 `robots.txt`，`make index` 向 IndexNow 提交线上 sitemap 的 URL。

验收覆盖：明暗主题与零闪烁、CSP 哈希匹配、独立存储键、从首页打开示例和本地数据库、查询与导出、`/privacy` 与 `/terms` 页面访问，以及 `make check` 全部单测和产物检查通过。
