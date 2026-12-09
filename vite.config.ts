import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  worker: { format: "es" },
  // 排除本地包缓存与任务工作树，避免重复收集其中的源码副本
  test: { exclude: [...configDefaults.exclude, ".pnpm-store/**", ".worktrees/**"] },
});
