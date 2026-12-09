"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";

type Props = {
  nom: string;
  titre: string;
  photo: string;
  photoPos: string;
  bioPhoto: string;
  bioPhotoPos: string;
  salutation: string;
  intro: string;
  axesIntro: string;
  axes: string[];
  suite: string[];
  citation: string;
  bio: string[];
};

/**
 * Page « Le mot de la Présidente » (modèle fourni : page du coordonnateur national du PPRC) :
 * texte à gauche avec « Lire la suite », portrait à droite avec « Lire la biographie ».
 */
export function MotPresidenteContent(m: Props) {
  const [open, setOpen] = useState(false);
  const [bio, setBio] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const suite = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (bio && !d.open) d.showModal();
    if (!bio && d.open) d.close();
  }, [bio]);

  useEffect(() => {
    if (open) suite.current?.focus({ preventScroll: true });
  }, [open]);

  return (
    <>
      <div className="container mp-grid">
        <div className="mp-text">
          <p className="mp-salut">{m.salutation}</p>
          <p>{m.intro}</p>
          <p>{m.axesIntro}</p>
          <ul className="mp-axes">
            {m.axes.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>

          <div id="mp-suite" className="mp-suite" hidden={!open} ref={suite} tabIndex={-1}>
            {m.suite.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <blockquote className="mp-citation">« {m.citation} »</blockquote>
            <div className="mp-signature">
              <span className="gold-rule" />
              <strong>{m.nom}</strong>
              <span>{m.titre}</span>
            </div>
          </div>

          <button type="button" className="btn btn-gold mp-btn" aria-expanded={open} aria-controls="mp-suite" onClick={() => setOpen((v) => !v)}>
            {open ? "Réduire" : "Lire la suite"} <Icon name={open ? "up" : "arrow"} />
          </button>
        </div>

        <figure className="mp-portrait">
          <div className="mp-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.photo} alt={`${m.nom}, ${m.titre}`} style={{ objectPosition: m.photoPos }} />
          </div>
          <figcaption>
            <strong>{m.nom}</strong>
            <span>{m.titre}</span>
          </figcaption>
          <button type="button" className="btn btn-primary mp-btn" onClick={() => setBio(true)} aria-haspopup="dialog">
            Lire la biographie <Icon name="arrow" />
          </button>
        </figure>
      </div>

      <dialog ref={dialog} className="org-dialog" aria-labelledby="mp-bio-title" onClose={() => setBio(false)} onClick={(e) => e.target === e.currentTarget && setBio(false)}>
        {bio && (
          <div className="org-dialog-inner">
            <button type="button" className="org-dialog-close" onClick={() => setBio(false)} aria-label="Fermer">
              <Icon name="close" />
            </button>
            <div className="org-photo org-dialog-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.bioPhoto} alt={`${m.nom}, ${m.titre}`} style={{ objectPosition: m.bioPhotoPos }} />
            </div>
            <div className="org-dialog-text">
              <span className="eyebrow">Biographie</span>
              <h2 id="mp-bio-title">{m.nom}</h2>
              <p className="org-poste">{m.titre}</p>
              <span className="gold-rule" />
              {m.bio.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
