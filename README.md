# SQLite Lens

在线地址：`https://sqlite.omnikit.run`

在浏览器中打开 SQLite 数据库，查看表结构、运行只读 SQL，并导出 CSV 或 JSON。可以拖放本地文件，也可以从内置示例开始。数据库字节和查询在浏览器内处理，查询历史保存在当前站点的浏览器存储（`sqlv:history`），主题偏好使用 `sqlv:th` Cookie。

JSON 导出要求结果列名唯一。若 `JOIN` 查询返回两个 `id`，请用 `AS` 分别命名（如 `a.id AS artist_id, b.id AS album_id`）并重新运行查询。也可以直接导出 CSV，保留同名列及其全部值。

应用使用 React、TypeScript、Vite 和 sql.js，界面仅支持英语，提供明暗主题与预渲染的 `/privacy`、`/terms`、`/404.html` 静态页面。

通过 [Products 菜单](docs/specs/product-navigation.md)和页脚访问其他产品。触发下载后，可在新标签页打开对应的 CSV 转换器或 JSON 格式化工具，需自行选择数据。

## 本地运行

使用 Node.js 26 和 pnpm 12.21.0。

```sh
make install
make dev
```

打开 Vite 输出的本地地址。运行 `make check` 执行类型检查、单元测试、生产构建（含静态预渲染、`sitemap.xml` 与 `robots.txt`）和产物检查。运行 `make preview` 预览生成的 `dist/`。发布到 Cloudflare Workers 后，运行 `make index-dry` 预览、`make index` 向 IndexNow 提交线上 sitemap 中的 URL。

[Cloudflare Workers 部署、索引与回滚](./docs/deployment.md) · [项目约定](./AGENTS.md)
