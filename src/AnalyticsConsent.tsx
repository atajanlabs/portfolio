import { useEffect, useState } from "react";

type Consent = "accepted" | "rejected";
const choiceKey = "atajan.analytics.consent.v1";
const visitorKey = "atajan.analytics.visitor.v1";
const allowedHosts = new Set(["https://us.i.posthog.com", "https://eu.i.posthog.com"]);
let active: { siteKey: string; host: string; visitor: string; controller: AbortController } | null = null;

function readChoice(): Consent | null {
  try {
    const stored = JSON.parse(localStorage.getItem(choiceKey) || "null") as { choice?: unknown; expires?: unknown } | null;
    return stored && typeof stored.expires === "number" && stored.expires > Date.now() && (stored.choice === "accepted" || stored.choice === "rejected") ? stored.choice : null;
  } catch { return null; }
}

function privacyRequested() {
  return navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

function capture(event: "$pageview" | "inquiry_sent") {
  if (!active || privacyRequested() || new URLSearchParams(window.location.search).has("preview")) return;
  let referrer = "";
  try { referrer = document.referrer ? new URL(document.referrer).hostname : ""; } catch { /* An invalid referrer is omitted. */ }
  const { siteKey, host, visitor, controller } = active;
  // An explicit allowlist prevents form content, query strings, email addresses and IDs from leaking into events.
  void fetch(`${host}/capture/`, {
    method: "POST", credentials: "omit", referrerPolicy: "no-referrer", keepalive: true,
    headers: { "Content-Type": "application/json" }, signal: controller.signal,
    body: JSON.stringify({ api_key: siteKey, event, properties: {
      distinct_id: visitor, $process_person_profile: false, atajan_surface: "portfolio",
      $current_url: `${window.location.origin}${window.location.pathname}`, $pathname: window.location.pathname,
      atajan_referrer: referrer === window.location.hostname ? "" : referrer,
    } }),
  }).catch(() => undefined);
}

/** Call only after the existing inquiry API has confirmed success. Contains no inquiry data. */
export function trackInquiry() { capture("inquiry_sent"); }

/** No SDK, script, cookie or external request is created until explicit consent. */
export function AnalyticsConsent({ siteKey, host = "https://us.i.posthog.com", locale = "en", disabled = false, routeKey = "/" }: {
  siteKey?: string; host?: string; locale?: "en" | "ru"; disabled?: boolean; routeKey?: string;
}) {

  const ru = locale === "ru";
  const [choice, setChoice] = useState<Consent | null>(() => privacyRequested() ? "rejected" : readChoice());

  const [open, setOpen] = useState(() => !privacyRequested() && !readChoice());
  const privateBrowser = privacyRequested();
  const [storageError, setStorageError] = useState(false);
  const normalizedHost = host.replace(/\/$/, "");
  const configured = Boolean(siteKey && allowedHosts.has(normalizedHost));

  useEffect(() => {
    const update = (event: StorageEvent) => { if (event.key === choiceKey) setChoice(privacyRequested() ? "rejected" : readChoice()); };
    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }, []);

  useEffect(() => {
    active?.controller.abort(); active = null;
    if (disabled || !configured || choice !== "accepted" || privateBrowser || new URLSearchParams(window.location.search).has("preview")) return;
    let visitor: string | null = null;
    try { visitor = localStorage.getItem(visitorKey); } catch { /* Session-only analytics still needs explicit consent. */ }
    if (!visitor || !/^[a-f0-9-]{36}$/.test(visitor)) {
      visitor = crypto.randomUUID();
      try { localStorage.setItem(visitorKey, visitor); } catch { /* The consented identifier remains session-only if storage is unavailable. */ }
    }
    active = { siteKey: siteKey!, host: normalizedHost, visitor, controller: new AbortController() };
    capture("$pageview");
    return () => { active?.controller.abort(); active = null; };
  }, [choice, configured, disabled, privateBrowser, siteKey, normalizedHost, routeKey]);

  function choose(value: Consent) {
    active?.controller.abort(); active = null;
    setChoice(value); setOpen(false);
    try {
      localStorage.setItem(choiceKey, JSON.stringify({ choice: value, expires: Date.now() + 180 * 24 * 60 * 60 * 1000 }));
      if (value === "rejected") localStorage.removeItem(visitorKey);
    } catch { setStorageError(true); }
  }

  if (!configured || disabled) return null;
  return <>
    <button type="button" className="analytics-consent-toggle" onClick={() => setOpen(true)}>{ru ? "Настройки приватности" : "Privacy preferences"}</button>
    {open && <section className="analytics-consent" aria-label={ru ? "Настройки аналитики" : "Analytics preferences"}>
      <h2>{ru ? "Аналитика — с вашего согласия" : "Analytics, with your permission"}</h2>
      <p>{ru ? "Мы используем PostHog для подсчёта посещений и отправленных заявок. Содержимое форм не передаётся, сессии не записываются. Ваш выбор можно изменить здесь в любое время." : "We use PostHog to count visits and completed inquiries. Form content is never sent and sessions are not recorded. You can change your choice here at any time."}</p>
      {privateBrowser && <p>{ru ? "Сигнал приватности вашего браузера отключает аналитику." : "Your browser’s privacy signal keeps analytics disabled."}</p>}
      {storageError && <p className="analytics-consent-error" role="status">{ru ? "Браузер не разрешает сохранить выбор. Он действует только на этой странице." : "Your browser cannot save this choice. It applies to this page only."}</p>}
      <div className="analytics-consent-actions"><button type="button" className="button secondary" onClick={() => choose("rejected")}>{ru ? "Только необходимые" : "Essential only"}</button>{!privateBrowser && <button type="button" className="button primary" onClick={() => choose("accepted")}>{ru ? "Разрешить аналитику" : "Allow analytics"}</button>}<button type="button" className="text-button" onClick={() => setOpen(false)}>{ru ? "Закрыть" : "Close"}</button></div>
    </section>}
  </>;
}
