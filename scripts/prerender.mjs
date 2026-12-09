import { mkdtemp, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const directory = await mkdtemp(resolve("node_modules/.prerender-"));
try {
  await build({
    build: {
      ssr: "scripts/static-pages.tsx",
      outDir: directory,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "entry.mjs" } },
    },
    logLevel: "warn",
  });
  const { generate } = await import(pathToFileURL(join(directory, "entry.mjs")).href);
  await generate(resolve("dist"));
} finally {
  await rm(directory, { recursive: true, force: true });
}
