import { projects, type Project } from "./projects";
import { services, type Service } from "./services";
import { langPath, type Lang } from "./site";

/** Страница сайта, кроме главной. Главная везде обозначается как undefined. */
export type Page = { project: Project } | { service: Service };

export const allPages: (Page | undefined)[] = [
  undefined,
  ...services.map((service) => ({ service })),
  ...projects.map((project) => ({ project })),
];

/** Адрес страницы на нужном языке. */
export function pagePath(lang: Lang, page?: Page): string {
  if (!page) return langPath[lang];
  return (
    langPath[lang] +
    ("project" in page ? `projects/${page.project.slug}/` : `services/${page.service.slug}/`)
  );
}

export function pageFromPath(pathname: string): Page | undefined {
  const [, section, slug] = pathname.match(/\/(projects|services)\/([^/]+)/) ?? [];
  return allPages.find(
    (page) =>
      page &&
      ("project" in page
        ? section === "projects" && page.project.slug === slug
        : section === "services" && page.service.slug === slug),
  );
}
