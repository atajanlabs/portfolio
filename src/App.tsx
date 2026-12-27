import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import Orbit from "./Orbit";
import { pagePath, type Page } from "./pages";
import { pick, projects, type Project } from "./projects";
import { pageSeo } from "./seo";
import { servicesForOffer, services, type Service } from "./services";
import {
  copy,
  langLabel,
  langPath,
  metrikaId,
  offerPrices,
  profile,
  USD_TO_TMT,
  stack,
  type Lang,
  type OfferId,
} from "./site";

const base = import.meta.env.BASE_URL;

// Язык задаёт адрес: / русский, /tk/ туркменский, /en/ английский.
// Выбор человека сохраняем под этим ключом: по нему главная сама открывает нужную версию
// (короткий скрипт в seo.ts). Поисковики ничего не выбирают и видят каждый адрес как есть.
const LANG_KEY = "lang-choice";

// Цена «от»: на туркменском в манатах (по курсу USD_TO_TMT), на русском и английском в долларах.
function formatPrice(id: OfferId, lang: Lang): string | null {
  const p = offerPrices[id];
  if (p.usd == null) return null;
  const amount = lang === "tk" ? p.usd * USD_TO_TMT : p.usd;
  const n = amount.toLocaleString(lang === "en" ? "en-US" : "ru-RU");
  const perMonth = p.monthly ? { ru: " / мес", tk: " / aý", en: " / mo" }[lang] : "";
  // «по договору»: окончательная цена оговаривается отдельно
  const note = p.negotiable ? `, ${copy[lang].negotiable}` : "";
  if (lang === "tk") return `${n} manatdan başlap${perMonth}${note}`;
  if (lang === "en") return `from $${n}${perMonth}${note}`;
  return `от $${n}${perMonth}${note}`;
}

// Срок «от N дней». Для ежемесячных услуг вместо срока пишем «ежемесячно».
function formatTime(id: OfferId, lang: Lang): string | null {
  const p = offerPrices[id];
  if (p.monthly) return copy[lang].monthly;
  if (p.days == null) return null;
  if (lang === "tk") return `${p.days} günden başlap`;
  if (lang === "en") return `from ${p.days} days`;
  return `от ${p.days} дн.`;
}

const pad = (n: number) => String(n).padStart(2, "0");
const asset = (path: string) =>
  /^https?:\/\//.test(path) ? path : base + path.replace(/^\//, "");

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

function Cover({ project, lang, eager }: { project: Project; lang: Lang; eager?: boolean }) {
  if (project.image)
    return (
      <img
        src={asset(project.image)}
        alt={project.title}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    );
  // Пока нет скриншота: обложка с названием и типом проекта.
  return (
    <div className="cover-fallback" aria-hidden="true">
      <span>{project.title}</span>
      <small className="mono">{pick(project.type, lang)}</small>
    </div>
  );
}

function ProjectRow({
  project,
  index,
  lang,
}: {
  project: Project;
  index: number;
  lang: Lang;
}) {
  const t = copy[lang];
  const main = project.links?.[0];
  // Картинка кликабельна, только если есть и скриншот, и ссылка.
  // Заглушку без скриншота не делаем ссылкой (например, labs.atajan.org открывает только вход).
  const media =
    project.image && main ? (
      <a
        className="project-media"
        href={main.url}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Cover project={project} lang={lang} />
      </a>
    ) : (
      <div className="project-media" aria-hidden="true">
        <Cover project={project} lang={lang} />
      </div>
    );
  return (
    <article className="project">
      {media}
      <div className="project-body">
        <div className="project-meta mono">
          <span className="accent">{pad(index + 1)}</span>
          <span>{pick(project.type, lang)}</span>
          {project.year && <span>{project.year}</span>}
          {project.inProgress && (
            <span className="badge">
              <i /> {t.inProgress}
            </span>
          )}
        </div>
        <h3>
          <a href={pagePath(lang, { project })}>{project.title}</a>
        </h3>
        <p>{pick(project.description, lang)}</p>
        {project.stack.length > 0 && (
          <ul className="chips mono" aria-label="Stack">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        <div className="project-links">
          <a href={pagePath(lang, { project })}>{t.projectPage}</a>
          <ExternalLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function ExternalLinks({ project }: { project: Project }) {
  return project.links?.map((link) => (
    <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
      {link.label} <Arrow />
    </a>
  ));
}

/** Подробный кейс: показываются только заполненные блоки. */
function CaseDetails({ project, lang }: { project: Project; lang: Lang }) {
  const t = copy[lang];
  const { task, features, result, gallery, review } = project;
  return (
    <>
      {task && (
        <Detail title={t.taskTitle}>
          <p className="detail-text">{pick(task, lang)}</p>
        </Detail>
      )}
      {features && (
        <Detail title={t.featuresTitle}>
          <ul className="detail-list">
            {features.map((feature) => (
              <li key={feature.title.ru}>
                <h3>{pick(feature.title, lang)}</h3>
                <p>{pick(feature.text, lang)}</p>
              </li>
            ))}
          </ul>
        </Detail>
      )}
      {result && (
        <Detail title={t.resultTitle}>
          <p className="detail-text">{pick(result, lang)}</p>
        </Detail>
      )}
      {gallery && (
        <Detail title={t.galleryTitle}>
          <div className="gallery">
            {gallery.map(({ image, caption }) => (
              <figure key={image.ru}>
                <img src={asset(pick(image, lang))} alt="" loading="lazy" decoding="async" />
                <figcaption className="muted">{pick(caption, lang)}</figcaption>
              </figure>
            ))}
          </div>
        </Detail>
      )}
      {review && (
        <Detail title={t.reviewTitle}>
          <blockquote className="review">
            <p className="detail-text">{pick(review.quote, lang)}</p>
            <footer className="muted">
              {review.author}, {pick(review.role, lang)}
            </footer>
          </blockquote>
        </Detail>
      )}
    </>
  );
}

function Detail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="detail">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

/** Содержимое страницы /services/<slug>/. Контакты под ним общие с главной. */
function ServicePage({ service, lang }: { service: Service; lang: Lang }) {
  const t = copy[lang];
  const text = service.text[lang];
  const examples = projects.filter((project) => service.examples.includes(project.slug));
  const message = encodeURIComponent(`${t.askText} ${text.title}`);
  return (
    <>
      <article className="section project-page">
        <a className="back mono" href={`${langPath[lang]}#services`}>
          ← {t.allServices}
        </a>
        <h1 className="section-title">{text.title}</h1>
        <p className="about-text service-lead">{text.lead}</p>
        <div className="actions">
          <a
            className="button primary"
            href={`${profile.whatsapp}?text=${message}`}
            target="_blank"
            rel="noreferrer"
          >
            {t.askWhatsApp}
          </a>
          <a className="button" href={profile.telegram} target="_blank" rel="noreferrer">
            {t.askTelegram}
          </a>
        </div>

        <Detail title={t.pricesTitle}>
          <ul className="detail-list">
            {t.offers
              .filter((offer) => service.offers.includes(offer.id))
              .map((offer) => (
                <li key={offer.id}>
                  <div className="price-row">
                    <h3>{offer.title}</h3>
                    <strong>{formatPrice(offer.id, lang) ?? t.priceEmpty}</strong>
                  </div>
                  <p>{offer.text}</p>
                  <ul className="chips mono">
                    {offer.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
          </ul>
        </Detail>
        <Detail title={t.fitsTitle}>
          <ul className="bullets">
            {text.fits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Detail>
        <Detail title={t.examplesTitle}>
          <div className="examples">
            {examples.map((project) => (
              <a key={project.slug} href={pagePath(lang, { project })}>
                <div className="project-media">
                  <Cover project={project} lang={lang} />
                </div>
                <h3>{project.title}</h3>
                <p className="muted">
                  {pick(project.type, lang)}
                  {project.inProgress && ` · ${t.inProgress}`}
                </p>
              </a>
            ))}
          </div>
        </Detail>
        <Detail title={t.prepareTitle}>
          <ul className="bullets">
            {text.prepare.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="muted detail-note">{t.prepareNote}</p>
        </Detail>
        <Detail title={t.faqTitle}>
          <ul className="detail-list">
            {text.faq.map(({ q, a }) => (
              <li key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </li>
            ))}
          </ul>
        </Detail>
      </article>
      <nav className="section other-work" aria-label={t.otherServices}>
        <p className="label mono">// {t.otherServices}</p>
        <ul>
          {services
            .filter((other) => other !== service)
            .map((other) => (
              <li key={other.slug}>
                <a href={pagePath(lang, { service: other })}>
                  <strong>{other.text[lang].title}</strong>
                </a>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}

/** Содержимое страницы /projects/<slug>/. Контакты под ним общие с главной. */
function ProjectPage({ project, lang }: { project: Project; lang: Lang }) {
  const t = copy[lang];
  return (
    <>
      <article className="section project-page">
        <a className="back mono" href={`${langPath[lang]}#work`}>
          ← {t.allWork}
        </a>
        <h1 className="section-title">{project.title}</h1>
        <div className="project-media">
          <Cover project={project} lang={lang} eager />
        </div>
        <div className="project-page-grid">
          <div className="project-meta mono">
            <span>{pick(project.type, lang)}</span>
            {project.year && <span>{project.year}</span>}
            {project.inProgress && (
              <span className="badge">
                <i /> {t.inProgress}
              </span>
            )}
          </div>
          <div>
            <p className="about-text">{pick(project.description, lang)}</p>
            {project.stack.length > 0 && (
              <ul className="chips mono" aria-label="Stack">
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {project.links && project.links.length > 0 && (
              <div className="project-links">
                <ExternalLinks project={project} />
              </div>
            )}
          </div>
        </div>
        <CaseDetails project={project} lang={lang} />
      </article>
      <nav className="section other-work" aria-label={t.otherWork}>
        <p className="label mono">// {t.otherWork}</p>
        <ul>
          {projects
            .filter((other) => other !== project)
            .map((other) => (
              <li key={other.slug}>
                <a href={pagePath(lang, { project: other })}>
                  <strong>{other.title}</strong>
                  <span className="mono muted">{pick(other.type, lang)}</span>
                </a>
              </li>
            ))}
        </ul>
      </nav>
    </>
  );
}

function Home({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return (
    <>
      <section className="hero">
        <Orbit />
        <div className="hero-inner">
          <p className="prompt mono">
            <span className="accent">~</span> $ {t.prompt}
            <span className="caret" aria-hidden="true" />
          </p>
          <h1>
            {profile.name}
            <span className="accent">.</span>{" "}
            <span className="full-name">{t.fullName}</span>
          </h1>
          <p className="role mono">
            {t.role} <span className="muted">· {t.location}</span>
          </p>
          <p className="lead">{t.lead}</p>
          <p className="now mono">
            <i aria-hidden="true" />
            <span className="muted">{t.now}:</span> {t.nowText}
          </p>
          <div className="actions">
            <a className="button primary" href="#work">
              {t.ctaWork}
            </a>
            <a className="button" href="#contact">
              {t.ctaContact}
            </a>
          </div>
        </div>
      </section>

      <div className="ticker mono" aria-hidden="true">
        <div>
          {[...stack, ...stack].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

      <section id="work" className="section">
        <h2 className="section-title" data-reveal>
          {t.workTitle} <sup className="mono">({pad(projects.length)})</sup>
        </h2>
        <div className="projects">
          {projects.map((project, index) => (
            <div key={project.title} data-reveal>
              <ProjectRow project={project} index={index} lang={lang} />
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="section offers-section">
        <h2 className="section-title" data-reveal>
          {t.servicesTitle}
        </h2>
        <p className="offers-lead" data-reveal>
          {t.servicesLead}
        </p>
        <ul className="offers">
          {t.offers.map((offer, i) => {
            const pages = servicesForOffer(offer.id);
            return (
              <li key={offer.id} className="offer" data-reveal>
                <span className="mono accent">{pad(i + 1)}</span>
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
                <ul className="chips mono">
                  {offer.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <dl className="offer-terms">
                  <div>
                    <dt className="mono">{t.priceLabel}</dt>
                    <dd>{formatPrice(offer.id, lang) ?? t.priceEmpty}</dd>
                  </div>
                  <div>
                    <dt className="mono">{t.timeLabel}</dt>
                    <dd>{formatTime(offer.id, lang) ?? t.timeEmpty}</dd>
                  </div>
                </dl>
                <div className="project-links">
                  {pages.map((service) => (
                    <a key={service.slug} href={pagePath(lang, { service })}>
                      {pages.length > 1 ? service.text[lang].title : t.servicePage}
                    </a>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>

        <p className="label mono process-label" data-reveal>
          // {t.processTitle}
        </p>
        <ol className="process" data-reveal>
          {t.process.map((step, i) => (
            <li key={step.title}>
              <span className="mono accent">{pad(i + 1)}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="actions" data-reveal>
          <a className="button primary" href="#contact">
            {t.ctaContact}
          </a>
        </div>
      </section>

      <section id="about" className="section about">
        <h2 className="section-title" data-reveal>
          {t.aboutTitle}
        </h2>
        <div className="about-grid" data-reveal>
          <p className="about-text">{t.about}</p>
          <div>
            <p className="label mono">// {t.doTitle}</p>
            <ul className="services">
              {t.services.map((service, i) => (
                <li key={service.title}>
                  <span className="mono accent">{pad(i + 1)}</span>
                  <div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

/** Без page это главная. */
export default function App({ initialLang, page }: { initialLang: Lang; page?: Page }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = copy[lang];
  // Разделы главной: на других страницах ссылки на них ведут обратно на главную.
  const home = page ? langPath[lang] : "";
  const [emailUser, emailDomain] = profile.email.split("@");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = pageSeo(lang, page).title;
  }, [lang, page]);

  function chooseLang(event: MouseEvent, code: Lang) {
    // Открыть в новой вкладке: пусть сработает обычная ссылка.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setLang(code);
    window.history.replaceState(null, "", pagePath(code, page) + window.location.hash);
    try {
      localStorage.setItem(LANG_KEY, code);
    } catch {
      // не сохранилось, не страшно
    }
  }

  // Шапке нужен фон, когда страница прокручена, иначе она наезжает на текст.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <>
      <a className="skip" href={page ? "#top" : "#work"}>
        Skip to content
      </a>
      <header className={scrolled ? "topbar is-scrolled" : "topbar"}>
        <a className="brand mono" href={home || "#top"}>
          atajan<span className="accent">.</span>org
        </a>
        <nav aria-label="Main">
          <a href={`${home}#work`}>{t.nav.work}</a>
          <a href={`${home}#services`}>{t.nav.services}</a>
          <a href={`${home}#about`}>{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="lang mono" role="group" aria-label="Language">
          {(["ru", "tk", "en"] as const).map((code) => (
            <a
              key={code}
              href={pagePath(code, page)}
              hrefLang={code}
              lang={code}
              aria-current={lang === code ? "true" : undefined}
              onClick={(event) => chooseLang(event, code)}
            >
              {langLabel[code]}
            </a>
          ))}
        </div>
      </header>

      <main id="top">
        {!page ? (
          <Home lang={lang} />
        ) : "service" in page ? (
          <ServicePage service={page.service} lang={lang} />
        ) : (
          <ProjectPage project={page.project} lang={lang} />
        )}

        <section id="contact" className="section contact">
          <p className="label mono" data-reveal>
            // {t.contactTitle}
          </p>
          <a className="email" href={`mailto:${profile.email}`} data-reveal>
            {/* Переносим строку только перед «@», а не посреди адреса */}
            <span>{emailUser}</span>
            <wbr />
            <span>@{emailDomain}</span>
          </a>
          <p className="contact-text" data-reveal>
            {t.contactText}
          </p>
          <a className="phone mono" href={`tel:${profile.phone}`} data-reveal>
            {profile.phoneDisplay}
          </a>
          <div className="contact-links mono" data-reveal>
            <button type="button" onClick={copyEmail}>
              {copied ? t.copied : t.copy}
            </button>
            <a href={profile.telegram} target="_blank" rel="noreferrer">
              Telegram <Arrow />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp <Arrow />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <Arrow />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Arrow />
            </a>
            <a href={profile.instagram} target="_blank" rel="noreferrer">
              Instagram <Arrow />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer mono">
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} {t.fullName}
        </span>
        {metrikaId && <span>{t.analyticsNote}</span>}
        <a href={profile.source} target="_blank" rel="noreferrer">
          {t.source} <Arrow />
        </a>
      </footer>
    </>
  );
}
