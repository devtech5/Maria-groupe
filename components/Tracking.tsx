"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LangProvider";
import { localize, pick } from "@/lib/i18n";

const KEY = "maria-consent";
type Choice = "granted" | "denied";

const UI = {
  fr: {
    text: "Nous utilisons des cookies de mesure d'audience (Google et Meta) pour améliorer le site et nos communications. Vous pouvez les accepter ou les refuser.",
    accept: "Accepter",
    refuse: "Refuser",
    more: "En savoir plus",
  },
  en: {
    text: "We use audience measurement cookies (Google and Meta) to improve the website and our communications. You can accept or refuse them.",
    accept: "Accept",
    refuse: "Refuse",
    more: "Learn more",
  },
  es: {
    text: "Utilizamos cookies de medición de audiencia (Google y Meta) para mejorar el sitio y nuestras comunicaciones. Puede aceptarlas o rechazarlas.",
    accept: "Aceptar",
    refuse: "Rechazar",
    more: "Más información",
  },
};

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function loadGtm(id: string) {
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  addScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`);
}

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; loaded: boolean; version: string; push: Fbq };

function loadPixel(id: string) {
  const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
  if (w.fbq) return;
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as Fbq;
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  w.fbq = n;
  w._fbq = n;
  addScript("https://connect.facebook.net/en_US/fbevents.js");
  n("init", id);
  n("track", "PageView");
}

/** Bandeau de consentement et chargement de Google Tag Manager et du pixel Meta, après accord uniquement. */
export function Tracking({ gtm, pixel }: { gtm: string | null; pixel: string | null }) {
  const lang = useLang();
  const t = pick(UI, lang);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setChoice(readChoice());
    setReady(true);
    const reopen = () => setChoice(null);
    window.addEventListener("maria:consent", reopen);
    return () => window.removeEventListener("maria:consent", reopen);
  }, []);

  useEffect(() => {
    if (choice !== "granted") return;
    if (gtm) loadGtm(gtm);
    if (pixel) loadPixel(pixel);
  }, [choice, gtm, pixel]);

  const decide = (c: Choice) => {
    try {
      localStorage.setItem(KEY, c);
    } catch {
      /* stockage indisponible : le choix vaut pour cette visite */
    }
    setChoice(c);
  };

  if (!ready || choice) return null;
  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label="Cookies">
      <p>
        {t.text} <a href={`${localize("/mentions-legales", lang)}#cookies`}>{t.more}</a>
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-btn ghost" onClick={() => decide("denied")}>
          {t.refuse}
        </button>
        <button type="button" className="consent-btn" onClick={() => decide("granted")}>
          {t.accept}
        </button>
      </div>
    </div>
  );
}

/** Lien « Gérer les cookies » : rouvre le bandeau. */
export function ConsentLink({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="consent-link"
      onClick={() => {
        try {
          localStorage.removeItem(KEY);
        } catch {
          /* rien */
        }
        window.dispatchEvent(new Event("maria:consent"));
      }}
    >
      {label}
    </button>
  );
}
