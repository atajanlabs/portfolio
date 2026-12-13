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

export type Lang = "ru" | "en";

export const copy = {
  ru: {
    nav: { work: "Работы", about: "Обо мне", contact: "Контакт" },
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
    aboutTitle: "Обо мне",
    about:
      "Я Atajan, full-stack разработчик из Ашхабада, пишу код 4 года. Мне интересно доводить продукт до конца самому: спроектировать данные, написать API, собрать интерфейс и выкатить всё на сервер. Беру проекты целиком или подключаюсь к команде.",
    contactTitle: "Есть задача?",
    contactText: "Расскажите о проекте в паре строк, и обсудим детали.",
    copy: "Копировать",
    copied: "Скопировано",
    source: "Исходный код",
  },
  en: {
    nav: { work: "Work", about: "About", contact: "Contact" },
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
