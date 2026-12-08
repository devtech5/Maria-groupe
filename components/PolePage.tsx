import Link from "next/link";
import { CheckList, Cta, PageHero, SectionHead, SectionHeadRow, Services, type ServiceDef } from "@/components/blocks";
import { GoldFrame, PocketCard, Watermark } from "@/components/da";
import { Icon, type Filiale } from "@/components/icons";
import { ProjectGrid } from "@/components/ProjectGrid";
import { POLES, type PoleKey } from "@/lib/content";
import { getProjets } from "@/lib/data";

export type PoleContent = {
  key: PoleKey;
  /** Valeur de la colonne `filiale` des projets en base, si le pôle en a. */
  dbKey?: Filiale;
  eyebrow: string;
  title: string;
  lead: string;
  heroImage: string;
  heroPos?: string;
  introTitle: string;
  intro: string;
  intro2: string;
  checks: [string, string][];
  photos: [string, string, string?][];
  services: ServiceDef[];
  quote?: string;
  ctaTitle: string;
  ctaText: string;
};

/** Gabarit commun des pages des trois pôles. */
export async function PolePage({ c }: { c: PoleContent }) {
  const pole = POLES.find((p) => p.key === c.key)!;
  const projets = c.dbKey ? (await getProjets("projet")).filter((p) => p.filiale === c.dbKey) : [];
  const autres = POLES.filter((p) => p.key !== c.key);

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.lead}
        image={c.heroImage}
        imagePos={c.heroPos}
        crumbs={["Nos pôles", pole.name]}
      />

      <section className="section section-ivory">
        <Watermark />
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Pôle {pole.num}</span>
            <h2>{c.introTitle}</h2>
            <p className="lead">{c.intro}</p>
            <p className="muted">{c.intro2}</p>
            <CheckList items={c.checks} />
            <Link className="btn btn-primary btn-sheen" href="/contact">
              Présenter un projet <Icon name="arrow" />
            </Link>
          </div>
          <div className="about-da reveal reveal-delay-1">
            <GoldFrame src={c.photos[0][0]} alt={c.photos[0][1]} pos={c.photos[0][2]} className="about-main" />
            {c.photos[1] && <GoldFrame src={c.photos[1][0]} alt={c.photos[1][1]} pos={c.photos[1][2]} className="about-small" />}
            <div className="about-tag">
              <strong>{pole.num}</strong>
              <span>Un pôle Maria GROUP</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow="Nos domaines d'intervention" title="Ce que nous faisons pour vous" />
          <Services items={c.services} />
        </div>
      </section>

      {c.quote && (
        <section className="quote-band">
          <div className="container reveal">
            <p>« {c.quote} »</p>
          </div>
        </section>
      )}

      {projets.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeadRow eyebrow="Projets" title={`Projets du ${pole.name}`} href="/projets" label="Voir tous les projets" />
            <ProjectGrid projets={projets.slice(0, 6)} />
          </div>
        </section>
      )}

      <section className="section section-night">
        <div className="container">
          <SectionHead eyebrow="Nos autres pôles" title="Trois pôles, une seule ambition" />
          <div className="pocket-grid cols-2">
            {autres.map((p, i) => (
              <PocketCard key={p.key} pole={p} d={i} />
            ))}
          </div>
        </div>
      </section>

      <Cta title={c.ctaTitle} text={c.ctaText} />
    </>
  );
}
