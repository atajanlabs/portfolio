import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { allPages, pagePath } from "./pages";
import { headHtml, SITE } from "./seo";
import { langPath, type Lang } from "./site";

// Готовые страницы для сборки: scripts/prerender.mjs раскладывает их по dist.
const langs = Object.keys(langPath) as Lang[];

export const pages = allPages.flatMap((page) =>
  langs.map((lang) => ({
    lang,
    path: pagePath(lang, page),
    url: SITE + pagePath(lang, page),
    head: headHtml(lang, page),
    body: renderToString(
      <StrictMode>
        <App initialLang={lang} page={page} />
      </StrictMode>,
    ),
  })),
);
