import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { pagePath, projects } from "./projects";
import { headHtml, SITE } from "./seo";
import { langPath, type Lang } from "./site";

// Готовые страницы для сборки: scripts/prerender.mjs раскладывает их по dist.
const langs = Object.keys(langPath) as Lang[];

export const pages = [undefined, ...projects].flatMap((project) =>
  langs.map((lang) => ({
    lang,
    path: pagePath(lang, project),
    url: SITE + pagePath(lang, project),
    head: headHtml(lang, project),
    body: renderToString(
      <StrictMode>
        <App initialLang={lang} project={project} />
      </StrictMode>,
    ),
  })),
);
