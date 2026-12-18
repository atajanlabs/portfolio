// Личные данные и тексты сайта. Меняй здесь, компоненты трогать не нужно.

export const profile = {
  name: "Atajan",
  email: "wolkannaberdiyew@gmail.com",
  github: "https://github.com/w01kn3w",
  instagram: "https://www.instagram.com/annaberdi_yev/",
  phone: "+99361581860",
  phoneDisplay: "+993 61 58 18 60",
  whatsapp: "https://wa.me/99361581860",
  telegram: "https://t.me/annaberdi_yev",
  source: "https://github.com/w01kn3w/portfolio",
};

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

/** Подписи на переключателе языка. "tk" — код туркменского языка, на кнопке пишем TM. */
export const langLabel: Record<Lang, string> = { ru: "ru", tk: "tm", en: "en" };

/*
  УСЛУГИ И ЦЕНЫ (блок «Услуги» на сайте)
  ======================================
  TODO(Atajan): впиши свои цены и сроки в поля price и time для обоих языков.
  Пока поле пустое, на сайте показывается «по запросу» / «on request»,
  так что блок можно выкладывать и до того, как цены будут готовы.
  Пример заполнения: price: "от … TMT", time: "… дней".
  Состав пакетов (поле includes) тоже проверь и поправь под себя.
*/
export interface Offer {
  title: string;
  text: string;
  includes: string[];
  /** TODO(Atajan): цена, например "от … TMT". Пусто = «по запросу» */
  price: string;
  /** TODO(Atajan): срок, например "… дней". Пусто = «обсуждаем» */
  time: string;
}

export const copy = {
  ru: {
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
    offers: [
      {
        title: "Сайт для бизнеса",
        text: "Сайт-визитка или лендинг: кто вы, что предлагаете и как с вами связаться.",
        includes: ["Адаптив под телефон", "RU / TM / EN", "Кнопки WhatsApp и Telegram"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "Каталог или интернет-магазин",
        text: "Товары с ценами и фото, корзина или заявка, панель, где вы сами меняете ассортимент.",
        includes: ["Админ-панель", "Заявки в Telegram", "Поиск и фильтры"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "Мобильное приложение",
        text: "Android и iOS на React Native с собственным бэкендом и панелью управления.",
        includes: ["Android и iOS", "API и база данных", "Публикация в магазинах"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "CRM, админка или Telegram-бот",
        text: "Внутренние системы: учёт заявок и клиентов, панели для сотрудников, боты для заказов.",
        includes: ["Роли и доступы", "Интеграции", "Настройка сервера"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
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
      "Я Atajan, full-stack разработчик из Ашхабада, пишу код 4 года. Мне интересно доводить продукт до конца самому: спроектировать данные, написать API, собрать интерфейс и выкатить всё на сервер. Беру проекты целиком или подключаюсь к команде.",
    contactTitle: "Есть задача?",
    contactText: "Расскажите о проекте в паре строк, и обсудим детали.",
    copy: "Копировать",
    copied: "Скопировано",
    source: "Исходный код",
  },
  // TODO(Atajan): туркменский перевод сделан мной, проверь и поправь формулировки.
  tk: {
    nav: { work: "Işler", services: "Hyzmatlar", about: "Men barada", contact: "Aragatnaşyk" },
    prompt: "whoami",
    role: "Full-stack programmist · 4 ýyl tejribe",
    location: "Aşgabat, Türkmenistan",
    lead: "Mobil programmalary, backend we web ulgamlary doly döredýärin: maglumat bazasynyň shemasyndan interfeýse we serwere ýerleşdirmäge çenli.",
    now: "häzir",
    nowText: "Tayyn Hyzmat Android programmasyny işläp düzýärin",
    ctaWork: "Işlerime seret",
    ctaContact: "Maňa ýaz",
    workTitle: "Işler",
    inProgress: "işlenilýär",
    doTitle: "Näme edýärin",
    services: [
      {
        title: "Mobil programmalar",
        text: "React Native we Expo-da Android we iOS, umumy kod we düzgünli arhitektura.",
      },
      {
        title: "Backend we API",
        text: "NestJS, PostgreSQL, Redis, awtorizasiýa, nobatlar, tölegler we integrasiýalar.",
      },
      {
        title: "Web we awtomatizasiýa",
        text: "Saýtlar, CRM we admin panelleri, Telegram botlar, serweri sazlamak we ýerleşdirmek.",
      },
    ],
    servicesTitle: "Hyzmatlar",
    servicesLead:
      "Näme sargyt edip bolýar. Takyk bahasyny we möhletini iş barada gysgaça gürrüňdeşlikden soň aýdaryn.",
    priceLabel: "Bahasy",
    timeLabel: "Möhleti",
    priceEmpty: "soraga görä",
    timeEmpty: "ylalaşylýar",
    offers: [
      {
        title: "Biznes üçin saýt",
        text: "Saýt-wizitka ýa-da lending: kimdigiňiz, näme hödürleýändigiňiz we siz bilen nädip habarlaşmalydygy.",
        includes: ["Telefona uýgunlaşdyrylan", "RU / TM / EN", "WhatsApp we Telegram düwmeleri"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "Katalog ýa-da onlaýn dükan",
        text: "Bahalary we suratlary bilen harytlar, sebet ýa-da sargyt formasy, harytlary özüňiz üýtgedip bilýän panel.",
        includes: ["Admin panel", "Sargytlar Telegrama", "Gözleg we süzgüçler"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "Mobil programma",
        text: "Öz backendi we dolandyryş paneli bilen React Native-de Android we iOS.",
        includes: ["Android we iOS", "API we maglumat bazasy", "Dükanlarda çap etmek"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "CRM, admin panel ýa-da Telegram-bot",
        text: "Içerki ulgamlar: arzalaryň we müşderileriň hasaby, işgärler üçin paneller, sargyt üçin botlar.",
        includes: ["Rollar we rugsatlar", "Integrasiýalar", "Serweri sazlamak"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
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
        text: "Bahasyny, möhletini we işe näme girýändigini aýdýaryn. Şertleri ylalaşýarys.",
      },
      {
        title: "Işläp düzmek",
        text: "Aralyk netijeleri görkezýärin, siz ýol ugruna düzediş girizýärsiňiz.",
      },
      {
        title: "Işe girizmek",
        text: "Serwere ýa-da programmalar dükanyna ýerleşdirýärin we soňra-da kömek edýärin.",
      },
    ],
    aboutTitle: "Men barada",
    about:
      "Men Atajan, Aşgabatdan full-stack programmist, 4 ýyl bäri kod ýazýaryn. Önümi başdan ahyryna çenli özüm alyp barmagy halaýaryn: maglumatlary taslamak, API ýazmak, interfeýsi ýygnamak we hemmesini serwere çykarmak. Taslamalary doly alýaryn ýa-da topara goşulýaryn.",
    contactTitle: "Taslamaňyz barmy?",
    contactText: "Taslamaňyz barada iki-üç setirde aýdyň, jikme-jikliklerini ara alyp maslahatlaşarys.",
    copy: "Göçürmek",
    copied: "Göçürildi",
    source: "Çeşme kody",
  },
  en: {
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
    offers: [
      {
        title: "Business website",
        text: "A one-page or small site: who you are, what you offer and how to reach you.",
        includes: ["Mobile-friendly", "RU / TM / EN", "WhatsApp and Telegram buttons"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "Catalog or online store",
        text: "Products with prices and photos, cart or order form, and a panel to manage it yourself.",
        includes: ["Admin panel", "Orders to Telegram", "Search and filters"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "Mobile app",
        text: "Android and iOS with React Native, with its own backend and admin panel.",
        includes: ["Android and iOS", "API and database", "Store publishing"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
      },
      {
        title: "CRM, admin panel or Telegram bot",
        text: "Internal systems: leads and clients, staff panels, bots for orders.",
        includes: ["Roles and access", "Integrations", "Server setup"],
        price: "", // TODO(Atajan)
        time: "", // TODO(Atajan)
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
      "I'm Atajan, a full-stack developer from Ashgabat with 4 years of experience. I like owning a product from start to finish: design the data, write the API, build the interface and ship it to a server. I take on whole projects or join an existing team.",
    contactTitle: "Got a project?",
    contactText: "Tell me about it in a couple of lines and we'll take it from there.",
    copy: "Copy",
    copied: "Copied",
    source: "Source code",
  },
} satisfies Record<Lang, unknown>;
