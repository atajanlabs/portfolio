// Записывает в dist готовый HTML для каждого языка: /, /tk/ и /en/.
// Так текст видят и поисковики, которые не выполняют JavaScript.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pages } from "../node_modules/.prerender/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Не найдено в dist/index.html: ${pattern}`);
  return html.replace(pattern, () => value);
}

for (const { lang, path, head, body } of pages) {
  let html = replaceOnce(template, /<html lang="ru">/, `<html lang="${lang}">`);
  html = replaceOnce(html, /<!--seo-->[\s\S]*<!--\/seo-->/, head);
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}index.html`, html);
}
