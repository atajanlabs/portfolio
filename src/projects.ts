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
  /**
   * Картинки проекта, у каждого языка может быть своя. На настоящих экранах замени данные
   * клиентов вымышленными. Если это рисунок, а не снимок экрана, так и напиши в подписи.
   */
  gallery?: { image: Text; caption: Text }[];
  /** Отзыв клиента, опубликованный с его согласия */
  review?: { quote: Text; author: string; role: Text };
}

/** Показывает русский текст, если перевода нет. */
export const pick = (text: Text, lang: Lang) => (lang !== "ru" && text[lang]) || text.ru;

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
    image: "/projects/tayyn-hyzmat.jpg",
    description: {
      ru: "Такси, еда, курьер, мастер на дом и услуги для бизнеса в одном приложении. С собственным сервером и админ-панелью. Интерфейс на русском и туркменском.",
      tk: "Taksi, nahar, kurýer, öý ussasy we iş üçin hyzmatlar bir programmada. Öz serweri we admin paneli bilen. Interfeýsi rus we türkmen dillerinde.",
      en: "Taxi, food, courier, home repairs and business services in one app, with its own server and admin panel. Russian and Turkmen interfaces.",
    },
    features: [
      {
        title: { ru: "Клиенту", tk: "Müşderä", en: "For the client" },
        text: {
          ru: "Выбирает услугу, видит цену до заказа и следит за выполнением. Машину такси видно на карте, к вызову мастера можно приложить фото.",
          tk: "Hyzmaty saýlaýar, bahasyny sargytdan öň görýär we ýerine ýetirilişine gözegçilik edýär. Taksi kartada görünýär, ussa çagyranda surat goşup bolýar.",
          en: "Picks a service, sees the price before ordering and follows progress. The taxi is shown on the map, and a photo can be added when calling a repair person.",
        },
      },
      {
        title: { ru: "Водителю и мастеру", tk: "Sürüjä we ussa", en: "For drivers and repair people" },
        text: {
          ru: "У каждого своё Android-приложение. Приложение водителя сохраняет действия без связи и отправляет их, когда она появляется.",
          tk: "Her biriniň öz Android programmasy bar. Sürüjiniň programmasy aragatnaşyk ýok wagty hereketleri ýatda saklaýar we aragatnaşyk dörände iberýär.",
          en: "Each has a separate Android app. The driver app saves actions while offline and sends them once the connection is back.",
        },
      },
      {
        title: { ru: "Диспетчеру", tk: "Dispetçere", en: "For the dispatcher" },
        text: {
          ru: "Веб-панель, в которой видно заказы, водителей и тарифы.",
          tk: "Sargytlar, sürüjiler we nyrhlar görünýän web panel.",
          en: "A web panel with orders, drivers and pricing.",
        },
      },
    ],
    gallery: [
      {
        image: { ru: "/projects/tayyn-hyzmat-orders.jpg" },
        caption: {
          ru: "Экраны приложения: заказ курьера и вызов мастера.",
          tk: "Programmanyň ekranlary: kurýer sargyt etmek we ussa çagyrmak.",
          en: "App screens: ordering a courier and calling a plumber.",
        },
      },
    ],
    stack: ["Kotlin", "Jetpack Compose", "NestJS", "PostgreSQL", "Next.js", "TypeScript"],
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
    task: {
      ru: "Раньше компания работала в готовом сервисе для логистов, который купила. Нужна была своя система, сделанная под её работу.",
      tk: "Öň kompaniýa logistler üçin satyn alnan taýýar hyzmatda işleýärdi. Oňa öz işine görä edilen ulgam gerekdi.",
      en: "The company used to work in a ready-made logistics service it had bought. It needed its own system, built around its work.",
    },
    features: [
      {
        title: { ru: "CRM", tk: "CRM", en: "CRM" },
        text: {
          ru: "Собственная система компании, которая заменила готовый сервис.",
          tk: "Taýýar hyzmatyň ornuny tutan, kompaniýanyň öz ulgamy.",
          en: "The company's own system, which replaced the ready-made service.",
        },
      },
      {
        title: { ru: "Внутренний портал", tk: "Içerki portal", en: "Internal portal" },
        text: {
          ru: "Отдельное рабочее место для сотрудников компании.",
          tk: "Kompaniýanyň işgärleri üçin aýratyn iş ýeri.",
          en: "A separate workspace for the company's staff.",
        },
      },
      {
        title: { ru: "Корпоративная почта", tk: "Korporatiw poçta", en: "Corporate email" },
        text: {
          ru: "Рабочая почта компании для сотрудников.",
          tk: "Işgärler üçin kompaniýanyň iş poçtasy.",
          en: "Company email for the staff.",
        },
      },
    ],
    result: {
      ru: "Компания перешла с готового сервиса на свою систему. Сейчас в ней работают около 20 сотрудников.",
      tk: "Kompaniýa taýýar hyzmatdan öz ulgamyna geçdi. Häzir onda 20-ä golaý işgär işleýär.",
      en: "The company moved from the ready-made service to its own system. About 20 employees work in it today.",
    },
    gallery: [
      {
        image: {
          ru: "/projects/asuda-dunya-flow-ru.jpg",
          tk: "/projects/asuda-dunya-flow-tk.jpg",
          en: "/projects/asuda-dunya-flow-en.jpg",
        },
        caption: {
          ru: "Что изменилось: вместо готового сервиса своя система.",
          tk: "Näme üýtgedi: taýýar hyzmatyň ýerine öz ulgamy.",
          en: "What changed: its own system instead of a ready-made service.",
        },
      },
      {
        image: {
          ru: "/projects/asuda-dunya-board-ru.jpg",
          tk: "/projects/asuda-dunya-board-tk.jpg",
          en: "/projects/asuda-dunya-board-en.jpg",
        },
        caption: {
          ru: "Пример доски перевозок в CRM для логистики. Это рисунок, а не снимок экрана системы, данные вымышлены.",
          tk: "Logistika CRM-indäki gatnawlar tagtasynyň mysaly. Bu ulgamyň ekran suraty däl-de, çekilen surat, maglumatlar oýlanyp tapylan.",
          en: "An example of a shipment board in a logistics CRM. This is a drawing, not a screenshot of the system, and the data is made up.",
        },
      },
    ],
    // TODO(Atajan): замени рисунок доски настоящими экранами CRM и добавь review, когда будет отзыв.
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
    // потом раскомментируй строку ниже.
    // image: "/projects/atajan-labs.jpg",
    // Ссылка убрана: 27.12.2026 labs.atajan.org не открывался. Когда заработает, верни:
    // links: [{ label: "labs.atajan.org", url: "https://labs.atajan.org" }],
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
