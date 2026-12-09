import type { ReactNode } from "react";
import en from "./en.json";

type StringPaths<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends readonly string[]
      ? never
      : `${K}.${StringPaths<T[K]>}`;
}[keyof T & string];

type ListPaths<T> = {
  [K in keyof T & string]: T[K] extends readonly string[]
    ? K
    : T[K] extends string
      ? never
      : `${K}.${ListPaths<T[K]>}`;
}[keyof T & string];

export type MessageKey = StringPaths<typeof en>;
export type MessageListKey = ListPaths<typeof en>;
export type MessageValues = Record<string, string | number>;
export type RichMessageValues = Record<string, ReactNode>;

function resolveNode(key: string): unknown {
  const segments = key.split(".");
  let node: unknown = en;
  for (const segment of segments) {
    node = (node as Record<string, unknown>)[segment];
  }
  return node;
}

export function t(key: MessageKey, values?: MessageValues): string {
  const template = resolveNode(key) as string;
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    name in values ? String(values[name]) : placeholder,
  );
}

export function tRich(key: MessageKey, values: RichMessageValues): ReactNode {
  const template = resolveNode(key) as string;
  const segments = template.split(/(\{\w+\})/g);
  if (segments.length === 1) return template;
  return segments.map((segment) => {
    const match = /^\{(\w+)\}$/.exec(segment);
    if (!match) return segment;
    const name = match[1];
    return name in values ? values[name] : segment;
  });
}

export function tList(key: MessageListKey): readonly string[] {
  return resolveNode(key) as readonly string[];
}
