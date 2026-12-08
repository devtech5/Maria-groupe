"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import type { Membre, Pole } from "@/lib/content";

function Portrait({ m, className = "" }: { m: Membre; className?: string }) {
  return (
    <div className={`org-photo ${className}`}>
      {m.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={m.photo} alt={`${m.nom}, ${m.poste}`} style={{ objectPosition: m.photoPos }} loading="lazy" />
      ) : (
        <span className="org-initiales" aria-hidden="true">
          {m.initiales}
        </span>
      )}
    </div>
  );
}

/** Organigramme : Direction générale, services rattachés, puis les trois pôles. */
export function OrgChart({ lead, services, poles }: { lead: Membre; services: string[]; poles: Pole[] }) {
  return (
    <div className="org-chart reveal">
      <div className="org-lead">
        <Portrait m={lead} className="org-lead-photo" />
        <div>
          <span className="org-kicker">Direction générale</span>
          <strong>{lead.nom}</strong>
          <span>{lead.poste}</span>
        </div>
      </div>
      {services.length > 0 && (
        <ul className="org-services" aria-label="Services rattachés à la Direction générale">
          {services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}
      <ul className="org-poles">
        {poles.map((p) => (
          <li key={p.key}>
            <Link href={p.href} className="org-pole">
              <span className="org-pole-icon">
                <Icon name={p.icon} />
              </span>
              <span className="org-pole-num">{p.num}</span>
              <strong>{p.name}</strong>
              <span className="org-pole-sub">{p.sub}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Cartes de l'équipe de direction, avec la biographie dans une fenêtre. */
export function OrgTeam({ membres }: { membres: Membre[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const m = open !== null ? membres[open] : null;

  return (
    <>
      <ul className="org-team">
        {membres.map((p, i) => (
          <li key={p.nom} className={`org-card reveal reveal-delay-${(i % 4) + 1}`}>
            <button type="button" className="org-card-btn" onClick={() => setOpen(i)} aria-haspopup="dialog">
              <span className="org-flip">
                <span className="org-face org-front">
                  <Portrait m={p} />
                  <span className="org-overlay">
                    <strong>{p.nom}</strong>
                    <span className="org-overlay-more">
                      Lire la bio <Icon name="arrow" />
                    </span>
                  </span>
                </span>
                <span className="org-face org-back" aria-hidden="true">
                  <span className="org-back-poste">{p.poste}</span>
                  <span className="org-back-rule" />
                  <span className="org-back-dept">{p.departement}</span>
                  <span className="org-back-btn">
                    Lire la bio <Icon name="arrow" />
                  </span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="org-dialog"
        aria-labelledby="org-dialog-title"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {m && (
          <div className="org-dialog-inner">
            <button type="button" className="org-dialog-close" onClick={() => setOpen(null)} aria-label="Fermer">
              <Icon name="close" />
            </button>
            <Portrait m={m} className="org-dialog-photo" />
            <div className="org-dialog-text">
              <span className="eyebrow">{m.departement}</span>
              <h2 id="org-dialog-title">{m.nom}</h2>
              <p className="org-poste">{m.poste}</p>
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
