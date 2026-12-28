import { metrikaId } from "./site";

/*
  Яндекс Метрика: посещения и нажатия на контакты.
  Включается, когда в src/site.ts указан metrikaId, и работает только на atajan.org,
  чтобы локальный запуск не портил статистику.

  В Метрике создай четыре цели типа «JavaScript-событие» с идентификаторами
  whatsapp, telegram, phone и email.
*/

type Ym = ((...args: unknown[]) => void) & { a?: unknown[][]; l?: number };
declare global {
  interface Window {
    ym?: Ym;
  }
}

function goalFor(href: string): string | undefined {
  if (href.startsWith("https://wa.me/")) return "whatsapp";
  if (href.startsWith("https://t.me/")) return "telegram";
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("mailto:")) return "email";
}

export function startAnalytics() {
  if (!metrikaId || window.location.hostname !== "atajan.org") return;

  // Пока скрипт Метрики грузится, вызовы копятся в очереди ym.a: он разберёт их сам.
  const queue: Ym = (...args) => {
    (queue.a ??= []).push(args);
  };
  queue.l = Date.now();
  const ym = (window.ym ??= queue);

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://mc.yandex.ru/metrika/tag.js";
  document.head.append(script);

  // Запись действий посетителей (Вебвизор) и карта кликов выключены: нужны только цифры.
  ym(metrikaId, "init", { webvisor: false, clickmap: false, trackLinks: true, accurateTrackBounce: true });

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    const goal = link && goalFor(link.href);
    if (goal) window.ym?.(metrikaId, "reachGoal", goal);
  });
}
