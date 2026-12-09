import { createRoot } from "react-dom/client";
import { Database, Moon, Sun } from "lucide-react";
import DbViewerPage from "../features/dbviewer/dbviewer-page";
import { useTheme } from "../libs/theme";
import { t } from "../i18n";
import { Providers } from "./providers";
import "./globals.css";

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-border-default bg-bg-surface">
      <div className="container mx-auto flex min-h-16 flex-wrap items-center justify-between gap-3 px-4 py-3">
        <h1 className="flex items-center gap-2 font-display text-xl font-semibold">
          <Database size={20} className="text-accent-cyan" aria-hidden="true" />
          {t("site.title")}
        </h1>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t("site.theme")}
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
  return (
    <Providers>
      <Header />
      <DbViewerPage />
    </Providers>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
