# 独立 SQLite Viewer

首页提供从 omnikit 迁移的 SQLite Viewer。保留拖放和选择本地文件、内置示例、结构浏览、SQL 编辑与执行、查询历史、结果分页和 CSV、JSON 导出。界面保留英语、简体中文、繁体中文和明暗主题。独立入口的导航仅提供语言和主题设置。

SQLite 通过静态站同源提供的 sql.js WebAssembly 和 Web Worker 在浏览器中运行。文件字节和 SQL 留在浏览器。查询历史保存在当前站点的浏览器存储。编辑器只允许只读 SQL，输入文件保持原样。

沿用 React、TypeScript、Vite 和 pnpm。GitHub Actions 在拉取请求和 main 上验证同一构建流程，main 的验证产物可由 Wrangler 上传到独立的 Cloudflare Pages 项目。

验收覆盖从首页打开示例和本地数据库、查询与导出，确认发布产物包含首页、Worker、WASM 和示例文件，并检查 CI 的分支和部署入口。
