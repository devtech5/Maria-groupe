import Link from "@/components/LocalLink";
import { CheckList, Cta, PageHero, SectionHead, SectionHeadRow, Services, type ServiceDef } from "@/components/blocks";
import { GoldFrame, PocketCard, Watermark } from "@/components/da";
import { Icon, type Filiale } from "@/components/icons";
import { ProjectGrid } from "@/components/ProjectGrid";
import { getContent, type PoleKey } from "@/lib/content";
import { getProjets } from "@/lib/data";
import { pick, quote, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    crumb: "Nos pôles", pole: "Pôle", present: "Présenter un projet", tag: "Un pôle Maria GROUP",
    servEyebrow: "Nos domaines d'intervention", servTitle: "Ce que nous faisons pour vous",
    projEyebrow: "Projets", projTitle: (n: string) => `Projets du ${n}`, projAll: "Voir tous les projets",
    otherEyebrow: "Nos autres pôles", otherTitle: "Trois pôles, une seule ambition",
  },
  en: {
    crumb: "Our divisions", pole: "Division", present: "Submit a project", tag: "A Maria GROUP division",
    servEyebrow: "Our areas of expertise", servTitle: "What we do for you",
    projEyebrow: "Projects", projTitle: (n: string) => `${n} projects`, projAll: "See all projects",
    otherEyebrow: "Our other divisions", otherTitle: "Three divisions, one ambition",
  },
  es: {
    crumb: "Nuestros polos", pole: "Polo", present: "Presentar un proyecto", tag: "Un polo de Maria GROUP",
    servEyebrow: "Nuestros ámbitos de intervención", servTitle: "Lo que hacemos por usted",
    projEyebrow: "Proyectos", projTitle: (n: string) => `Proyectos del ${n}`, projAll: "Ver todos los proyectos",
    otherEyebrow: "Nuestros otros polos", otherTitle: "Tres polos, una sola ambición",
  },
};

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
export async function PolePage({ byLang }: { byLang: Record<Lang, PoleContent> }) {
  const lang = await getLang();
  const c = byLang[lang];
  const t = pick(UI, lang);
  const { POLES } = getContent(lang);
  const pole = POLES.find((p) => p.key === c.key)!;
  const projets = c.dbKey ? (await getProjets("projet", lang)).filter((p) => p.filiale === c.dbKey) : [];
  const autres = POLES.filter((p) => p.key !== c.key);

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.title}
        lead={c.lead}
        image={c.heroImage}
        imagePos={c.heroPos}
        crumbs={[t.crumb, pole.name]}
      />

      <section className="section section-ivory">
        <Watermark />
        <div className="container split split-about">
          <div className="reveal">
            <span className="eyebrow">{t.pole} {pole.num}</span>
            <h2>{c.introTitle}</h2>
            <p className="lead">{c.intro}</p>
            <p className="muted">{c.intro2}</p>
            <CheckList items={c.checks} />
            <Link className="btn btn-primary btn-sheen" href="/contact">
              {t.present} <Icon name="arrow" />
            </Link>
          </div>
          <div className="about-da reveal reveal-delay-1">
            <GoldFrame src={c.photos[0][0]} alt={c.photos[0][1]} pos={c.photos[0][2]} className="about-main" />
            {c.photos[1] && <GoldFrame src={c.photos[1][0]} alt={c.photos[1][1]} pos={c.photos[1][2]} className="about-small" />}
            <div className="about-tag">
              <strong>{pole.num}</strong>
              <span>{t.tag}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHead eyebrow={t.servEyebrow} title={t.servTitle} />
          <Services items={c.services} />
        </div>
      </section>

      {c.quote && (
        <section className="quote-band">
          <div className="container reveal">
            <p>{quote(c.quote, lang)}</p>
          </div>
        </section>
      )}

      {projets.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeadRow eyebrow={t.projEyebrow} title={t.projTitle(pole.name)} href="/projets" label={t.projAll} />
            <ProjectGrid projets={projets.slice(0, 6)} />
          </div>
        </section>
      )}

      <section className="section section-night">
        <div className="container">
          <SectionHead eyebrow={t.otherEyebrow} title={t.otherTitle} />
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
