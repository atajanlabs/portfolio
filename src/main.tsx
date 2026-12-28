import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { startAnalytics } from "./analytics";
import { pageFromPath } from "./pages";
import { langFromPath } from "./site";
import "./styles.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App
      initialLang={langFromPath(window.location.pathname)}
      page={pageFromPath(window.location.pathname)}
    />
  </StrictMode>
);

// В сборке HTML уже готов (scripts/prerender.mjs), в npm run dev страница пустая.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

startAnalytics();
