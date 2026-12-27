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

import type { Lang } from "./site";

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

  // Подробный кейс на странице проекта. Все поля необязательные: пустых блоков на сайте не будет.
  /** Какую задачу нужно было решить */
  task?: Text;
  /** Что сделано, по частям */
  features?: { title: Text; text: Text }[];
  /** Что изменилось для клиента. Только настоящие факты и цифры. */
  result?: Text;
  /** Экраны проекта. Данные клиентов на них замени вымышленными. */
  gallery?: { image: string; caption: Text }[];
  /** Отзыв клиента, опубликованный с его согласия */
  review?: { quote: Text; author: string; role: Text };
}

/** Показывает русский текст, если перевода нет. */
export const pick = (text: Text, lang: Lang) => (lang !== "ru" && text[lang]) || text.ru;

export const projects: Project[] = [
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
    task: {
      ru: "Видеть, где едет каждая машина, и не ставить на неё отдельный GPS-трекер. А клиенту показывать, на каком этапе его груз.",
      tk: "Her ulagyň nirede barýandygyny aýratyn GPS enjamyny goýmazdan görmek. Müşderä bolsa ýüküniň haýsy tapgyrdadygyny görkezmek.",
      en: "See where every truck is without fitting it with a separate GPS tracker, and show clients what stage their cargo is at.",
    },
    features: [
      {
        title: { ru: "Водителю", tk: "Sürüjä", en: "For the driver" },
        text: {
          ru: "Открывает рейс по ссылке и проводит пальцем вправо, чтобы начать. Место передаётся только во время рейса. Интерфейс на русском и туркменском.",
          tk: "Gatnawy salgylanma arkaly açýar we başlamak üçin barmagyny saga süýşürýär. Ýerleşýän ýeri diňe gatnaw wagtynda iberilýär. Interfeýsi rus we türkmen dillerinde.",
          en: "Opens the trip from a link and swipes right to start. Location is shared only during the trip. The interface is in Russian and Turkmen.",
        },
      },
      {
        title: { ru: "Менеджеру", tk: "Menejere", en: "For the manager" },
        text: {
          ru: "Видит все машины на одной карте. Если машина молчит больше трёх часов, её подпись на карте краснеет.",
          tk: "Ähli ulaglary bir kartada görýär. Ulagdan üç sagatdan köp habar gelmese, kartadaky ýazgysy gyzarýar.",
          en: "Sees every truck on one map. If a truck has been silent for more than three hours, its label turns red.",
        },
      },
      {
        title: { ru: "Клиенту", tk: "Müşderä", en: "For the client" },
        text: {
          ru: "Получает в WhatsApp ссылку с открыткой и видит этап перевозки и примерное место груза. Менеджер отправляет сообщение одной кнопкой.",
          tk: "WhatsApp arkaly açyk hatly salgylanma alýar, daşamagyň tapgyryny we ýüküň takmynan ýerini görýär. Menejer habary bir düwme bilen iberýär.",
          en: "Gets a WhatsApp link with a postcard and sees the delivery stage and the cargo's approximate location. The manager sends the message with one button.",
        },
      },
    ],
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
    // TODO(Atajan): главный кейс. Нужны task, features, result, gallery (экраны CRM
    // с вымышленными данными) и review. Пример заполнения выше, у «Асуда маршрут».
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
