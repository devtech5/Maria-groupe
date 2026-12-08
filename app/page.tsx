import Link from "next/link";
import { Cta, SectionHead, SectionHeadRow } from "@/components/blocks";
import { DemarcheCards, GoldFrame, HeroDA, Horizons, MotPresidente, PocketGrid, PrincipesMarquee, StatsBand, ValeursGrid, Watermark } from "@/components/da";
import { Icon } from "@/components/icons";
import { ProjectGrid } from "@/components/ProjectGrid";
import { TeamGallery } from "@/components/TeamGallery";
import { IMG } from "@/lib/content";
import { apercu, getChiffresCles, getProjets } from "@/lib/data";

export const metadata = {
  title: { absolute: "Maria GROUP — BTP & Immobilier, Mines, Conception de projet" },
  description:
    "Maria GROUP : Pôle BTP & Immobilier, Pôle minier, Conception de projet et recherche de partenaire financier. Ouvrir les horizons, bâtir avec puissance et détermination.",
};

export default async function HomePage() {
  const [projets, realisations, chiffres] = await Promise.all([
    getProjets("projet"),
    getProjets("realisation"),
    getChiffresCles(),
  ]);

  return (
    <>
      <HeroDA />

      <MotPresidente />

      <section className="section section-white" id="a-propos">
        <Watermark />
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Qui sommes-nous</span>
            <h2>
              Un groupe sérieux, <span className="gold-text-dark">crédible et durable</span>
            </h2>
            <p className="lead">
              Né en 2017 sous le nom de Mienssa Services, aujourd&apos;hui devenu Maria GROUP, notre groupe s&apos;est
              structuré autour de trois pôles complémentaires, au service du développement de la Côte d&apos;Ivoire et
              de l&apos;Afrique.
            </p>
            <p className="muted">
              Trois pôles, une seule ambition : faire grandir Maria GROUP et bâtir une entreprise crédible, bien
              organisée, performante et durable.
            </p>
            <Link className="btn btn-primary btn-sheen" href="/groupe">
              Découvrir le groupe <Icon name="arrow" />
            </Link>
          </div>
          <div className="about-da reveal reveal-delay-1">
            <GoldFrame src={IMG.equipePolos} alt="L'équipe de Maria GROUP en polos aux couleurs du groupe" pos="50% 40%" className="about-main" />
            <GoldFrame src={IMG.accueil} alt="L'accueil de Maria GROUP" pos="50% 30%" className="about-small" />
            <div className="about-tag">
              <strong>Depuis 2017</strong>
              <span>Mienssa Services, devenu Maria GROUP</span>
            </div>
          </div>
        </div>
        <div className="container">
          <DemarcheCards />
        </div>
      </section>

      <StatsBand chiffres={chiffres} />

      <section className="section section-night" id="poles">
        <div className="container">
          <SectionHead
            eyebrow="Nos pôles d'activité"
            title="Trois pôles, une seule ambition"
            text="Chaque pôle a son expertise et ses équipes, et partage avec les autres la même exigence de professionnalisme."
          />
          <PocketGrid />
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

      <section className="section section-night section-team" id="equipe">
        <div className="team-sticky">
        <div className="container">
          <SectionHeadRow
            eyebrow="Notre équipe"
            title="Une équipe engagée, sur le terrain et au bureau"
            href="/groupe"
            label="Le groupe"
            text="Sérieux, respect et honnêteté, sens des responsabilités et volonté de contribuer à la réussite collective."
          />
        </div>
        <TeamGallery />
        </div>
      </section>

      <Horizons />

      <section className="section">
        <div className="container">
          <SectionHeadRow
            eyebrow="Projets"
            title="Nos projets en cours"
            href="/projets"
            label="Tous nos projets"
            text="Les chantiers et programmes actuellement menés par nos pôles."
          />
          <ProjectGrid projets={apercu(projets)} />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeadRow
            eyebrow="Réalisations"
            title="Nos dernières réalisations"
            href="/realisations"
            label="Toutes nos réalisations"
            text="Un aperçu des ouvrages et travaux livrés par nos équipes."
          />
          <ProjectGrid projets={apercu(realisations)} />
        </div>
      </section>

      <Cta />
    </>
  );
}
