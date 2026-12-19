import { Braces, Database, Globe, PanelsTopLeft } from "lucide-react";

export const PRODUCTS = [
  {
    key: "tools",
    href: "https://omnikit.run/",
    icon: Braces,
    keywords: "developer tools utilities",
  },
  {
    key: "sqlite",
    href: "https://sqlite.omnikit.run/",
    icon: Database,
    keywords: "sqlite lens sql database db sqlite3 query",
  },
  {
    key: "preflight",
    href: "https://preflight.omnikit.run/",
    icon: Globe,
    keywords: "preflight ip dns network ipv6 timezone",
  },
  {
    key: "tabs",
    href: "https://tabstation.omnikit.run/",
    icon: PanelsTopLeft,
    keywords: "tab station tabs chrome duplicate session",
  },
] as const;

export type Product = (typeof PRODUCTS)[number];
export const CURRENT_PRODUCT = "sqlite";
