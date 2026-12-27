// Личные данные и тексты сайта. Меняй здесь, компоненты трогать не нужно.

export const profile = {
  name: "Atajan",
  email: "info@atajan.org",
  github: "https://github.com/atajanlabs",
  instagram: "https://www.instagram.com/annaberdi_yev/",
  linkedin: "https://www.linkedin.com/in/atajanlabs/",
  phone: "+99361581860",
  phoneDisplay: "+993 61 58 18 60",
  whatsapp: "https://wa.me/99361581860",
  telegram: "https://t.me/annaberdi_yev",
  source: "https://github.com/atajanlabs/portfolio",
};

/** Номер счётчика Яндекс Метрики (metrika.yandex.ru). Пока null, счётчик выключен. */
export const metrikaId: number | null = null;

export const stack = [
  "TypeScript",
  "React",
  "React Native",
  "Next.js",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Linux",
  "Nginx",
  "Git",
];

export type Lang = "ru" | "tk" | "en";

/** У каждого языка свой адрес, чтобы поисковики видели все три версии. */
export const langPath: Record<Lang, string> = { ru: "/", tk: "/tk/", en: "/en/" };

export function langFromPath(pathname: string): Lang {
  const first = pathname.split("/")[1];
  return first === "tk" || first === "en" ? first : "ru";
}

/** Подписи на переключателе языка. "tk" — код туркменского языка, на кнопке пишем TM. */
export const langLabel: Record<Lang, string> = { ru: "ru", tk: "tm", en: "en" };

/*
  УСЛУГИ И ЦЕНЫ (блок «Услуги» на сайте)
  ======================================
  Цена «от» задаётся в долларах (usd). На русской и английской версиях показываются доллары,
  на туркменской — манаты по курсу USD_TO_TMT (1 $ = 20 манат), считается автоматически.
  days: минимальный срок в днях (null = «обсуждаем»). monthly: true для оплаты каждый месяц.
  negotiable: true — рядом с ценой пишется «по договору».
  Чтобы добавить услугу: добавь id в OfferId, цену сюда и тексты в offers для всех трёх языков.
*/
export const USD_TO_TMT = 20;

export type OfferId =
  | "landing"
  | "business"
  | "store"
  | "webapp"
  | "mobile"
  | "improve"
  | "support";

export const offerPrices: Record<
  OfferId,
  { usd: number | null; days: number | null; monthly?: boolean; negotiable?: boolean }
> = {
  landing: { usd: 200, days: null },
  business: { usd: 400, days: null },
  store: { usd: 550, days: null, negotiable: true },
  webapp: { usd: 550, days: null },
  mobile: { usd: 550, days: null, negotiable: true },
  improve: { usd: 100, days: null },
  support: { usd: 50, days: null, monthly: true },
};

/** Тексты услуги на одном языке. Цены не здесь, а в offerPrices выше. */
export interface Offer {
  id: OfferId;
  title: string;
  text: string;
  includes: string[];
}

export const copy = {
  ru: {
    fullName: "Атаджан Аннабердиев",
    nav: { work: "Работы", services: "Услуги", about: "Обо мне", contact: "Контакт" },
    prompt: "whoami",
    role: "Full-stack разработчик · 4 года опыта",
    location: "Ашхабад, Туркменистан",
    lead: "Делаю мобильные приложения, бэкенды и веб-системы целиком: от схемы базы данных до интерфейса и деплоя на сервер.",
    now: "сейчас",
    nowText: "разрабатываю Tayyn Hyzmat, Android-приложение",
    ctaWork: "Смотреть работы",
    ctaContact: "Написать мне",
    workTitle: "Работы",
    inProgress: "в разработке",
    projectPage: "Страница проекта",
    allWork: "Все работы",
    otherWork: "Другие работы",
    servicePage: "Подробнее об услуге",
    allServices: "Все услуги",
    otherServices: "Другие услуги",
    fitsTitle: "Когда это нужно",
    prepareTitle: "Что подготовить к разговору",
    prepareNote: "Если чего-то нет, это не страшно: разберёмся вместе.",
    pricesTitle: "Стоимость",
    examplesTitle: "Примеры работ",
    faqTitle: "Частые вопросы",
    askWhatsApp: "Написать в WhatsApp",
    askTelegram: "Написать в Telegram",
    askText: "Здравствуйте! Пишу с сайта atajan.org. Меня интересует услуга:",
    taskTitle: "Задача",
    featuresTitle: "Что сделано",
    resultTitle: "Результат",
    galleryTitle: "Наглядно",
    reviewTitle: "Отзыв клиента",
    analyticsNote: "Сайт считает посещения с помощью Яндекс Метрики и файлов cookie",
    doTitle: "Что я делаю",
    services: [
      {
        title: "Мобильные приложения",
        text: "Android и iOS на React Native и Expo, с общим кодом и нормальной архитектурой.",
      },
      {
        title: "Бэкенд и API",
        text: "NestJS, PostgreSQL, Redis, авторизация, очереди, платежи и интеграции.",
      },
      {
        title: "Веб и автоматизация",
        text: "Сайты, CRM и админ-панели, Telegram-боты, настройка серверов и деплой.",
      },
    ],
    servicesTitle: "Услуги",
    servicesLead:
      "Что можно заказать. Точную стоимость и сроки назову после короткого разговора о задаче.",
    priceLabel: "Стоимость",
    timeLabel: "Срок",
    priceEmpty: "по запросу",
    timeEmpty: "обсуждаем",
    monthly: "ежемесячно",
    negotiable: "по договору",
    offers: [
      {
        id: "landing",
        title: "Лендинг",
        text: "Одна страница о вашем бизнесе или акции: что предлагаете, цены, контакты и кнопка заявки.",
        includes: ["Адаптив под телефон", "Кнопки WhatsApp и Telegram", "Подключение домена"],
      },
      {
        id: "business",
        title: "Многостраничный сайт",
        text: "Несколько страниц: о компании, услуги, работы и контакты. На русском, туркменском и английском, если нужно.",
        includes: ["Несколько языков", "Карта и контакты", "Форма заявки"],
      },
      {
        id: "store",
        title: "Интернет-магазин или каталог",
        text: "Товары с ценами и фото, корзина или заявка, панель, где вы сами меняете ассортимент.",
        includes: ["Админ-панель", "Заказы в Telegram", "Поиск и фильтры"],
      },
      {
        id: "webapp",
        title: "Веб-приложение или система с админкой",
        text: "CRM, учёт заявок и клиентов, панели для сотрудников, Telegram-боты для заказов.",
        includes: ["Роли и доступы", "Интеграции", "Настройка сервера"],
      },
      {
        id: "mobile",
        title: "Мобильное приложение",
        text: "Android и iOS на React Native с собственным бэкендом и панелью управления.",
        includes: ["Android и iOS", "API и база данных", "Публикация в магазинах"],
      },
      {
        id: "improve",
        title: "Доработка сайта",
        text: "Исправлю ошибки, ускорю загрузку, добавлю разделы или новый язык на уже готовый сайт.",
        includes: ["Исправление ошибок", "Скорость загрузки", "Новые разделы"],
      },
      {
        id: "support",
        title: "Поддержка",
        text: "Слежу, чтобы сайт работал, обновляю тексты и цены, делаю мелкие правки каждый месяц.",
        includes: ["Резервные копии", "Мелкие правки", "Обновление контента"],
      },
    ] satisfies Offer[],
    processTitle: "Как я работаю",
    process: [
      {
        title: "Разговор",
        text: "Вы рассказываете о задаче, я задаю вопросы и предлагаю решение.",
      },
      {
        title: "Оценка",
        text: "Называю стоимость, срок и что входит в работу. Договариваемся об условиях.",
      },
      {
        title: "Разработка",
        text: "Показываю промежуточные результаты, вы вносите правки по ходу.",
      },
      {
        title: "Запуск",
        text: "Выкладываю на сервер или в магазин приложений и помогаю после запуска.",
      },
    ],
    // TODO(Atajan): если хочешь, добавь сюда условия оплаты (предоплата, этапы) и поддержку после запуска.
    aboutTitle: "Обо мне",
    about:
      "Я Атаджан Аннабердиев, программист и full-stack разработчик из Ашхабада, пишу код 4 года. Мне интересно доводить продукт до конца самому: спроектировать данные, написать API, собрать интерфейс и выкатить всё на сервер. Беру проекты целиком или подключаюсь к команде.",
    contactTitle: "Есть задача?",
    contactText: "Расскажите о проекте в паре строк, и обсудим детали.",
    copy: "Копировать",
    copied: "Скопировано",
    source: "Исходный код",
  },
  // Туркменский текст вычитан; строки, где формулировку стоит подтвердить, перечислены в PR.
  tk: {
    fullName: "Atajan Annaberdiyev",
    nav: { work: "Işlerim", services: "Hyzmatlar", about: "Men barada", contact: "Aragatnaşyk" },
    prompt: "whoami",
    role: "Full-stack programmist · 4 ýyllyk tejribe",
    location: "Aşgabat, Türkmenistan",
    lead: "Mobil programmalary, backendi we web ulgamlaryny başdan ahyryna çenli döredýärin: maglumat bazasynyň gurluşyndan interfeýse we serwere ýerleşdirmäge çenli.",
    now: "häzir",
    nowText: "Tayyn Hyzmat Android programmasyny işläp düzýärin",
    ctaWork: "Işlerime serediň",
    ctaContact: "Maňa ýazyň",
    workTitle: "Işlerim",
    inProgress: "işlenilýär",
    projectPage: "Taslamanyň sahypasy",
    allWork: "Ähli işlerim",
    otherWork: "Beýleki işlerim",
    servicePage: "Hyzmat barada giňişleýin",
    allServices: "Ähli hyzmatlar",
    otherServices: "Beýleki hyzmatlar",
    fitsTitle: "Haçan gerek",
    prepareTitle: "Gürrüňdeşlige näme taýýarlamaly",
    prepareNote: "Bir zat ýok bolsa, alada etmäň: bile anyklarys.",
    pricesTitle: "Bahasy",
    examplesTitle: "Işlerimden mysallar",
    faqTitle: "Köp soralýan soraglar",
    askWhatsApp: "WhatsApp-da ýazyň",
    askTelegram: "Telegramda ýazyň",
    askText: "Salam! atajan.org saýtyndan ýazýaryn. Meni gyzyklandyrýan hyzmat:",
    taskTitle: "Mesele",
    featuresTitle: "Näme edildi",
    resultTitle: "Netije",
    galleryTitle: "Suratlarda",
    reviewTitle: "Müşderiniň pikiri",
    analyticsNote: "Saýt girişleri Ýandeks Metrika we cookie faýllary arkaly hasaplaýar",
    doTitle: "Näme edýärin",
    services: [
      {
        title: "Mobil programmalar",
        text: "React Native we Expo bilen Android we iOS üçin: umumy kod we arassa arhitektura.",
      },
      {
        title: "Backend we API",
        text: "NestJS, PostgreSQL, Redis, awtorizasiýa, nobatlar, tölegler we integrasiýalar.",
      },
      {
        title: "Web we awtomatizasiýa",
        text: "Saýtlar, CRM we admin panelleri, Telegram botlar, serweri sazlamak we saýty ýerleşdirmek.",
      },
    ],
    servicesTitle: "Hyzmatlar",
    servicesLead:
      "Sargyt edip boljak hyzmatlar. Takyk bahasyny we möhletini taslama barada gysgaça gürrüňdeşenimizden soň aýdaryn.",
    priceLabel: "Bahasy",
    timeLabel: "Möhleti",
    priceEmpty: "soraga görä",
    timeEmpty: "ylalaşylýar",
    monthly: "her aý",
    negotiable: "ylalaşyk boýunça",
    offers: [
      {
        id: "landing",
        title: "Bir sahypaly saýt",
        text: "Biznesiňiz ýa-da aksiýaňyz barada bir sahypa: näme hödürleýändigiňiz, bahalar, aragatnaşyk we arza düwmesi.",
        includes: ["Telefona uýgunlaşdyrylan", "WhatsApp we Telegram düwmeleri", "Domeni birikdirmek"],
      },
      {
        id: "business",
        title: "Köp sahypaly saýt",
        text: "Birnäçe sahypa: kompaniýa, hyzmatlar, işler we aragatnaşyk. Gerek bolsa rus, türkmen we iňlis dillerinde.",
        includes: ["Birnäçe dil", "Karta we aragatnaşyk", "Arza formasy"],
      },
      {
        id: "store",
        title: "Onlaýn dükan ýa-da katalog",
        text: "Bahalary we suratlary bilen harytlar, sebet ýa-da arza, harytlary özüňiz üýtgedip bilýän panel.",
        includes: ["Admin panel", "Sargytlar Telegrama", "Gözleg we süzgüçler"],
      },
      {
        id: "webapp",
        title: "Web programma ýa-da admin panelli ulgam",
        text: "CRM, arzalary we müşderileri hasaba almak, işgärler üçin paneller, sargyt kabul edýän Telegram botlar.",
        includes: ["Rollar we rugsatlar", "Integrasiýalar", "Serweri sazlamak"],
      },
      {
        id: "mobile",
        title: "Mobil programma",
        text: "React Native-de Android we iOS üçin programma, öz backendi we dolandyryş paneli bilen.",
        includes: ["Android we iOS", "API we maglumat bazasy", "Google Play we App Store-da ýerleşdirmek"],
      },
      {
        id: "improve",
        title: "Saýty kämilleşdirmek",
        text: "Taýýar saýtdaky ýalňyşlary düzedýärin, ýüklenişini çaltlandyrýaryn, täze bölümler ýa-da dil goşýaryn.",
        includes: ["Ýalňyşlary düzetmek", "Ýüklenme tizligi", "Täze bölümler"],
      },
      {
        id: "support",
        title: "Goldaw",
        text: "Saýtyň işleýşine gözegçilik edýärin, tekstleri we bahalary täzeleýärin, her aý ownuk düzedişler girizýärin.",
        includes: ["Ätiýaçlyk nusgalar", "Ownuk düzedişler", "Mazmuny täzelemek"],
      },
    ] satisfies Offer[],
    processTitle: "Nähili işleýärin",
    process: [
      {
        title: "Gürrüňdeşlik",
        text: "Siz meseläňiz barada aýdýarsyňyz, men soraglar berýärin we çözgüt teklip edýärin.",
      },
      {
        title: "Baha",
        text: "Bahasyny, möhletini we oňa näme girýändigini aýdýaryn. Şertleri ylalaşýarys.",
      },
      {
        title: "Işläp düzmek",
        text: "Aralyk netijeleri görkezýärin, siz iş dowamynda düzediş girizýärsiňiz.",
      },
      {
        title: "Işe girizmek",
        text: "Serwere ýa-da programmalar dükanyna ýerleşdirýärin we soňra-da kömek edýärin.",
      },
    ],
    aboutTitle: "Men barada",
    about:
      "Men Atajan Annaberdiyev, Aşgabatdan full-stack programmist, 4 ýyldan bäri kod ýazýaryn. Önümi başdan ahyryna çenli özüm alyp barmagy halaýaryn: maglumatlary taslamak, API ýazmak, interfeýsi düzmek we hemmesini serwerde işe girizmek. Taslamany doly öz üstüme alýaryn ýa-da topara goşulýaryn.",
    contactTitle: "Taslamaňyz barmy?",
    contactText: "Taslamaňyz barada iki-üç setirde aýdyň, jikme-jikliklerini ara alyp maslahatlaşarys.",
    copy: "Göçürmek",
    copied: "Göçürildi",
    source: "Çeşme kody",
  },
  en: {
    fullName: "Atajan Annaberdiyev",
    nav: { work: "Work", services: "Services", about: "About", contact: "Contact" },
    prompt: "whoami",
    role: "Full-stack developer · 4 years",
    location: "Ashgabat, Turkmenistan",
    lead: "I build mobile apps, backends and web systems end to end: from the database schema to the interface and the server deploy.",
    now: "now",
    nowText: "building Tayyn Hyzmat, an Android app",
    ctaWork: "See the work",
    ctaContact: "Get in touch",
    workTitle: "Work",
    inProgress: "in progress",
    projectPage: "Project page",
    allWork: "All work",
    otherWork: "Other work",
    servicePage: "More about this service",
    allServices: "All services",
    otherServices: "Other services",
    fitsTitle: "When you need it",
    prepareTitle: "What to prepare before we talk",
    prepareNote: "If something is missing, that's fine: we'll work it out together.",
    pricesTitle: "Price",
    examplesTitle: "Examples",
    faqTitle: "Common questions",
    askWhatsApp: "Message on WhatsApp",
    askTelegram: "Message on Telegram",
    askText: "Hello! I'm writing from atajan.org. I'm interested in:",
    taskTitle: "Task",
    featuresTitle: "What I built",
    resultTitle: "Result",
    galleryTitle: "In pictures",
    reviewTitle: "Client review",
    analyticsNote: "This site counts visits with Yandex Metrica and cookies",
    doTitle: "What I do",
    services: [
      {
        title: "Mobile apps",
        text: "Android and iOS with React Native and Expo, shared code and a sound architecture.",
      },
      {
        title: "Backend & APIs",
        text: "NestJS, PostgreSQL, Redis, auth, queues, payments and integrations.",
      },
      {
        title: "Web & automation",
        text: "Websites, CRMs and admin panels, Telegram bots, server setup and deployment.",
      },
    ],
    servicesTitle: "Services",
    servicesLead:
      "What you can order. I'll give an exact price and timeline after a short talk about the task.",
    priceLabel: "Price",
    timeLabel: "Timeline",
    priceEmpty: "on request",
    timeEmpty: "to discuss",
    monthly: "monthly",
    negotiable: "negotiable",
    offers: [
      {
        id: "landing",
        title: "Landing page",
        text: "One page about your business or offer: what you sell, prices, contacts and an order button.",
        includes: ["Mobile-friendly", "WhatsApp and Telegram buttons", "Domain setup"],
      },
      {
        id: "business",
        title: "Multi-page website",
        text: "Several pages: company, services, work and contacts. In Russian, Turkmen and English if needed.",
        includes: ["Several languages", "Map and contacts", "Inquiry form"],
      },
      {
        id: "store",
        title: "Online store or catalog",
        text: "Products with prices and photos, cart or order form, and a panel to manage it yourself.",
        includes: ["Admin panel", "Orders to Telegram", "Search and filters"],
      },
      {
        id: "webapp",
        title: "Web app or system with admin panel",
        text: "CRMs, lead and client tracking, staff panels, Telegram bots for orders.",
        includes: ["Roles and access", "Integrations", "Server setup"],
      },
      {
        id: "mobile",
        title: "Mobile app",
        text: "Android and iOS with React Native, with its own backend and admin panel.",
        includes: ["Android and iOS", "API and database", "Store publishing"],
      },
      {
        id: "improve",
        title: "Website improvements",
        text: "I fix bugs, speed up loading, add sections or a new language to an existing site.",
        includes: ["Bug fixes", "Load speed", "New sections"],
      },
      {
        id: "support",
        title: "Support",
        text: "I keep the site running, update texts and prices and make small changes every month.",
        includes: ["Backups", "Small changes", "Content updates"],
      },
    ] satisfies Offer[],
    processTitle: "How I work",
    process: [
      {
        title: "Talk",
        text: "You tell me about the task, I ask questions and suggest a solution.",
      },
      {
        title: "Estimate",
        text: "I name the price, timeline and scope. We agree on terms.",
      },
      {
        title: "Build",
        text: "I show progress along the way and you give feedback as we go.",
      },
      {
        title: "Launch",
        text: "I deploy to a server or app store and help after launch.",
      },
    ],
    aboutTitle: "About",
    about:
      "I'm Atajan Annaberdiyev, a full-stack developer from Ashgabat with 4 years of experience. I like owning a product from start to finish: design the data, write the API, build the interface and ship it to a server. I take on whole projects or join an existing team.",
    contactTitle: "Got a project?",
    contactText: "Tell me about it in a couple of lines and we'll take it from there.",
    copy: "Copy",
    copied: "Copied",
    source: "Source code",
  },
} satisfies Record<Lang, unknown>;
