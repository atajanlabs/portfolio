/*
  ПРОЕКТЫ НА САЙТЕ
  ================
  Чтобы добавить проект:
  1. Положи картинку в папку public/projects/ (например public/projects/crm.jpg).
     Лучше всего горизонтальный скриншот 1600×1000 (16:10), JPG или WebP до ~400 КБ.
  2. Скопируй блок-шаблон в конце этого файла, вставь его в список и заполни.
     В поле image пиши путь без "public": "/projects/crm.jpg".
  3. Сохрани и закоммить в main. GitHub сам соберёт и опубликует сайт.

  У каждого проекта есть своя страница /projects/<slug>/ на трёх языках. Она и sitemap.xml
  создаются при сборке сами.

  Порядок на сайте такой же, как порядок в списке. Поля с "?" необязательные.
  Если нет картинки, на сайте будет аккуратная обложка с названием проекта.
*/

import { langPath, type Lang } from "./site";

/** Текст на трёх языках. Если перевода нет, показывается русский. */
export type Text = { ru: string; tk?: string; en?: string };

export interface ProjectLink {
  label: string; // "Сайт", "GitHub", "Google Play", "Telegram" ...
  url: string;
}

export interface Project {
  title: string;
  /** Адрес страницы проекта латиницей: "crm" даёт atajan.org/projects/crm/. После публикации не меняй. */
  slug: string;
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

/** Показывает русский текст, если перевода нет. */
export const pick = (text: Text, lang: Lang) => (lang !== "ru" && text[lang]) || text.ru;

/** Адрес главной или страницы проекта на нужном языке. */
export const pagePath = (lang: Lang, project?: Project) =>
  langPath[lang] + (project ? `projects/${project.slug}/` : "");

export function projectFromPath(pathname: string): Project | undefined {
  const slug = pathname.match(/\/projects\/([^/]+)/)?.[1];
  return projects.find((project) => project.slug === slug);
}

export const projects: Project[] = [
  {
    title: "Shop",
    slug: "shop",
    type: {
      ru: "Платформа интернет-магазинов",
      tk: "Onlaýn dükanlar platformasy",
      en: "Online store platform",
    },
    inProgress: true,
    image: "/projects/shop.jpg",
    description: {
      ru: "Платформа, где продавец одежды или косметики сам открывает интернет-магазин с телефона: товары, остатки, заказы и QR-код. Витрина на туркменском и русском, цены в манатах, оплата при получении. Для неё я сделал и рекламный сайт с 3D-прокруткой.",
      tk: "Egin-eşik ýa-da kosmetika satyjysynyň telefondan özi onlaýn dükan açyp bilýän platformasy: harytlar, galyndy, sargytlar we QR-kod. Dükan türkmen we rus dillerinde, bahalar manatda, töleg alanda. Onuň üçin 3D aýlanýan mahabat saýtyny hem döretdim.",
      en: "A platform where clothing and cosmetics sellers open their own online store from a phone: products, stock, orders and a QR code. Storefronts in Turkmen and Russian, prices in manat, payment on delivery. I also built its promo site with 3D scrolling.",
    },
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript", "Three.js"],
    links: [{ label: "shop.atajan.org", url: "https://shop.atajan.org" }],
  },
  {
    title: "Tayyn Hyzmat",
    slug: "tayyn-hyzmat",
    type: { ru: "Android-приложение", tk: "Android programmasy", en: "Android app" },
    inProgress: true,
    // TODO(Atajan): нужен скриншот. Положи его в public/projects/tayyn-hyzmat.jpg
    // (горизонтальный, 1600×1000) и раскомментируй строку ниже. Пока стоит обложка с названием.
    // image: "/projects/tayyn-hyzmat.jpg",
    description: {
      ru: "Мобильное приложение с собственным API, панелью модерации и фоновыми задачами. Интерфейс на русском, туркменском и английском.",
      tk: "Öz API-si, moderasiýa paneli we fonda işleýän prosesleri bolan mobil programma. Interfeýsi rus, türkmen we iňlis dillerinde.",
      en: "A mobile app with its own API, moderation panel and background workers. Russian, Turkmen and English interfaces.",
    },
    stack: ["React Native", "Expo", "NestJS", "PostgreSQL", "TypeScript"],
  },
  {
    title: "Асуда маршрут",
    slug: "asuda-marshrut",
    type: {
      ru: "Android-приложение · GPS",
      tk: "Android programmasy · GPS",
      en: "Android app · GPS",
    },
    inProgress: true,
    image: "/projects/asuda-marshrut.jpg",
    description: {
      ru: "Приложение для водителей «Асуда Дунья»: во время рейса телефон сам передаёт место машины, поэтому отдельный GPS-трекер не нужен. Менеджер видит все машины на одной карте, а клиент получает в WhatsApp ссылку, где видны этап перевозки и примерное место груза.",
      tk: "«Asuda Dünýä» sürüjileri üçin programma: gatnaw wagtynda telefon ulagyň ýerini özi iberýär, şonuň üçin aýratyn GPS enjamy gerek däl. Menejer ähli ulaglary bir kartada görýär, müşderi bolsa WhatsApp arkaly salgylanma alyp, daşamagyň tapgyryny we ýüküň takmynan ýerini görýär.",
      en: "An app for Asuda Dunya drivers: during a trip the phone itself shares the truck's location, so no separate GPS tracker is needed. Managers see every truck on one map, and clients get a WhatsApp link showing the delivery stage and the cargo's approximate location.",
    },
    stack: [],
  },
  {
    title: "Asuda Dunya",
    slug: "asuda-dunya",
    type: {
      ru: "CRM · внутренний портал · почта",
      tk: "CRM · içerki portal · poçta",
      en: "CRM · internal portal · email",
    },
    description: {
      ru: "CRM-система, внутренний портал для сотрудников и корпоративная почта для международной логистической компании «Асуда Дунья».",
      tk: "«Asuda Dünýä» halkara logistika kompaniýasy üçin CRM ulgamy, işgärler üçin içerki portal we korporatiw poçta.",
      en: "A CRM system, an internal staff portal and corporate email for Asuda Dunya, an international logistics company.",
    },
    stack: [],
    image: "/projects/asuda-dunya.jpg",
    links: [{ label: "asudadunya.com", url: "https://asudadunya.com" }],
  },
  {
    title: "TagStyle",
    slug: "tagstyle",
    type: {
      ru: "Интернет-магазин · доработка",
      tk: "Onlaýn dükan · kämilleşdirme",
      en: "Online store · improvements",
    },
    description: {
      ru: "Доработка сайта магазина пришивных бирок и наклеек для одежды. Заказ с Kwork.",
      tk: "Egin-eşik üçin tikilýän belgileri we ýelmeşdirilýän nakleýkalary satýan dükanyň saýtyny kämilleşdirmek. Kwork arkaly gelen sargyt.",
      en: "Improvements to an online store for sew-in clothing labels and stickers. A Kwork client project.",
    },
    stack: [],
    image: "/projects/tagstyle.jpg",
    links: [{ label: "tagstyle.ru", url: "https://tagstyle.ru" }],
  },
  {
    title: "Atajan Labs",
    slug: "atajan-labs",
    type: {
      ru: "Telegram-бот · админ-панель · API",
      tk: "Telegram bot · admin panel · API",
      en: "Telegram bot · admin panel · API",
    },
    description: {
      ru: "Платформа услуг: Telegram-бот с каталогом, заказами, поддержкой и оплатой через Stars, защищённая админ-панель и общий бэкенд с ролевым доступом.",
      tk: "Hyzmatlar platformasy: katalog, sargytlar, goldaw we Stars arkaly töleg bilen Telegram bot, goralan admin panel we rollara esaslanýan umumy backend.",
      en: "A services platform: Telegram bot with catalog, orders, support and Stars payments, a protected admin panel and a shared backend with role-based access.",
    },
    stack: ["NestJS", "Next.js", "PostgreSQL", "Redis", "Docker"],
    // TODO(Atajan): нужен скриншот бота или админки: public/projects/atajan-labs.jpg,
    // потом раскомментируй строку ниже. labs.atajan.org сейчас открывает только вход,
    // поэтому обложка-заглушка ссылкой не сделана; можно дать ссылку на бота или демо.
    // image: "/projects/atajan-labs.jpg",
    links: [{ label: "labs.atajan.org", url: "https://labs.atajan.org" }],
  },

  /* ШАБЛОН: скопируй, убери /* и *\/ вокруг, заполни.
  {
    title: "Название проекта",
    slug: "my-project",
    type: { ru: "CRM-система", tk: "CRM ulgamy", en: "CRM system" },
    year: "2025",
    description: {
      ru: "Что это за проект и что именно ты сделал.",
      tk: "Taslama näme hakda we onda näme etdiň.",
      en: "What it is and what you built.",
    },
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    image: "/projects/my-project.jpg",
    links: [
      { label: "Сайт", url: "https://example.com" },
      { label: "GitHub", url: "https://github.com/atajanlabs/..." },
    ],
  },
  */
];
