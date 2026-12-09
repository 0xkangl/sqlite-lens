export const SITE_NAME = "SQLite Lens";
export const COPYRIGHT_OWNER = "OmniKit";
export const COPYRIGHT_OWNER_URL = "https://omnikit.run";
export const CONTACT_EMAIL = "contact@omnikit.run";

export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://sqlite.omnikit.run").replace(
  /\/+$/,
  "",
);

export function siteUrl(path: string): string {
  const normalized = path === "/" ? "" : path;
  return SITE_URL ? `${SITE_URL}${normalized}` : path;
}
