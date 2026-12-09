"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/LangProvider";
import { LANGS, LANG_LABEL, localize, pick, splitLang, type Lang } from "@/lib/i18n";

const UI = {
  fr: { choose: "Choisir la langue", current: "Langue actuelle :" },
  en: { choose: "Choose language", current: "Current language:" },
  es: { choose: "Elegir idioma", current: "Idioma actual:" },
};

/** Drapeau de la langue (SVG en ligne, aucune ressource externe). */
export function Flag({ lang }: { lang: Lang }) {
  const id = useId().replace(/:/g, "");
  if (lang === "fr") {
    return (
      <svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="1" height="2" fill="#0055A4" />
        <rect x="1" width="1" height="2" fill="#fff" />
        <rect x="2" width="1" height="2" fill="#EF4135" />
      </svg>
    );
  }
  if (lang === "es") {
    return (
      <svg viewBox="0 0 3 2" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="3" height="2" fill="#AA151B" />
        <rect y=".5" width="3" height="1" fill="#F1BF00" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <clipPath id={`uk-t-${id}`}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#uk-t-${id})`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

/** Drapeau flottant en bas à gauche : affiche la langue en cours et permet d'en changer. */
export function LangFlag() {
  const lang = useLang();
  const t = pick(UI, lang);
  const { path } = splitLang(usePathname());
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`lang-flag${open ? " is-open" : ""}`} ref={root}>
      <ul className="lang-flag-menu" id={menuId} hidden={!open}>
        {LANGS.map((l) => (
          <li key={l}>
            {/* Lien classique (rechargement complet) pour que toute la page change de langue. */}
            <a
              href={localize(path, l)}
              lang={l}
              hrefLang={l}
              className={l === lang ? "is-current" : undefined}
              aria-current={l === lang ? "true" : undefined}
            >
              <span className="lang-flag-disc"><Flag lang={l} /></span>
              <span>{LANG_LABEL[l]}</span>
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="lang-flag-btn"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t.choose} (${t.current} ${LANG_LABEL[lang]})`}
        title={t.choose}
        onClick={() => setOpen(!open)}
      >
        <span className="lang-flag-disc"><Flag lang={lang} /></span>
        <span className="lang-flag-code">{lang.toUpperCase()}</span>
      </button>
    </div>
  );
}
