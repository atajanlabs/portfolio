# atajan.org

Личное портфолио. React + TypeScript + Vite, публикуется на GitHub Pages с домена atajan.org.

## Как добавить проект

1. Положи скриншот в `public/projects/` (горизонтальный, лучше 1600×1000, JPG/WebP до ~400 КБ).
2. Открой `src/projects.ts`, скопируй шаблон внизу файла и заполни: название, тип, описание, стек, картинка, ссылки.
3. Закоммить в `main`. GitHub Actions соберёт сайт и опубликует его за пару минут.

Это можно сделать прямо на github.com: «Add file → Upload files» для картинки и карандаш «Edit» для `src/projects.ts`.

Имя, почта, соцсети, стек и все тексты страницы лежат в `src/site.ts`.

## Локально

```sh
npm ci
npm run dev     # http://127.0.0.1:5173
npm run check   # линтер + сборка
```

## Структура

```
public/projects/   картинки проектов
src/projects.ts    список проектов
src/site.ts        контакты, стек, тексты RU/EN
src/App.tsx        страница
src/Orbit.tsx      анимированная сфера в первом экране
src/styles.css     стили
```

Шрифт Manrope распространяется по лицензии OFL (`public/fonts/Manrope-OFL.txt`).
