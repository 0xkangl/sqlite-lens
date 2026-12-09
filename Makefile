.DEFAULT_GOAL := help

.PHONY: help install dev preview typecheck test build check deploy index index-dry

help: ## 列出可用命令
	@awk 'BEGIN {FS = ":.*## "} /^[a-z-]+:.*## / {printf "  %-12s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## 按锁文件安装依赖
	pnpm install --frozen-lockfile

dev: ## 启动 Vite 开发服务器
	pnpm dev

preview: ## 预览生产构建
	pnpm preview

typecheck: ## 检查 TypeScript 类型
	pnpm typecheck

test: ## 运行 SQLite Lens 单元测试
	pnpm test

build: ## 生成 dist 静态文件
	pnpm build

check: typecheck test build ## 验证类型、测试和生产产物
	node --test tests/build-artifacts.mjs

deploy: ## 发布已验证的 dist 到 Cloudflare Workers 生产环境
	@: "$${CLOUDFLARE_ACCOUNT_ID:?Missing CLOUDFLARE_ACCOUNT_ID}" "$${CLOUDFLARE_API_TOKEN:?Missing CLOUDFLARE_API_TOKEN}"
	node --test tests/build-artifacts.mjs
	pnpm dlx wrangler@4.171.0 deploy

index: ## 从线上 sitemap 读取 URL 并提交 IndexNow
	node scripts/submit-indexnow.mjs

index-dry: ## 从线上 sitemap 生成 IndexNow 报告，不发送
	node scripts/submit-indexnow.mjs --dry-run
