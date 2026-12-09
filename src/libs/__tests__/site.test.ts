import { describe, expect, it } from "vitest";
import { SITE_NAME, SITE_URL, siteUrl } from "../site";

describe("site configuration", () => {
  it("exports SQLite Lens as SITE_NAME", () => {
    expect(SITE_NAME).toBe("SQLite Lens");
  });

  it("defaults SITE_URL to https://sqlite.omnikit.run when VITE_SITE_URL is unset", () => {
    expect(SITE_URL).toBe("https://sqlite.omnikit.run");
  });

  it.each<[string, string]>([
    ["/", "https://sqlite.omnikit.run"],
    ["/privacy", "https://sqlite.omnikit.run/privacy"],
  ])("builds siteUrl(%j) as %j", (path, expected) => {
    expect(siteUrl(path)).toBe(expected);
  });
});
