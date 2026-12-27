import { pagePath, pick, type Project } from "./projects";
import { copy, profile, type Lang } from "./site";

// То, что видят поисковики и превью ссылок. Для каждого языка своя страница.
export const SITE = "https://atajan.org";
const langs = ["ru", "tk", "en"] as const;

export const seo: Record<Lang, { title: string; description: string; locale: string }> = {
  ru: {
    title: "Атаджан Аннабердиев — full-stack разработчик, Ашхабад",
    description:
      "Атаджан Аннабердиев (Atajan Annaberdiyev), программист из Ашхабада. Сайты, мобильные приложения, бэкенды и Telegram-боты: React Native, NestJS, PostgreSQL.",
    locale: "ru_RU",
  },
  tk: {
    title: "Atajan Annaberdiyev — full-stack programmist, Aşgabat",
    description:
      "Atajan Annaberdiyev, Aşgabatdan full-stack programmist. Saýtlar, mobil programmalar, backend we Telegram botlar: React Native, NestJS, PostgreSQL.",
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

/** Заголовок и описание главной или страницы проекта. */
export function pageSeo(lang: Lang, project?: Project) {
  if (!project) return seo[lang];
  return {
    title: `${project.title} — ${pick(project.type, lang)} | ${copy[lang].fullName}`,
    description: pick(project.description, lang),
    locale: seo[lang].locale,
  };
}

function projectJsonLd(lang: Lang, project: Project) {
  const url = SITE + pagePath(lang, project);
  return [
    {
      "@type": "CreativeWork",
      "@id": `${url}#project`,
      url,
      name: project.title,
      description: pick(project.description, lang),
      inLanguage: lang,
      ...(project.image && { image: new URL(project.image, SITE).href }),
      creator: {
        "@type": "Person",
        "@id": `${SITE}/#person`,
        name: copy[lang].fullName,
        url: `${SITE}/`,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: copy[lang].fullName, item: SITE + pagePath(lang) },
        { "@type": "ListItem", position: 2, name: project.title, item: url },
      ],
    },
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

function jsonLd(lang: Lang, project?: Project) {
  const graph = project ? projectJsonLd(lang, project) : homeJsonLd(lang);
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

// Кто раньше выбрал туркменский или английский, с главной сразу попадает на свою версию.
const restoreChoice =
  'try{var l=localStorage.getItem("lang-choice");if(l==="tk"||l==="en")location.replace("/"+l+"/"+location.hash)}catch(e){}';

export function headHtml(lang: Lang, project?: Project) {
  const { title, description, locale } = pageSeo(lang, project);
  const url = SITE + pagePath(lang, project);
  const image = new URL(project?.image ?? "/social-card.png", SITE).href;
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${pagePath(l, project)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${pagePath("ru", project)}" />`,
    `<meta property="og:type" content="${project ? "website" : "profile"}" />`,
    `<meta property="og:locale" content="${locale}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    ...(project?.image
      ? []
      : [
          `<meta property="og:image:width" content="1200" />`,
          `<meta property="og:image:height" content="630" />`,
        ]),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${jsonLd(lang, project)}</script>`,
    ...(lang === "ru" && !project ? [`<script>${restoreChoice}</script>`] : []),
  ].join("\n    ");
}
