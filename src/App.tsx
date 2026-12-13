import { useEffect, useState } from "react";
import Orbit from "./Orbit";
import { projects, type Project, type Text } from "./projects";
import { copy, profile, stack, type Lang } from "./site";

const base = import.meta.env.BASE_URL;

function initialLang(): Lang {
  const saved = localStorage.getItem("lang");
  if (saved === "ru" || saved === "en") return saved;
  return /^(ru|tk|uk|be|kk|uz|ky)/i.test(navigator.language) ? "ru" : "en";
}

const pick = (text: Text, lang: Lang) => (lang === "en" && text.en) || text.ru;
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

function Cover({ project }: { project: Project }) {
  if (project.image)
    return (
      <img
        src={asset(project.image)}
        alt={project.title}
        loading="lazy"
        decoding="async"
      />
    );
  return (
    <div className="cover-fallback" aria-hidden="true">
      <span>{project.title}</span>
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
  return (
    <article className="project">
      <a
        className="project-media"
        href={main?.url}
        target="_blank"
        rel="noreferrer"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Cover project={project} />
      </a>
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
        <h3>{project.title}</h3>
        <p>{pick(project.description, lang)}</p>
        {project.stack.length > 0 && (
          <ul className="chips mono" aria-label="Stack">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {project.links && project.links.length > 0 && (
          <div className="project-links">
            {project.links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                {link.label} <Arrow />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [copied, setCopied] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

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
      <a className="skip" href="#work">
        Skip to content
      </a>
      <header className="topbar">
        <a className="brand mono" href="#top">
          atajan<span className="accent">.</span>org
        </a>
        <nav aria-label="Main">
          <a href="#work">{t.nav.work}</a>
          <a href="#about">{t.nav.about}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>
        <div className="lang mono" role="group" aria-label="Language">
          {(["ru", "en"] as const).map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
            >
              {code}
            </button>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <Orbit />
          <div className="hero-inner">
            <p className="prompt mono">
              <span className="accent">~</span> $ {t.prompt}
              <span className="caret" aria-hidden="true" />
            </p>
            <h1>
              {profile.name}
              <span className="accent">.</span>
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

        <section id="contact" className="section contact">
          <p className="label mono" data-reveal>
            // {t.contactTitle}
          </p>
          <a className="email" href={`mailto:${profile.email}`} data-reveal>
            {profile.email}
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
            <a href={profile.instagram} target="_blank" rel="noreferrer">
              Instagram <Arrow />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href={profile.source} target="_blank" rel="noreferrer">
          {t.source} <Arrow />
        </a>
      </footer>
    </>
  );
}
