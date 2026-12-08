/*
 * Blocs de la direction artistique 2026 (même univers que la chemise à rabat
 * et le dossier de présentation) : photo composée sous dégradé bleu nuit,
 * filets et courbes or, cartes « poche » à angle coupé, filigrane de l'emblème.
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import { Icon } from "@/components/icons";
import { DEMARCHE, HERO_VIDEO, IMG, MOT_PRESIDENTE, POLES, PRINCIPES, SIGNATURE, SLOGAN, VALEURS, type ChiffreCle, type Pole } from "@/lib/content";

/** Courbes or animées (tracé puis reflet lumineux). */
export function GoldArcs({ id, className = "gold-arcs" }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#8A672A" />
          <stop offset=".3" stopColor="#F7E8B4" />
          <stop offset=".55" stopColor="#C9A65C" />
          <stop offset=".8" stopColor="#EBD18C" />
          <stop offset="1" stopColor="#9C7733" />
        </linearGradient>
      </defs>
      <path className="arc arc-glow" d="M-20 130 C360 30 900 150 1460 20" stroke={`url(#${id}-g)`} />
      <path className="arc arc-main" d="M-20 130 C360 30 900 150 1460 20" stroke={`url(#${id}-g)`} />
      <path className="arc arc-thin" d="M-20 150 C420 60 960 160 1460 60" stroke={`url(#${id}-g)`} />
    </svg>
  );
}

/** Grand emblème pâle en filigrane. */
export function Watermark({ className = "watermark" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src="/assets/img/logo-mark.png" alt="" aria-hidden="true" />;
}

/** Ouverture de l'accueil : photo composée (tours du Plateau, Tour F, site minier). */
export function HeroDA() {
  return (
    <section className="hero-da">
      <div className="hero-da-photos" aria-hidden="true">
        <div className="hp hp-sky" style={{ backgroundImage: `url('${IMG.toursPlateau}')` }} />
        <div className="hp hp-tour" style={{ backgroundImage: `url('${IMG.tourF}')` }} />
        <div className="hp hp-mine" style={{ backgroundImage: `url('${IMG.mine}')` }} />
      </div>
      {HERO_VIDEO && (
        <video
          className="hero-da-video"
          src={HERO_VIDEO.src}
          poster={HERO_VIDEO.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      )}
      <div className="hero-da-shade" aria-hidden="true" />
      <GoldArcs id="hero-arcs" />
      <div className="container hero-da-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-da-logo" src="/assets/img/logo-white.png" alt="Maria GROUP" width={150} height={159} />
        <p className="hero-da-poles">{POLES.map((p) => p.name).join(" · ")}</p>
        <h1>
          Investir dans des projets
          <span className="gold-text"> qui bâtissent l&apos;avenir</span>
        </h1>
        <p className="hero-da-slogan">« {SLOGAN} »</p>
        <div className="hero-actions">
          <a className="btn btn-gold btn-sheen" href="#poles">
            Découvrir nos pôles <Icon name="arrow" />
          </a>
          <Link className="btn btn-outline" href="/contact">
            Présenter un projet
          </Link>
        </div>
      </div>
      <a className="hero-da-scroll" href="#mot-bienvenue" aria-label="Descendre vers la suite de la page">
        <span aria-hidden="true" />
        Défiler
      </a>
    </section>
  );
}

/** Bandeau des chiffres clés (placé après la section « Qui sommes-nous » de l'accueil). */
export function StatsBand({ chiffres }: { chiffres: ChiffreCle[] }) {
  return (
    <section className="stats-band" aria-label="Maria GROUP en chiffres">
      <div className="stats-band-bg" style={{ backgroundImage: `url('${IMG.toursPlateau}')` }} aria-hidden="true" />
      <GoldArcs id="stats-arcs" className="gold-arcs gold-arcs-top" />
      <div className="container">
        <dl className="stats-da">
          {chiffres.map((c) => (
            <div key={c.libelle}>
              <dt>{c.libelle}</dt>
              <dd data-count={c.valeur} data-suffix={c.suffixe}>
                {c.valeur}
                {c.suffixe}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Carte d'un pôle, au dessin de la poche de la chemise (angle coupé, liseré or). */
export function PocketCard({ pole, d = 0 }: { pole: Pole; d?: number }) {
  return (
    <article className="pocket" data-delay={d}>
      <Link href={pole.href} className="pocket-inner" aria-label={`${pole.name} : en savoir plus`}>
        <div className="pocket-photo" style={{ "--img": `url('${pole.image}')`, "--pos": pole.imagePos ?? "50% 50%" } as CSSProperties} />
        <div className="pocket-body">
          <span className="pocket-num">{pole.num}</span>
          <h3>{pole.name}</h3>
          <span className="gold-rule" />
          <ul>
            {pole.points.map((p) => (
              <li key={p}>
                <Icon name="check" />
                {p}
              </li>
            ))}
          </ul>
          <span className="pocket-more">
            Découvrir le pôle <Icon name="arrow" />
          </span>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pocket-mark" src="/assets/img/logo-mark-white.png" alt="" aria-hidden="true" />
      </Link>
    </article>
  );
}

export function PocketGrid() {
  return (
    <div className="pocket-grid">
      {POLES.map((p, i) => (
        <PocketCard key={p.key} pole={p} d={i} />
      ))}
    </div>
  );
}

/** Bandeau défilant des principes. */
export function PrincipesMarquee() {
  const row = [...PRINCIPES, SIGNATURE];
  return (
    <div className="marquee" aria-label={`Nos principes : ${PRINCIPES.join(", ")}`}>
      <div className="marquee-track" aria-hidden="true">
        {[0, 1].map((k) => (
          <div className="marquee-row" key={k}>
            {row.map((p) => (
              <span key={p} className={p === SIGNATURE ? "is-sign" : undefined}>
                {p}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemarcheCards() {
  return (
    <div className="demarche">
      {DEMARCHE.map(([icon, t, p], i) => (
        <article key={t} className="demarche-card">
          <div className="ring-icon">
            <Icon name={icon} />
          </div>
          <h3>{t}</h3>
          <p>{p}</p>
        </article>
      ))}
    </div>
  );
}

export function ValeursGrid() {
  return (
    <ol className="valeurs">
      {VALEURS.map(([t, p], i) => (
        <li key={t} className="valeur">
          <span className="valeur-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{t}</h3>
          <p>{p}</p>
        </li>
      ))}
      <li className="valeur valeur-sign">
        <p>« {SIGNATURE} »</p>
      </li>
    </ol>
  );
}

/** Photo encadrée d'or. */
export function GoldFrame({ src, alt, pos, className = "" }: { src: string; alt: string; pos?: string; className?: string }) {
  return (
    <div className={`gold-frame ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" style={pos ? { objectPosition: pos } : undefined} />
    </div>
  );
}

/** Bande internationale : de la Côte d'Ivoire vers l'Afrique et le monde. */
export function Horizons() {
  return (
    <section className="horizons">
      <div className="horizons-bg" style={{ backgroundImage: `url('${IMG.equipeAerienne}')` }} aria-hidden="true" />
      <GoldArcs id="horizons-arcs" className="gold-arcs gold-arcs-top" />
      <div className="container horizons-inner reveal">
        <span className="eyebrow">Dimension internationale</span>
        <h2>
          De la Côte d&apos;Ivoire <span className="gold-text">vers l&apos;Afrique et le monde</span>
        </h2>
        <p>
          Maria GROUP relie investisseurs internationaux et pays d&apos;Afrique : des projets crédibles, aux objectifs
          précis, au budget cohérent et à la rentabilité clairement établie.
        </p>
        <Link className="btn btn-gold btn-sheen" href="/conception">
          Notre pôle conception de projet <Icon name="arrow" />
        </Link>
      </div>
    </section>
  );
}

/** Mot de bienvenue de la Présidente : version courte (accueil) ou complète (page groupe). */
export function MotPresidente({ full = false }: { full?: boolean }) {
  const m = MOT_PRESIDENTE;
  return (
    <section className="section section-ivory mot" id={full ? "mot-presidente" : "mot-bienvenue"}>
      <Watermark className="watermark watermark-left" />
      <div className="container mot-grid">
        <figure className="mot-portrait">
          <span className="mot-corner tl" aria-hidden="true" />
          <span className="mot-corner tr" aria-hidden="true" />
          <span className="mot-corner bl" aria-hidden="true" />
          <span className="mot-corner br" aria-hidden="true" />
          <div className="gold-frame mot-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={m.photo} alt={`${m.nom}, ${m.titre}`} style={{ objectPosition: m.photoPos }} loading="lazy" />
          </div>
          <figcaption className="mot-plate">
            <strong>{m.nom}</strong>
            <span>Présidente Directrice Générale</span>
          </figcaption>
          {full && (
            <ul className="mot-engagements">
              {m.engagements.map((e) => (
                <li key={e}>
                  <Icon name="check" />
                  {e}
                </li>
              ))}
            </ul>
          )}
        </figure>
        <div className="mot-text">
          <span className="eyebrow">{full ? "Le mot de la Présidente" : "Mot de bienvenue"}</span>
          <h2>
            {full ? "Message " : "Bienvenue chez "}
            <span className="gold-text-dark">{full ? "de la Présidente" : "Maria GROUP"}</span>
          </h2>
          <span className="mot-quote-mark" aria-hidden="true">“</span>
          <p className="mot-salut">{m.salutation}</p>
          <p>{m.intro}</p>
          {full ? (
            <>
              <p>{m.axesIntro}</p>
              <ul className="mot-axes">
                {m.axes.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              {m.suite.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </>
          ) : (
            <p>{m.suite[1]}</p>
          )}
          <blockquote className="mot-citation">« {m.citation} »</blockquote>
          <div className="mot-signature">
            <span className="gold-rule" />
            <strong>{m.nom}</strong>
            <span>{m.titre}</span>
          </div>
          {!full && (
            <Link className="btn btn-primary btn-sheen" href="/groupe#mot-presidente">
              Lire le message complet <Icon name="arrow" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
