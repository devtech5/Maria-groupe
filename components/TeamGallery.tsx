"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { useLang } from "@/components/LangProvider";
import { getContent } from "@/lib/content";
import { pick } from "@/lib/i18n";

const UI = {
  fr: { photos: "Photos de l'équipe Maria GROUP", prev: "Photo précédente", next: "Photo suivante", open: "Agrandir la photo", close: "Fermer", of: "sur" },
  en: { photos: "Photos of the Maria GROUP team", prev: "Previous photo", next: "Next photo", open: "Enlarge photo", close: "Close", of: "of" },
  es: { photos: "Fotos del equipo de Maria GROUP", prev: "Foto anterior", next: "Foto siguiente", open: "Ampliar la foto", close: "Cerrar", of: "de" },
};

/** Galerie horizontale des photos de l'équipe (défilement natif, boutons et flèches du clavier),
 *  chaque photo s'ouvre en grand dans une visionneuse. */
export function TeamGallery() {
  const lang = useLang();
  const t = pick(UI, lang);
  const { EQUIPE } = getContent(lang);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const count = EQUIPE.length;

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".team-shot");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const show = (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + count) % count));

  // Ouverture / fermeture de la visionneuse (dialog modale native : focus piégé, Échap).
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) {
      d.showModal();
      document.documentElement.classList.add("lightbox-open");
    }
    if (open === null && d.open) d.close();
    if (open === null) document.documentElement.classList.remove("lightbox-open");
  }, [open]);

  const photo = open !== null ? EQUIPE[open] : null;

  return (
    <div className="team-gallery">
      <div
        className="team-track"
        ref={track}
        tabIndex={0}
        aria-label={t.photos}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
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
            <button type="button" className="team-shot-btn" onClick={() => setOpen(i)} aria-label={`${t.open} : ${p.alt}`} aria-haspopup="dialog">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt="" loading={i < 3 ? "eager" : "lazy"} style={p.pos ? { objectPosition: p.pos } : undefined} />
              <span className="team-shot-zoom" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5" />
                </svg>
              </span>
            </button>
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

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={t.photos}
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("lightbox-stage")) setOpen(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") show(1);
          if (e.key === "ArrowLeft") show(-1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) show(dx < 0 ? 1 : -1);
        }}
      >
        {photo && open !== null && (
          <>
            <div className="lightbox-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={photo.src} src={photo.src} alt={photo.alt} />
            </div>
            <p className="lightbox-caption">
              <span>{photo.alt}</span>
              <span className="lightbox-count">
                {open + 1} {t.of} {count}
              </span>
            </p>
            <button type="button" className="lightbox-btn lightbox-close" onClick={() => setOpen(null)} aria-label={t.close}>
              <Icon name="close" />
            </button>
            <button type="button" className="lightbox-btn lightbox-prev" onClick={() => show(-1)} aria-label={t.prev}>
              <Icon name="arrow" />
            </button>
            <button type="button" className="lightbox-btn lightbox-next" onClick={() => show(1)} aria-label={t.next}>
              <Icon name="arrow" />
            </button>
          </>
        )}
      </dialog>
    </div>
  );
}
