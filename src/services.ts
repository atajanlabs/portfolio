/*
  СТРАНИЦЫ УСЛУГ
  ==============
  У каждой услуги своя страница /services/<slug>/ на трёх языках: её находят в поиске,
  и на неё удобно дать ссылку клиенту. Страницы и sitemap.xml создаются при сборке сами.

  offers: какие услуги с ценами показать. Сами цены меняются только в offerPrices (src/site.ts).
  examples: slug проектов из src/projects.ts, которые показать как примеры.
*/

import type { Lang, OfferId } from "./site";

export interface ServiceText {
  /** Короткое название: заголовок страницы и ссылки на неё */
  title: string;
  /** Заголовок для Google, без имени: оно добавится само */
  seoTitle: string;
  /** Описание для Google, 1–2 предложения */
  description: string;
  lead: string;
  /** Кому и для чего подходит */
  fits: string[];
  /** Что подготовить до разговора */
  prepare: string[];
  faq: { q: string; a: string }[];
}

export interface Service {
  /** Адрес страницы латиницей. После публикации не меняй. */
  slug: string;
  offers: OfferId[];
  examples: string[];
  text: Record<Lang, ServiceText>;
}

export const services: Service[] = [
  {
    slug: "websites",
    offers: ["landing", "business", "improve", "support"],
    examples: ["tagstyle"],
    text: {
      ru: {
        title: "Сайты",
        seoTitle: "Создание сайтов в Ашхабаде: лендинг, сайт компании",
        description:
          "Лендинги и сайты компаний в Ашхабаде и по Туркменистану. На русском, туркменском и английском, с кнопками WhatsApp и Telegram.",
        lead: "Делаю сайты, которые удобно открыть с телефона и с которых легко написать вам: от одной страницы до сайта компании на трёх языках.",
        fits: [
          "У бизнеса ещё нет сайта, и клиентам приходится всё объяснять в переписке",
          "Сайт есть, но он устарел, медленно открывается или плохо виден на телефоне",
          "Нужна страница под одну услугу, акцию или новый продукт",
        ],
        prepare: [
          "Чем вы занимаетесь и кто ваши клиенты",
          "Список услуг или товаров, цены и контакты",
          "Логотип и фотографии, если они есть",
          "Два-три сайта, которые вам нравятся",
        ],
        faq: [
          {
            q: "Можно ли сделать сайт на нескольких языках?",
            a: "Да, на русском, туркменском и английском. У каждого языка будет свой адрес, чтобы поисковики видели все версии. Так сделан и этот сайт.",
          },
          {
            q: "Можно ли доработать сайт, который делал кто-то другой?",
            a: "Да. Сначала посмотрю, как он устроен, потом назову стоимость. Пример такой работы: TagStyle.",
          },
        ],
      },
      tk: {
        title: "Saýtlar",
        seoTitle: "Aşgabatda saýt ýasamak: bir sahypaly we kompaniýa saýtlary",
        description:
          "Aşgabatda we Türkmenistanda bir sahypaly saýtlar we kompaniýa saýtlary. Rus, türkmen we iňlis dillerinde, WhatsApp we Telegram düwmeleri bilen.",
        lead: "Telefondan açmaga amatly we size ýazmak aňsat bolan saýtlary ýasaýaryn: bir sahypadan üç dilli kompaniýa saýtyna çenli.",
        fits: [
          "Biznesiňiziň entek saýty ýok we müşderilere hemme zady hatda düşündirmeli bolýar",
          "Saýtyňyz bar, ýöne könelişen, haýal açylýar ýa-da telefonda gowy görünmeýär",
          "Bir hyzmat, aksiýa ýa-da täze önüm üçin aýratyn sahypa gerek",
        ],
        prepare: [
          "Näme iş edýändigiňiz we müşderileriňiziň kimdigi",
          "Hyzmatlaryň ýa-da harytlaryň sanawy, bahalar we aragatnaşyk",
          "Logotip we suratlar, eger bar bolsa",
          "Size ýaraýan iki-üç saýt",
        ],
        faq: [
          {
            q: "Saýty birnäçe dilde edip bolýarmy?",
            a: "Hawa, rus, türkmen we iňlis dillerinde. Gözleg ulgamlary ähli görnüşleri görer ýaly her diliň öz salgysy bolýar. Bu saýt hem şeýle ýasaldy.",
          },
          {
            q: "Başga biriniň ýasan saýtyny kämilleşdirip bolýarmy?",
            a: "Hawa. Ilki saýtyň gurluşyna seredýärin, soň bahasyny aýdýaryn. Şeýle işiň mysaly: TagStyle.",
          },
        ],
      },
      en: {
        title: "Websites",
        seoTitle: "Website development in Ashgabat, Turkmenistan",
        description:
          "Landing pages and company websites in Ashgabat and across Turkmenistan. Russian, Turkmen and English, with WhatsApp and Telegram buttons.",
        lead: "I build websites that work well on a phone and make it easy to contact you, from a single page to a company site in three languages.",
        fits: [
          "Your business has no website yet, so you explain everything in chats",
          "You have a website, but it is outdated, slow or hard to use on a phone",
          "You need a page for one service, offer or new product",
        ],
        prepare: [
          "What you do and who your clients are",
          "A list of services or products, prices and contacts",
          "Your logo and photos, if you have them",
          "Two or three websites you like",
        ],
        faq: [
          {
            q: "Can the website be in several languages?",
            a: "Yes, in Russian, Turkmen and English. Each language gets its own address, so search engines can see every version. This website works the same way.",
          },
          {
            q: "Can you improve a website someone else built?",
            a: "Yes. I look at how it is built first, then name a price. TagStyle is an example of this kind of work.",
          },
        ],
      },
    },
  },
  {
    slug: "online-store",
    offers: ["store"],
    examples: ["tagstyle"],
    text: {
      ru: {
        title: "Интернет-магазин",
        seoTitle: "Интернет-магазин в Ашхабаде: разработка под ключ",
        description:
          "Разработка интернет-магазинов и онлайн-каталогов в Ашхабаде и по Туркменистану: товары, поиск, заказы в Telegram и панель, где вы сами меняете цены.",
        lead: "Магазин или каталог, в котором покупатель сам находит товар и оставляет заказ, а вы получаете его в Telegram.",
        fits: [
          "Вы продаёте в соцсетях и каждый раз отвечаете на вопросы о цене и наличии",
          "Товаров много, и клиентам нужны поиск и фильтры",
          "Нужен каталог с заявкой, без оплаты на сайте",
        ],
        prepare: [
          "Сколько примерно товаров и на какие разделы они делятся",
          "Фотографии, цены и описания хотя бы части товаров",
          "Как вы сейчас принимаете заказы, оплату и доставляете",
          "На каких языках нужен магазин",
        ],
        faq: [
          {
            q: "Смогу ли я сам менять товары и цены?",
            a: "Да. В магазине есть админ-панель: в ней вы добавляете товары, меняете цены и фотографии без программиста.",
          },
          {
            q: "Обязательно ли подключать оплату на сайте?",
            a: "Нет. Можно начать с заявки: покупатель собирает заказ, а об оплате и доставке вы договариваетесь с ним сами.",
          },
        ],
      },
      tk: {
        title: "Onlaýn dükan",
        seoTitle: "Aşgabatda onlaýn dükan ýasamak",
        description:
          "Aşgabatda we Türkmenistanda onlaýn dükanlar we kataloglar: harytlar, gözleg, Telegrama gelýän sargytlar we bahalary özüňiz üýtgedýän panel.",
        lead: "Alyjy harydy özi tapyp sargyt edýän, siz bolsa sargydy Telegramda alýan dükanyňyz ýa-da katalogyňyz.",
        fits: [
          "Sosial ulgamlarda satýarsyňyz we her gezek baha hem-de haryt barada soraglara jogap berýärsiňiz",
          "Haryt köp, müşderilere gözleg we süzgüçler gerek",
          "Saýtda tölegsiz, diňe arza bilen işleýän katalog gerek",
        ],
        prepare: [
          "Takmynan näçe haryt bar we olar haýsy bölümlere bölünýär",
          "Iň bolmanda harytlaryň bir böleginiň suratlary, bahalary we düşündirişleri",
          "Häzir sargydy we tölegi nähili kabul edýärsiňiz, nähili eltip berýärsiňiz",
          "Dükan haýsy dillerde gerek",
        ],
        faq: [
          {
            q: "Harytlary we bahalary özüm üýtgedip bilerinmi?",
            a: "Hawa. Dükanyň admin paneli bar: onda programmistsiz haryt goşýarsyňyz, bahalary we suratlary üýtgedýärsiňiz.",
          },
          {
            q: "Saýtda töleg birikdirmek hökmanmy?",
            a: "Ýok. Arzadan başlap bolýar: alyjy sargydyny düzýär, töleg we eltip bermek barada onuň bilen özüňiz ylalaşýarsyňyz.",
          },
        ],
      },
      en: {
        title: "Online store",
        seoTitle: "Online store development in Ashgabat, Turkmenistan",
        description:
          "Online stores and catalogs in Ashgabat and across Turkmenistan: products, search, orders to Telegram and a panel where you change prices yourself.",
        lead: "A store or catalog where customers find a product and place an order themselves, and you receive it in Telegram.",
        fits: [
          "You sell on social media and keep answering questions about price and stock",
          "You have many products and customers need search and filters",
          "You need a catalog with an order form and no online payment",
        ],
        prepare: [
          "Roughly how many products you have and how they are grouped",
          "Photos, prices and descriptions for at least some of them",
          "How you take orders, payment and deliver today",
          "Which languages the store should support",
        ],
        faq: [
          {
            q: "Can I change products and prices myself?",
            a: "Yes. The store has an admin panel where you add products and change prices and photos without a developer.",
          },
          {
            q: "Do I have to accept payment on the website?",
            a: "No. You can start with order requests: the customer builds an order and you arrange payment and delivery directly.",
          },
        ],
      },
    },
  },
  {
    slug: "crm",
    offers: ["webapp"],
    examples: ["asuda-dunya", "atajan-labs"],
    text: {
      ru: {
        title: "CRM и внутренние системы",
        seoTitle: "Разработка CRM в Ашхабаде для бизнеса",
        description:
          "CRM, учёт заявок и клиентов, внутренние порталы и панели для сотрудников. Разработка под процессы вашей компании в Ашхабаде и по Туркменистану.",
        lead: "Система под то, как работает именно ваша компания: заявки, клиенты и сотрудники в одном месте, а не в переписках и таблицах.",
        fits: [
          "Заявки приходят из разных мест, и часть из них теряется",
          "Данные лежат в таблицах у разных людей, и трудно понять, что происходит сейчас",
          "Сотрудникам нужен разный доступ: одним видеть всё, другим только своё",
        ],
        prepare: [
          "Как заявка проходит путь от первого обращения до конца",
          "Кто будет работать в системе и что кому можно видеть",
          "Таблицы или программы, которыми вы пользуетесь сейчас",
          "Что мешает больше всего: с этого и начнём",
        ],
        faq: [
          {
            q: "Чем это лучше готовой CRM?",
            a: "Готовая подходит, если ваша работа укладывается в её правила. Своя нужна, когда процессы особенные или в готовой не хватает языков и связей с другими программами. Если готовой вам хватит, я так и скажу.",
          },
          {
            q: "Можно ли начать с малого?",
            a: "Да. Сначала делаем одну самую нужную часть, например учёт заявок, а остальное добавляем, когда она уже работает.",
          },
        ],
      },
      tk: {
        title: "CRM we içerki ulgamlar",
        seoTitle: "Aşgabatda biznes üçin CRM ulgamyny döretmek",
        description:
          "CRM, arzalary we müşderileri hasaba almak, içerki portallar we işgärler üçin paneller. Aşgabatda we Türkmenistanda kompaniýaňyzyň işine görä.",
        lead: "Hut siziň kompaniýaňyzyň işleýşine görä ulgam: arzalar, müşderiler we işgärler hatlarda we tablisalarda däl-de, bir ýerde.",
        fits: [
          "Arzalar dürli ýerlerden gelýär we bir bölegi ýitýär",
          "Maglumatlar dürli adamlaryň tablisalarynda, häzir näme bolýandygyna düşünmek kyn",
          "Işgärlere dürli rugsat gerek: birine hemme zat, beýlekä diňe öz işi görünmeli",
        ],
        prepare: [
          "Arza ilkinji ýüz tutmadan ahyryna çenli nähili ýol geçýär",
          "Ulgamda kimler işlär we kim nämäni görüp biler",
          "Häzir ulanýan tablisalaryňyz ýa-da programmalaryňyz",
          "Iň köp päsgel berýän zat: şondan başlarys",
        ],
        faq: [
          {
            q: "Bu taýýar CRM-den nämesi bilen gowy?",
            a: "Işiňiz taýýar CRM-iň düzgünlerine gabat gelse, ol ýeterlik. Iş tertibiňiz aýratyn bolsa ýa-da size gerekli diller we başga programmalar bilen baglanyşyk gerek bolsa, öz ulgamyňyz amatly. Taýýar CRM size ýeterlik bolsa, muny açyk aýdaryn.",
          },
          {
            q: "Kiçi bölekden başlap bolýarmy?",
            a: "Hawa. Ilki iň gerekli bölegini edýäris, meselem arzalary hasaba almagy, galanyny bolsa ol işläp başlansoň goşýarys.",
          },
        ],
      },
      en: {
        title: "CRM and internal systems",
        seoTitle: "Custom CRM development in Ashgabat, Turkmenistan",
        description:
          "CRMs, lead and client tracking, internal portals and staff panels, built around how your company works. Ashgabat and all of Turkmenistan.",
        lead: "A system built around how your company works: requests, clients and staff in one place instead of chats and spreadsheets.",
        fits: [
          "Requests come from different places and some of them get lost",
          "Data sits in different people's spreadsheets and it is hard to see what is going on",
          "Staff need different access: some see everything, others only their own work",
        ],
        prepare: [
          "How a request moves from first contact to completion",
          "Who will use the system and what each person may see",
          "The spreadsheets or programs you use now",
          "What gets in the way most: that is where we start",
        ],
        faq: [
          {
            q: "How is this better than an off-the-shelf CRM?",
            a: "An off-the-shelf CRM is fine if your work fits its rules. A custom one makes sense when your process is unusual or you need particular languages and integrations. If a ready-made one is enough for you, I'll say so.",
          },
          {
            q: "Can we start small?",
            a: "Yes. We build the most needed part first, such as request tracking, and add the rest once it is in use.",
          },
        ],
      },
    },
  },
  {
    slug: "telegram-bot",
    offers: ["webapp"],
    examples: ["atajan-labs"],
    text: {
      ru: {
        title: "Telegram-бот",
        seoTitle: "Разработка Telegram-ботов для бизнеса в Ашхабаде",
        description:
          "Telegram-боты для заказов, записи и поддержки клиентов: каталог, уведомления и админ-панель. Разработка в Ашхабаде и по Туркменистану.",
        lead: "Бот принимает заказы и отвечает на частые вопросы в приложении, которое у ваших клиентов уже есть.",
        fits: [
          "Вы принимаете заказы или записываете клиентов вручную в переписке",
          "Клиенты часто спрашивают одно и то же: цены, адрес, время работы",
          "Сотрудникам нужны быстрые уведомления о новых заявках",
        ],
        prepare: [
          "Что клиент должен суметь сделать в боте",
          "Вопросы, которые вам задают чаще всего",
          "Каталог или список услуг с ценами",
          "Кто и где будет обрабатывать заявки",
        ],
        faq: [
          {
            q: "Можно ли принимать оплату в боте?",
            a: "В моём проекте Atajan Labs бот принимает оплату через Telegram Stars. Подойдёт ли это вам, зависит от того, что вы продаёте: разберём на разговоре.",
          },
          {
            q: "Как управлять заказами из бота?",
            a: "Через админ-панель на сайте или прямо в Telegram. Для небольшого потока заявок часто хватает уведомлений в чат.",
          },
        ],
      },
      tk: {
        title: "Telegram bot",
        seoTitle: "Aşgabatda biznes üçin Telegram bot ýasamak",
        description:
          "Sargyt, ýazylyş we müşderi goldawy üçin Telegram botlar: katalog, habarnamalar we admin panel. Aşgabatda we Türkmenistanda.",
        lead: "Bot müşderileriňizde eýýäm bar bolan programmada sargyt kabul edýär we köp soralýan soraglara jogap berýär.",
        fits: [
          "Sargytlary ýa-da müşderileri hat alşyp, el bilen ýazýarsyňyz",
          "Müşderiler köplenç şol bir zady soraýar: baha, salgy, iş wagty",
          "Işgärlere täze arzalar barada çalt habar gerek",
        ],
        prepare: [
          "Müşderi botda näme edip bilmeli",
          "Size iň köp berilýän soraglar",
          "Katalog ýa-da bahaly hyzmatlaryň sanawy",
          "Arzalar bilen kim we nirede işlär",
        ],
        faq: [
          {
            q: "Botda töleg kabul edip bolýarmy?",
            a: "Atajan Labs taslamamda bot Telegram Stars arkaly töleg kabul edýär. Bu size gabat gelýärmi, satýan zadyňyza bagly: gürrüňdeşlikde anyklarys.",
          },
          {
            q: "Botdan gelen sargytlary nähili dolandyrmaly?",
            a: "Saýtdaky admin panelde ýa-da göni Telegramda. Arza az bolsa, köplenç çata gelýän habarnamalar ýeterlik.",
          },
        ],
      },
      en: {
        title: "Telegram bot",
        seoTitle: "Telegram bot development in Ashgabat, Turkmenistan",
        description:
          "Telegram bots for orders, bookings and customer support: catalog, notifications and an admin panel. Ashgabat and all of Turkmenistan.",
        lead: "A bot takes orders and answers common questions in an app your customers already have.",
        fits: [
          "You take orders or bookings by hand in chats",
          "Customers keep asking the same things: prices, address, opening hours",
          "Staff need quick notifications about new requests",
        ],
        prepare: [
          "What a customer should be able to do in the bot",
          "The questions you are asked most often",
          "A catalog or a list of services with prices",
          "Who will handle requests, and where",
        ],
        faq: [
          {
            q: "Can the bot accept payments?",
            a: "In my Atajan Labs project the bot takes payment through Telegram Stars. Whether that suits you depends on what you sell, so we'll go over it when we talk.",
          },
          {
            q: "How do I manage orders from the bot?",
            a: "In a web admin panel or right in Telegram. For a small number of requests, chat notifications are often enough.",
          },
        ],
      },
    },
  },
  {
    slug: "mobile-app",
    offers: ["mobile"],
    examples: ["asuda-marshrut", "tayyn-hyzmat"],
    text: {
      ru: {
        title: "Мобильное приложение",
        seoTitle: "Разработка мобильных приложений в Ашхабаде",
        description:
          "Приложения для Android и iOS в Ашхабаде и по Туркменистану: интерфейс на нужных языках, сервер, админ-панель и публикация в магазинах.",
        lead: "Приложение для Android и iOS вместе с сервером и панелью управления, так что вам не нужно собирать команду из нескольких человек.",
        fits: [
          "Клиенты пользуются вашим сервисом часто, и им удобнее приложение, чем сайт",
          "Сотрудники работают в дороге: водители, курьеры, мастера",
          "Нужны возможности телефона: геолокация, камера, уведомления",
        ],
        prepare: [
          "Кто будет пользоваться приложением и для чего",
          "Три главных действия, без которых оно не имеет смысла",
          "Нужны ли сразу и Android, и iOS",
          "Похожие приложения, которые вам нравятся",
        ],
        faq: [
          {
            q: "Можно ли сделать сразу Android и iOS?",
            a: "Да. Я пишу на React Native: у двух версий общий код, поэтому не нужно делать два отдельных приложения.",
          },
          {
            q: "Вы помогаете с публикацией в магазинах?",
            a: "Да, публикация в Google Play и App Store входит в услугу.",
          },
        ],
      },
      tk: {
        title: "Mobil programma",
        seoTitle: "Aşgabatda mobil programma döretmek",
        description:
          "Aşgabatda we Türkmenistanda Android we iOS programmalary: gerekli dillerde interfeýs, serwer, admin panel we dükanlarda ýerleşdirmek.",
        lead: "Android we iOS programmasy serweri we dolandyryş paneli bilen bilelikde: birnäçe adamdan topar ýygnamak gerek däl.",
        fits: [
          "Müşderiler hyzmatyňyzy ýygy ulanýar we olara saýtdan programma amatly",
          "Işgärler ýolda işleýär: sürüjiler, kurýerler, ussalar",
          "Telefonyň mümkinçilikleri gerek: ýerleşiş, kamera, habarnamalar",
        ],
        prepare: [
          "Programmany kim we näme üçin ulanar",
          "Programmanyň manysy bolar ýaly üç esasy hereket",
          "Android we iOS birbada gerekmi",
          "Size ýaraýan meňzeş programmalar",
        ],
        faq: [
          {
            q: "Android we iOS üçin birbada edip bolýarmy?",
            a: "Hawa. Men React Native-de ýazýaryn: iki görnüşiň kody umumy, şonuň üçin iki aýratyn programma etmek gerek däl.",
          },
          {
            q: "Dükanlarda ýerleşdirmäge kömek edýärsiňizmi?",
            a: "Hawa, Google Play we App Store-da ýerleşdirmek hyzmatyň içine girýär.",
          },
        ],
      },
      en: {
        title: "Mobile app",
        seoTitle: "Mobile app development in Ashgabat, Turkmenistan",
        description:
          "Android and iOS apps in Ashgabat and across Turkmenistan: the languages you need, a server, an admin panel and store publishing.",
        lead: "An Android and iOS app together with its server and admin panel, so you don't have to put together a team.",
        fits: [
          "Customers use your service often and an app suits them better than a website",
          "Your staff work on the move: drivers, couriers, technicians",
          "You need phone features: location, camera, notifications",
        ],
        prepare: [
          "Who will use the app and what for",
          "The three main actions it can't do without",
          "Whether you need both Android and iOS from the start",
          "Similar apps you like",
        ],
        faq: [
          {
            q: "Can you build for Android and iOS at once?",
            a: "Yes. I use React Native, so both versions share code and you don't pay for two separate apps.",
          },
          {
            q: "Do you help with store publishing?",
            a: "Yes, publishing to Google Play and the App Store is part of the service.",
          },
        ],
      },
    },
  },
];

/** Страницы услуг, на которые ведёт карточка с ценой на главной. */
export const servicesForOffer = (id: OfferId) =>
  services.filter((service) => service.offers.includes(id));
