// Записывает в dist готовый HTML главной и страниц проектов на каждом языке и sitemap.xml.
// Так текст видят и поисковики, которые не выполняют JavaScript.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pages } from "../node_modules/.prerender/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Не найдено в dist/index.html: ${pattern}`);
  return html.replace(pattern, () => value);
}

if (new Set(pages.map((page) => page.path)).size !== pages.length)
  throw new Error("Два проекта с одинаковым slug в src/projects.ts");

for (const { lang, path, head, body } of pages) {
  let html = replaceOnce(template, /<html lang="ru">/, `<html lang="${lang}">`);
  html = replaceOnce(html, /<!--seo-->[\s\S]*<!--\/seo-->/, head);
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}index.html`, html);
}

const urls = pages.map(({ url }) => `  <url><loc>${url}</loc></url>\n`).join("");
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`,
);
