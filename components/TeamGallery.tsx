"use client";

import { useRef } from "react";
import { Icon } from "@/components/icons";
import { useLang } from "@/components/LangProvider";
import { getContent } from "@/lib/content";
import { pick } from "@/lib/i18n";

const UI = {
  fr: { photos: "Photos de l'équipe Maria GROUP", prev: "Photo précédente", next: "Photo suivante" },
  en: { photos: "Photos of the Maria GROUP team", prev: "Previous photo", next: "Next photo" },
  es: { photos: "Fotos del equipo de Maria GROUP", prev: "Foto anterior", next: "Foto siguiente" },
};

/** Galerie horizontale des photos de l'équipe (défilement natif, boutons et flèches du clavier). */
export function TeamGallery() {
  const lang = useLang();
  const t = pick(UI, lang);
  const { EQUIPE } = getContent(lang);
  const track = useRef<HTMLDivElement>(null);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".team-shot");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="team-gallery">
      <div
        className="team-track"
        ref={track}
        tabIndex={0}
        aria-label={t.photos}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
          }
        }}
      >
        {EQUIPE.map((p, i) => (
          <figure key={p.src} className={`team-shot${i === 0 ? " is-wide" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} loading={i < 3 ? "eager" : "lazy"} style={p.pos ? { objectPosition: p.pos } : undefined} />
          </figure>
        ))}
      </div>
      <div className="team-nav">
        <button type="button" onClick={() => go(-1)} aria-label={t.prev}>
          <Icon name="arrow" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t.next}>
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
