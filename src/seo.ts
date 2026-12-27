import { pagePath, type Page } from "./pages";
import { pick, type Project } from "./projects";
import type { Service } from "./services";
import { copy, profile, type Lang } from "./site";

// То, что видят поисковики и превью ссылок. Для каждого языка своя страница.
export const SITE = "https://atajan.org";
const langs = ["ru", "tk", "en"] as const;

export const seo: Record<Lang, { title: string; description: string; locale: string }> = {
  ru: {
    title: "Разработка сайтов в Ашхабаде — Атаджан Аннабердиев",
    description:
      "Создание сайтов, интернет-магазинов, мобильных приложений и Telegram-ботов в Ашхабаде и по Туркменистану. Программист Атаджан Аннабердиев (Atajan Annaberdiyev).",
    locale: "ru_RU",
  },
  tk: {
    title: "Aşgabatda saýt döretmek — Atajan Annaberdiyev",
    description:
      "Aşgabatda we Türkmenistanda web saýt ýasamak: saýtlar, onlaýn dükanlar, mobil programmalar we Telegram botlar. Programmist Atajan Annaberdiyev.",
    locale: "tk_TM",
  },
  en: {
    title: "Atajan Annaberdiyev — full-stack developer, Ashgabat",
    description:
      "Atajan Annaberdiyev (Атаджан Аннабердиев), full-stack developer from Ashgabat, Turkmenistan. Websites, mobile apps, backends and Telegram bots: React Native, NestJS, PostgreSQL.",
    locale: "en_US",
  },
};

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Заголовок и описание страницы. */
export function pageSeo(lang: Lang, page?: Page) {
  if (!page) return seo[lang];
  if ("service" in page) {
    const { seoTitle, description } = page.service.text[lang];
    return {
      title: `${seoTitle} | ${copy[lang].fullName}`,
      description,
      locale: seo[lang].locale,
    };
  }
  const { project } = page;
  return {
    title: `${project.title} — ${pick(project.type, lang)} | ${copy[lang].fullName}`,
    description: pick(project.description, lang),
    locale: seo[lang].locale,
  };
}

const personJsonLd = (lang: Lang) => ({
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: copy[lang].fullName,
  url: `${SITE}/`,
});

const breadcrumbs = (lang: Lang, name: string, url: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: copy[lang].fullName, item: SITE + pagePath(lang) },
    { "@type": "ListItem", position: 2, name, item: url },
  ],
});

function serviceJsonLd(lang: Lang, service: Service) {
  const url = SITE + pagePath(lang, { service });
  const { title, description } = service.text[lang];
  return [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      url,
      name: title,
      description,
      areaServed: { "@type": "Country", name: "Turkmenistan" },
      provider: personJsonLd(lang),
    },
    breadcrumbs(lang, title, url),
  ];
}

function projectJsonLd(lang: Lang, project: Project) {
  const url = SITE + pagePath(lang, { project });
  return [
    {
      "@type": "CreativeWork",
      "@id": `${url}#project`,
      url,
      name: project.title,
      description: pick(project.description, lang),
      inLanguage: lang,
      ...(project.image && { image: new URL(project.image, SITE).href }),
      creator: personJsonLd(lang),
    },
    breadcrumbs(lang, project.title, url),
  ];
}

function homeJsonLd(lang: Lang) {
  const url = SITE + pagePath(lang);
  const graph: object[] = [
    {
      "@type": "ProfilePage",
      "@id": url,
      url,
      inLanguage: lang,
      mainEntity: { "@id": `${SITE}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: copy[lang].fullName,
      alternateName: [...new Set([copy.en.fullName, copy.ru.fullName])].filter(
        (name) => name !== copy[lang].fullName,
      ),
      url: `${SITE}/`,
      jobTitle: "Full-stack developer",
      address: { "@type": "PostalAddress", addressLocality: "Ashgabat", addressCountry: "TM" },
      email: `mailto:${profile.email}`,
      sameAs: [profile.github, profile.linkedin, profile.instagram, profile.telegram],
    },
  ];
  // Название сайта Google берёт с главной.
  if (lang === "ru")
    graph.push({
      "@type": "WebSite",
      name: copy.en.fullName,
      alternateName: [copy.ru.fullName, "atajan.org"],
      url: `${SITE}/`,
    });
  return graph;
}

function jsonLd(lang: Lang, page?: Page) {
  const graph = !page
    ? homeJsonLd(lang)
    : "service" in page
      ? serviceJsonLd(lang, page.service)
      : projectJsonLd(lang, page.project);
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

// Кто раньше выбрал туркменский или английский, с главной сразу попадает на свою версию.
const restoreChoice =
  'try{var l=localStorage.getItem("lang-choice");if(l==="tk"||l==="en")location.replace("/"+l+"/"+location.hash)}catch(e){}';

export function headHtml(lang: Lang, page?: Page) {
  const { title, description, locale } = pageSeo(lang, page);
  const url = SITE + pagePath(lang, page);
  const cover = page && "project" in page ? page.project.image : undefined;
  const image = new URL(cover ?? "/social-card.png", SITE).href;
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${pagePath(l, page)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${pagePath("ru", page)}" />`,
    `<meta property="og:type" content="${page ? "website" : "profile"}" />`,
    `<meta property="og:locale" content="${locale}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    ...(cover
      ? []
      : [
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
        ]),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${jsonLd(lang, page)}</script>`,
    ...(lang === "ru" && !page ? [`<script>${restoreChoice}</script>`] : []),
  ].join("\n    ");
}
