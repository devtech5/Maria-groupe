import { Cta, PageHero, SectionHead } from "@/components/blocks";
import { DemarcheCards, GoldFrame, MotPresidente, PocketGrid, PrincipesMarquee, ValeursGrid, Watermark } from "@/components/da";
import { Icon } from "@/components/icons";
import { TeamGallery } from "@/components/TeamGallery";
import { CONTACT, IMG, LEGAL, PRINCIPES } from "@/lib/content";

export const metadata = {
  title: "Qui sommes-nous",
  description:
    "Maria GROUP : né en 2017 sous le nom de Mienssa Services. Trois pôles, sept valeurs fondamentales et une ambition commune.",
};

const IDENTITE: [string, string][] = [
  ["Dénomination", LEGAL.denomination],
  ["Capital social", LEGAL.capital],
  ["RCCM", LEGAL.rccm],
  ["Création", LEGAL.creation],
  ["Siège social", CONTACT.siege],
  ["Bureaux annexes", CONTACT.annexes],
];

export default function GroupePage() {
  return (
    <>
      <PageHero
        eyebrow="Le groupe"
        title="Qui sommes-nous ?"
        lead="Une structure sérieuse, crédible et durable, au service du développement de la Côte d'Ivoire."
        crumbs={["Le groupe", "Qui sommes-nous"]}
        image={IMG.equipeCostumes}
        imagePos="50% 28%"
      />

      <MotPresidente full />

      <section className="section section-white">
        <Watermark />
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Notre histoire</span>
            <h2>
              De Mienssa Services <span className="gold-text-dark">à Maria GROUP</span>
            </h2>
            <p className="lead">
              Né en 2017 sous le nom de Mienssa Services, aujourd&apos;hui devenu Maria GROUP, notre groupe est le fruit
              d&apos;une volonté d&apos;entreprendre et de bâtir des activités qui créent de la valeur et des
              opportunités.
            </p>
            <p className="muted">
              Il s&apos;est structuré autour de trois pôles complémentaires : le Pôle BTP &amp; Immobilier, le Pôle
              minier, et la Conception de projet et recherche de partenaire financier. Trois pôles, une seule ambition :
              faire grandir Maria GROUP et bâtir une entreprise crédible, bien organisée, performante et durable.
            </p>
          </div>
          <div className="about-da reveal reveal-delay-1">
            <GoldFrame src={IMG.equipePolos} alt="L'équipe de Maria GROUP en polos aux couleurs du groupe" pos="50% 40%" className="about-main" />
            <GoldFrame src={IMG.reunion} alt="Réunion de travail" pos="55% 40%" className="about-small" />
            <div className="about-tag">
              <strong>2017</strong>
              <span>Année de création</span>
            </div>
          </div>
        </div>
        <div className="container">
          <DemarcheCards />
        </div>
      </section>

      <section className="section section-night">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Une vision commune</span>
            <h2>Trois pôles, une seule ambition</h2>
            <p>
              Faire grandir Maria GROUP et bâtir une entreprise crédible, bien organisée, performante et durable, guidée
              par des principes partagés par chacun de nos collaborateurs.
            </p>
            <ul className="chips">
              {PRINCIPES.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div className="engagements reveal reveal-delay-1">
            <article>
              <div className="ring-icon"><Icon name="target" /></div>
              <div>
                <h3>Engagement de la direction</h3>
                <p>Donner une orientation claire au groupe, créer les conditions de son développement et accompagner chacun dans ses missions.</p>
              </div>
            </article>
            <article>
              <div className="ring-icon"><Icon name="users" /></div>
              <div>
                <h3>Ce qui est attendu de chacun</h3>
                <p>Sérieux, respect et honnêteté ; sens des responsabilités ; volonté de contribuer à la réussite collective.</p>
              </div>
            </article>
            <p className="engagements-quote">« Maria GROUP, c&apos;est notre vision, notre engagement et notre ambition commune. »</p>
          </div>
        </div>
      </section>

      <PrincipesMarquee />

      <section className="section section-ivory" id="valeurs">
        <Watermark className="watermark watermark-left" />
        <div className="container">
          <SectionHead eyebrow="Ce qui nous guide" title="Nos sept valeurs fondamentales" />
          <ValeursGrid />
        </div>
      </section>

      <section className="section section-night" id="poles">
        <div className="container">
          <SectionHead eyebrow="Nos pôles d'activité" title="Trois expertises complémentaires" />
          <PocketGrid />
        </div>
      </section>

      <section className="section section-night section-team" id="equipe">
        <div className="team-sticky">
        <div className="container">
          <SectionHead eyebrow="Notre équipe" title="Grandir étape par étape, ensemble" />
        </div>
        <TeamGallery />
        </div>
      </section>

      <section className="section section-ivory" id="identite">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Fiche d&apos;identité</span>
            <h2>Maria GROUP en bref</h2>
            <dl className="identite">
              {IDENTITE.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <GoldFrame src={IMG.equipeAerienne} alt="L'équipe de Maria GROUP réunie devant les bureaux" pos="50% 50%" className="identite-photo reveal reveal-delay-1" />
        </div>
      </section>

      <Cta
        title="Construisons ensemble les projets de demain"
        text="Clients, investisseurs, partenaires ou candidats : prenez contact avec nos équipes."
      />
    </>
  );
}
