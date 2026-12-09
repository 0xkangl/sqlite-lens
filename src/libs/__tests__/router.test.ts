import { describe, expect, it } from "vitest";
import { normalizePath, resolveRoute } from "../router";

describe("normalizePath", () => {
  it.each<[string, string]>([
    ["", "/"],
    ["/", "/"],
    ["/index.html", "/"],
    ["/privacy", "/privacy"],
    ["/privacy/", "/privacy"],
    ["/privacy///", "/privacy"],
    ["/privacy.html", "/privacy"],
    ["/terms", "/terms"],
    ["/terms/", "/terms"],
    ["/terms.html", "/terms"],
    ["/tnc/privacy", "/tnc/privacy"],
    ["/unknown/", "/unknown"],
    ["/privacy/extra/", "/privacy/extra"],
  ])("normalizes %j to %j", (input, expected) => {
    expect(normalizePath(input)).toBe(expected);
  });
});

describe("resolveRoute", () => {
  it.each<[string, "home" | "privacy" | "terms" | "not-found"]>([
    ["/", "home"],
    ["", "home"],
    ["/index.html", "home"],
    ["/privacy", "privacy"],
    ["/privacy/", "privacy"],
    ["/privacy.html", "privacy"],
    ["/terms", "terms"],
    ["/terms/", "terms"],
    ["/terms.html", "terms"],
    ["/tnc/privacy", "not-found"],
    ["/unknown", "not-found"],
    ["/privacy/extra", "not-found"],
    ["/404.html", "not-found"],
  ])("resolves %j to %j", (input, expected) => {
    expect(resolveRoute(input)).toBe(expected);
  });
});
