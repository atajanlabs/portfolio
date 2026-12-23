import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { headHtml } from "./seo";
import { langPath, type Lang } from "./site";

// Готовые страницы для сборки: scripts/prerender.mjs раскладывает их по dist.
export const pages = (Object.keys(langPath) as Lang[]).map((lang) => ({
  lang,
  path: langPath[lang],
  head: headHtml(lang),
  body: renderToString(
    <StrictMode>
      <App initialLang={lang} />
    </StrictMode>,
  ),
}));
