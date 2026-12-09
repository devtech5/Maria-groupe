/* Blocs de mise en page réutilisés par les pages. */
import Link from "@/components/LocalLink";
import type { CSSProperties, ReactNode } from "react";
import { Icon, Pattern, type IconName } from "@/components/icons";
import { GoldArcs } from "@/components/da";
import { getContent } from "@/lib/content";
import { pick, quote } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { bgStyle } from "@/lib/style";

const UI = {
  fr: {
    home: "Accueil",
    ctaTitle: "Un projet ? Parlons-en.",
    ctaText:
      "Construction, immobilier, mines ou recherche de financement : présentez-nous votre projet, nous revenons vers vous rapidement.",
    contact: "Nous contacter",
    emblem: "Emblème Maria GROUP",
  },
  en: {
    home: "Home",
    ctaTitle: "A project in mind? Let's talk.",
    ctaText: "Construction, real estate, mining or financing: tell us about your project and we will get back to you quickly.",
    contact: "Contact us",
    emblem: "Maria GROUP emblem",
  },
  es: {
    home: "Inicio",
    ctaTitle: "¿Tiene un proyecto? Hablemos.",
    ctaText:
      "Construcción, inmobiliaria, minería o búsqueda de financiación: preséntenos su proyecto y le responderemos rápidamente.",
    contact: "Contactarnos",
    emblem: "Emblema de Maria GROUP",
  },
};

function delay(n: number) {
  return n ? ` reveal-delay-${n}` : "";
}

/** Style d'une photo de fond facultative (URL déjà validée côté serveur). */
export { bgStyle };

type Crumb = string | { href: string; label: string };

export async function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  image,
  imagePos,
  className,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  crumbs: Crumb[];
  image?: string;
  imagePos?: string;
  className?: string;
}) {
  const t = pick(UI, await getLang());
  const last = crumbs[crumbs.length - 1];
  return (
    <section className={`hero page-hero${image ? " has-photo" : ""}${className ? ` ${className}` : ""}`}>
      {image && (
        <div
          className="page-hero-photo"
          style={{ backgroundImage: `url('${image}')`, backgroundPosition: imagePos ?? "50% 40%" }}
          aria-hidden="true"
        />
      )}
      <Pattern />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-mark" src="/assets/img/logo-mark-white.png" alt="" />
      <GoldArcs id="page-hero-arcs" />
      <div className="container">
        <div className="hero-content">
          <ol className="breadcrumb">
            <li><Link href="/">{t.home}</Link></li>
            {crumbs.slice(0, -1).map((c) =>
              typeof c === "string" ? (
                <li key={c}>{c}</li>
              ) : (
                <li key={c.href}><Link href={c.href}>{c.label}</Link></li>
              )
            )}
            <li aria-current="page">{typeof last === "string" ? last : last.label}</li>
          </ol>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="hero-lead">{lead}</p>
        </div>
      </div>
    </section>
  );
}

export async function Cta({ title, text }: { title?: string; text?: string }) {
  const lang = await getLang();
  const t = pick(UI, lang);
  return (
    <section className="cta-band cta-da">
      <GoldArcs id="cta-arcs" className="gold-arcs gold-arcs-top" />
      <div className="container">
        <div className="reveal">
          <h2>{title ?? t.ctaTitle}</h2>
          <p>{text ?? t.ctaText}</p>
          <p className="cta-slogan">{quote(getContent(lang).SLOGAN, lang)}</p>
        </div>
        <Link className="btn btn-gold btn-sheen reveal reveal-delay-1" href="/contact">
          {t.contact} <Icon name="arrow" />
        </Link>
      </div>
    </section>
  );
}

export function Feature({ icon, title, text, d = 0 }: { icon: IconName; title: string; text: string; d?: number }) {
  return (
    <article className={`feature reveal${delay(d)}`}>
      <div className="icon-box"><Icon name={icon} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

export type ServiceDef = { icon: IconName; title: string; text: string; bullets: string[] };

export function Services({ items }: { items: ServiceDef[] }) {
  return (
    <div className={`services${items.length === 4 ? " cols-4" : ""}`} style={{ "--cols": items.length === 4 ? 4 : items.length % 3 === 0 ? 3 : Math.min(items.length, 4) } as CSSProperties}>
      {items.map((s, i) => (
        <article key={s.title} className={`service reveal${delay(i % 3)}`}>
          <div className="icon-box"><Icon name={s.icon} /></div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <ul>
            {s.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: [string, string][] }) {
  return (
    <div className="process">
      {items.map(([t, p], i) => (
        <div key={t} className={`step reveal${delay(i)}`}>
          <div className="step-num">0{i + 1}</div>
          <h3>{t}</h3>
          <p>{p}</p>
        </div>
      ))}
    </div>
  );
}

export function CheckList({ items }: { items: [string, string][] }) {
  return (
    <ul className="check-list">
      {items.map(([t, p]) => (
        <li key={t}>
          <Icon name="check" />
          <span>
            <strong>{t}</strong> — {p}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="section-head center reveal">
      <span className="eyebrow center">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function SectionHeadRow({
  eyebrow,
  title,
  href,
  label,
  text,
}: {
  eyebrow: string;
  title: string;
  href: string;
  label: string;
  text?: string;
}) {
  return (
    <div className="section-head section-head-row reveal">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      <Link className="btn btn-outline-dark" href={href}>
        {label} <Icon name="arrow" />
      </Link>
    </div>
  );
}

export async function AboutFrame({ badge, children }: { badge: ReactNode; children?: ReactNode }) {
  const t = pick(UI, await getLang());
  return (
    <div className="about-visual reveal reveal-delay-1">
      {children ?? (
        <div className="frame">
          <Pattern className="pattern" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/logo-mark-white.png" alt={t.emblem} width={297} height={302} loading="lazy" />
        </div>
      )}
      <div className="frame-border" />
      <div className="about-badge">{badge}</div>
    </div>
  );
}
