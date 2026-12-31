import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ExportButtons } from "../ExportButtons";

function renderExports(names: string[], done = true) {
  const columns = names.map((name) => ({ name, declaredType: null }));
  const rows = [names.map((_, i) => i + 1)];
  const html = renderToStaticMarkup(
    <ExportButtons columns={columns} rows={rows} done={done} onLoadAll={() => {}} />,
  );
  const text = (markup: string) => markup.replace(/<[^>]*>/g, " ").trim();
  const disabled = new Map<string, boolean>();
  for (const [, attributes, content] of html.matchAll(/<button\b([^>]*)>(.*?)<\/button>/gs)) {
    disabled.set(text(content), /\sdisabled(?:=|\s|$)/.test(attributes));
  }
  return { disabled, message: text(html) };
}

describe("ExportButtons", () => {
  it("disables only JSON and lists each name that needs an alias once", () => {
    const { disabled, message } = renderExports([
      "order_id", "amount", "sku", "order_id", "sku", "sku",
    ]);

    expect(disabled.get("Export CSV")).toBe(false);
    expect(disabled.get("Export JSON")).toBe(true);
    expect(message.match(/\border_id\b/g)).toHaveLength(1);
    expect(message.match(/\bsku\b/g)).toHaveLength(1);
    expect(message).not.toContain("amount");
    expect(message).toMatch(/\bAS\b/);
  });

  it("disables JSON when the repeated name is an empty string", () => {
    const { disabled, message } = renderExports(["", "id", ""]);

    expect(disabled.get("Export CSV")).toBe(false);
    expect(disabled.get("Export JSON")).toBe(true);
    expect(message).toMatch(/\bAS\b/);
  });

  it("enables both formats for distinct column names", () => {
    const { disabled, message } = renderExports(["id", "ID", "__proto__"]);

    expect(disabled.get("Export CSV")).toBe(false);
    expect(disabled.get("Export JSON")).toBe(false);
    expect(message).not.toMatch(/duplicate/i);
  });

  it("keeps only the CSV action while results are still loading", () => {
    const { disabled } = renderExports(["id", "id", "id_2"], false);

    expect(disabled.get("Export CSV")).toBe(false);
    expect(disabled.has("Export JSON")).toBe(false);
  });
});
