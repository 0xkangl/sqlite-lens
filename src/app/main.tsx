import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { IntlProvider, useTranslations } from "use-intl";
import { Database, Moon, Sun } from "lucide-react";
import DbViewerPage from "../features/dbviewer/dbviewer-page";
import { useTheme } from "../libs/theme";
import en from "../i18n/en.json";
import zhHans from "../i18n/zh-hans.json";
import zhHant from "../i18n/zh-hant.json";
import { Providers } from "./providers";
import "./globals.css";

const messages = { en, "zh-Hans": zhHans, "zh-Hant": zhHant };
type Locale = keyof typeof messages;

const languagePreferenceKey = "sqlite-viewer:locale";

function preferredLocale(): Locale {
  try {
    const saved = localStorage.getItem(languagePreferenceKey);
    if (saved === "en" || saved === "zh-Hans" || saved === "zh-Hant") return saved;
  } catch {
    // 隐私设置可能禁用站点存储，此时使用浏览器语言。
  }

  for (const language of navigator.languages) {
    if (/^en(?:-|$)/i.test(language)) return "en";
    if (/^zh(?:-|$)/i.test(language)) {
      return /^zh-(?:hant|tw|hk|mo)(?:-|$)/i.test(language) ? "zh-Hant" : "zh-Hans";
    }
  }
  return "en";
}

function Header({ locale, onChange }: { locale: Locale; onChange: (locale: Locale) => void }) {
  const t = useTranslations("site");
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-border-default bg-bg-surface">
      <div className="container mx-auto flex min-h-16 flex-wrap items-center justify-between gap-3 px-4 py-3">
        <h1 className="flex items-center gap-2 font-display text-xl font-semibold">
          <Database size={20} className="text-accent-cyan" aria-hidden="true" />
          {t("title")}
        </h1>
        <div className="flex items-center gap-2">
          <select
            aria-label={t("language")}
            className="rounded-md border border-border-default bg-bg-input px-2 py-1.5 text-sm"
            value={locale}
            onChange={(event) => onChange(event.currentTarget.value as Locale)}
          >
            <option value="en" lang="en">English</option>
            <option value="zh-Hans" lang="zh-Hans">简体中文</option>
            <option value="zh-Hant" lang="zh-Hant">繁體中文</option>
          </select>
          <button
            type="button"
            aria-label={t("theme")}
            className="rounded-md border border-border-default p-2 hover:bg-bg-input"
            onClick={toggleTheme}
          >
            {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

function App() {
  const [locale, setLocale] = useState(preferredLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = messages[locale].site.title;
  }, [locale]);

  function changeLocale(next: Locale) {
    setLocale(next);
    try {
      localStorage.setItem(languagePreferenceKey, next);
    } catch {
      // 仍可在当前页面使用所选语言。
    }
  }

  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      <Providers>
        <Header locale={locale} onChange={changeLocale} />
        <DbViewerPage />
      </Providers>
    </IntlProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
