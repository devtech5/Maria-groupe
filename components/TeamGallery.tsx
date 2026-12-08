"use client";

import { useRef } from "react";
import { Icon } from "@/components/icons";
import { EQUIPE } from "@/lib/content";

/** Galerie horizontale des photos de l'équipe (défilement natif, boutons et flèches du clavier). */
export function TeamGallery() {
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
        aria-label="Photos de l'équipe Maria GROUP"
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
        <button type="button" onClick={() => go(-1)} aria-label="Photo précédente">
          <Icon name="arrow" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Photo suivante">
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}
