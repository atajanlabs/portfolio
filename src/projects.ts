/*
  ПРОЕКТЫ НА САЙТЕ
  ================
  Чтобы добавить проект:
  1. Положи картинку в папку public/projects/ (например public/projects/crm.jpg).
     Лучше всего горизонтальный скриншот 1600×1000 (16:10), JPG или WebP до ~400 КБ.
  2. Скопируй блок-шаблон в конце этого файла, вставь его в список и заполни.
     В поле image пиши путь без "public": "/projects/crm.jpg".
  3. Сохрани и закоммить в main. GitHub сам соберёт и опубликует сайт.

  Порядок на сайте такой же, как порядок в списке. Поля с "?" необязательные.
  Если нет картинки, на сайте будет аккуратная обложка с названием проекта.
*/

export type Text = { ru: string; en?: string };

export interface ProjectLink {
  label: string; // "Сайт", "GitHub", "Google Play", "Telegram" ...
  url: string;
}

export interface Project {
  title: string;
  /** Тип проекта, коротко: "Android-приложение", "CRM-система", "Сайт" */
  type: Text;
  /** Год или период: "2025", "2024–2025" */
  year?: string;
  /** true, если проект ещё в разработке */
  inProgress?: boolean;
  /** 1–3 предложения: что это и что ты сделал */
  description: Text;
  /** Технологии */
  stack: string[];
  /** Путь к картинке из public/, например "/projects/crm.jpg" */
  image?: string;
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    title: "Carberk",
    type: { ru: "Android-приложение · маркетплейс", en: "Android app · marketplace" },
    inProgress: true,
    description: {
      ru: "Маркетплейс автомобилей для Туркменистана: мобильное приложение, API, панель модерации и фоновые задачи. Интерфейс на русском, туркменском и английском.",
      en: "A car marketplace for Turkmenistan: mobile app, API, moderation panel and background workers. Russian, Turkmen and English interfaces.",
    },
    stack: ["React Native", "Expo", "NestJS", "PostgreSQL", "TypeScript"],
    links: [{ label: "GitHub", url: "https://github.com/Carberk/carberk" }],
  },
  {
    title: "Atajan Labs",
    type: { ru: "Telegram-бот · админ-панель · API", en: "Telegram bot · admin panel · API" },
    description: {
      ru: "Платформа услуг: Telegram-бот с каталогом, заказами, поддержкой и оплатой через Stars, защищённая админ-панель и общий бэкенд с ролевым доступом.",
      en: "A services platform: Telegram bot with catalog, orders, support and Stars payments, a protected admin panel and a shared backend with role-based access.",
    },
    stack: ["NestJS", "Next.js", "PostgreSQL", "Redis", "Docker"],
    links: [{ label: "Сайт", url: "https://labs.atajan.org" }],
  },

  /* ШАБЛОН: скопируй, убери /* и *\/ вокруг, заполни.
  {
    title: "Название проекта",
    type: { ru: "CRM-система", en: "CRM system" },
    year: "2025",
    description: {
      ru: "Что это за проект и что именно ты сделал.",
      en: "What it is and what you built.",
    },
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    image: "/projects/my-project.jpg",
    links: [
      { label: "Сайт", url: "https://example.com" },
      { label: "GitHub", url: "https://github.com/w01kn3w/..." },
    ],
  },
  */
];
