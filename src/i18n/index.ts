import en from "./en.json";

type LeafPaths<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${LeafPaths<T[K]>}`;
}[keyof T & string];

export type MessageKey = LeafPaths<typeof en>;

export type MessageValues = Record<string, string | number>;

export function t(key: MessageKey, values?: MessageValues): string {
  const segments = key.split(".");
  let node: unknown = en;
  for (const segment of segments) {
    node = (node as Record<string, unknown>)[segment];
  }
  const template = node as string;
  if (!values) return template;
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    name in values ? String(values[name]) : placeholder,
  );
}
