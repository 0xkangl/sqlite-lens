import { describe, expect, it } from "vitest";
import { t } from "../../i18n";
import { buildHomeJsonLd, serializeJsonLd } from "../structured-data";

type JsonLdNode = Record<string, unknown>;

describe("buildHomeJsonLd", () => {
  it("returns a Schema.org graph containing WebApplication and FAQPage nodes", () => {
    const data = buildHomeJsonLd() as unknown as {
      "@context": string;
      "@graph": JsonLdNode[];
    };

    expect(data["@context"]).toBe("https://schema.org");
    expect(Array.isArray(data["@graph"])).toBe(true);

    const webApp = data["@graph"].find((node) => node["@type"] === "WebApplication");
    expect(webApp).toBeDefined();
    expect(webApp).toMatchObject({
      "@type": "WebApplication",
      "@id": "https://sqlite.omnikit.run/#app",
      name: "SQLite Lens",
      url: "https://sqlite.omnikit.run/",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      publisher: {
        "@type": "Organization",
        name: "OmniKit",
        url: "https://omnikit.run",
      },
    });
    expect(typeof webApp?.description).toBe("string");
    expect((webApp?.description as string).trim().length).toBeGreaterThan(0);
    expect(Array.isArray(webApp?.featureList)).toBe(true);
    expect((webApp?.featureList as unknown[]).length).toBeGreaterThan(0);
    for (const feature of webApp?.featureList as unknown[]) {
      expect(typeof feature).toBe("string");
      expect((feature as string).trim().length).toBeGreaterThan(0);
    }

    const faqPage = data["@graph"].find((node) => node["@type"] === "FAQPage");
    expect(faqPage).toBeDefined();
    expect(faqPage).toMatchObject({
      "@type": "FAQPage",
      "@id": "https://sqlite.omnikit.run/#faq",
      url: "https://sqlite.omnikit.run/",
    });

    const expectedFaqs = [
      { q: t("dbviewer.descriptions.faq1Q"), a: t("dbviewer.descriptions.faq1A") },
      { q: t("dbviewer.descriptions.faq2Q"), a: t("dbviewer.descriptions.faq2A") },
      { q: t("dbviewer.descriptions.faq3Q"), a: t("dbviewer.descriptions.faq3A") },
      { q: t("dbviewer.descriptions.faq4Q"), a: t("dbviewer.descriptions.faq4A") },
      { q: t("dbviewer.descriptions.faq5Q"), a: t("dbviewer.descriptions.faq5A") },
    ];

    const mainEntity = faqPage?.mainEntity as Array<{
      "@type": string;
      name: string;
      acceptedAnswer: { "@type": string; text: string };
    }>;
    expect(Array.isArray(mainEntity)).toBe(true);
    expect(mainEntity).toHaveLength(5);

    mainEntity.forEach((item, index) => {
      expect(item["@type"]).toBe("Question");
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(item.name).toBe(expectedFaqs[index].q);
      expect(item.acceptedAnswer["@type"]).toBe("Answer");
      expect(item.acceptedAnswer.text.trim().length).toBeGreaterThan(0);
      expect(item.acceptedAnswer.text).toBe(expectedFaqs[index].a);
    });
  });
});

describe("serializeJsonLd", () => {
  it("escapes < as \\u003c and preserves valid JSON round-trip", () => {
    const payload = {
      "@context": "https://schema.org",
      name: "Test </script><script>alert(1)</script>",
      nested: {
        html: "a < b",
      },
    };

    const serialized = serializeJsonLd(payload);

    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
    expect(JSON.parse(serialized)).toEqual(payload);
  });
});
