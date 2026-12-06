# SQLite Viewer 迁移计划

依据[独立 SQLite Viewer 规格](../specs/sqlite-viewer.md)。

1. 迁移原 SQLite 逻辑测试，先验证独立站产物缺失时检查会失败。
2. 复制查看器和所需的依赖，构建独立首页、语言和主题入口。
3. 配置 GitHub Actions、Pages 部署命令与使用和回滚文档。
4. 运行类型检查、迁移测试、产物检查，并在浏览器中验证示例、本地文件、查询和导出。
