import { useSyncExternalStore } from "react";

export type RouteKind = "home" | "privacy" | "terms" | "not-found";

export function normalizePath(pathname: string): string {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed === "/") return "/";
  const withoutTrailing = trimmed.replace(/\/+$/, "");
  if (!withoutTrailing) return "/";
  if (withoutTrailing === "/index.html") return "/";
  if (withoutTrailing.endsWith(".html")) {
    const stripped = withoutTrailing.slice(0, -5);
    return stripped || "/";
  }
  return withoutTrailing;
}

export function resolveRoute(pathname: string): RouteKind {
  const normalized = normalizePath(pathname);
  if (normalized === "/") return "home";
  if (normalized === "/privacy") return "privacy";
  if (normalized === "/terms") return "terms";
  return "not-found";
}

let listeners: Array<() => void> = [];

function emit() {
  for (const listener of listeners) listener();
}

let boundPopstate = false;

function ensurePopstateBound() {
  if (boundPopstate || typeof window === "undefined") return;
  boundPopstate = true;
  window.addEventListener("popstate", emit);
}

function subscribe(listener: () => void) {
  ensurePopstateBound();
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

function getSnapshot(): string {
  if (typeof window === "undefined") return "/";
  return normalizePath(window.location.pathname);
}

export function navigate(to: string) {
  if (typeof window === "undefined") return;
  const target = normalizePath(to);
  if (normalizePath(window.location.pathname) === target) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  window.history.pushState(null, "", target);
  window.scrollTo({ top: 0, behavior: "instant" });
  emit();
}

export function usePathname(ssrPath?: string): string {
  // 客户端水合时 React 使用 getServerSnapshot，必须与预渲染路径一致，否则触发 #418
  const getServerSnapshot = () => (ssrPath === undefined ? getSnapshot() : normalizePath(ssrPath));
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
