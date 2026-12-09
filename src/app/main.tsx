import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./app";
import "./globals.css";

const rootEl = document.getElementById("root")!;
if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}
