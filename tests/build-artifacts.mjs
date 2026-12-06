import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const dist = new URL("../dist/", import.meta.url);

test("the production homepage and SQLite worker link to deployable assets", async () => {
  const homepage = new URL("index.html", dist);
  assert.ok(existsSync(homepage), "the build must publish dist/index.html");

  const html = await readFile(homepage, "utf8");
  const entryPath = html.match(/<script\b[^>]*\bsrc="(\/assets\/[^"]+\.js)"/)?.[1];
  assert.match(html, /<title>SQLite Viewer<\/title>/i);
  assert.ok(entryPath, "the homepage must link to the built application");
  assert.ok(existsSync(new URL(entryPath.slice(1), dist)), "the entry must exist");

  const assets = new URL("assets/", dist);
  const scripts = (await readdir(assets)).filter((file) => file.endsWith(".js"));
  const bundles = await Promise.all(
    scripts.map((file) => readFile(new URL(file, assets), "utf8")),
  );
  const wasmPaths = bundles
    .filter((bundle) => bundle.includes("WebAssembly"))
    .flatMap((bundle) => bundle.match(/\/assets\/sql-wasm-browser-[\w-]+\.wasm/g) ?? []);
  const [wasmPath] = new Set(wasmPaths);

  assert.ok(wasmPath, "the SQLite worker must link to versioned, same-origin WASM");
  const wasm = await readFile(new URL(wasmPath.slice(1), dist));

  assert.ok(WebAssembly.validate(wasm), "the worker's WASM response must be loadable");
});

test("the production build serves the sample SQLite database", async () => {
  const samplePath = new URL("dbviewer/sample.db", dist);
  assert.ok(existsSync(samplePath), "the sample database must be published");

  const sample = await readFile(samplePath);

  assert.equal(sample.subarray(0, 16).toString(), "SQLite format 3\0");
});
