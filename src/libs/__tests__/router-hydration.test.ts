import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { usePathname } from "../router";

// 渲染 hook 返回的 pathname；renderToString 使用 getServerSnapshot，
// 与 hydrateRoot 水合阶段使用的快照一致。
function Probe({ ssrPath }: { ssrPath?: string }) {
  return createElement("span", null, usePathname(ssrPath));
}

function render(ssrPath?: string): string {
  return renderToString(createElement(Probe, { ssrPath }));
}

function stubWindow(pathname: string) {
  vi.stubGlobal("window", {
    location: { pathname },
    addEventListener: () => {},
    removeEventListener: () => {},
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("usePathname 水合快照", () => {
  it.each<[string, string]>([
    ["/privacy", "/privacy"],
    ["/terms/", "/terms"],
    ["/404.html", "/404"],
    ["/", "/"],
  ])("浏览器无 ssrPath 时，location %j 的水合快照为 %j", (pathname, expected) => {
    stubWindow(pathname);
    expect(render()).toBe(`<span>${expected}</span>`);
  });

  it("显式传入 ssrPath 时优先于 window.location", () => {
    stubWindow("/terms");
    expect(render("/privacy")).toBe("<span>/privacy</span>");
  });

  it("无 window 且无 ssrPath 时回退为 /", () => {
    expect(typeof window).toBe("undefined");
    expect(render()).toBe("<span>/</span>");
  });

  it("无 window 但有 ssrPath 时使用 ssrPath（预渲染）", () => {
    expect(render("/terms/")).toBe("<span>/terms</span>");
  });
});
