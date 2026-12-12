import Link from "@/components/LocalLink";
import { Cta, SectionHead, SectionHeadRow } from "@/components/blocks";
import { DemarcheCards, GoldFrame, HeroDA, Horizons, MotPresidente, PocketGrid, PrincipesMarquee, StatsBand, ValeursGrid, Watermark } from "@/components/da";
import { Icon } from "@/components/icons";
import { ProjectGrid } from "@/components/ProjectGrid";
import { TeamGallery } from "@/components/TeamGallery";
import { IMG } from "@/lib/content";
import { apercu, getChiffresCles, getProjets } from "@/lib/data";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const META = {
  fr: {
    title: { absolute: "Maria GROUP — BTP & Immobilier, Mines, Conception de projet" },
    description:
      "Maria GROUP : Pôle BTP & Immobilier, Pôle minier, Conception de projet et recherche de partenaire financier. Ouvrir les horizons, bâtir avec puissance et détermination.",
  },
  en: {
    title: { absolute: "Maria GROUP — Construction & Real Estate, Mining, Project design" },
    description:
      "Maria GROUP: Construction & Real Estate, Mining, Project design and financial partner sourcing. Opening horizons, building with strength and determination.",
  },
  es: {
    title: { absolute: "Maria GROUP — Construcción e Inmobiliaria, Minería, Diseño de proyectos" },
    description:
      "Maria GROUP: Construcción e Inmobiliaria, Minería, Diseño de proyectos y búsqueda de socios financieros. Abrir horizontes, construir con fuerza y determinación.",
  },
};

export async function generateMetadata() {
  return pick(META, await getLang());
}

const UI = {
  fr: {
    aboutEyebrow: "Qui sommes-nous",
    aboutTitle: ["Un groupe ivoirien ", "sérieux, crédible et durable"],
    aboutLead:
      "Créée en 2017 sous la dénomination de Miensah Services, devenue aujourd'hui Maria GROUP, l'entreprise compte plus de 09 années d'expérience. Elle s'est progressivement développée pour affirmer ses ambitions et dispose d'un riche réseau relationnel, diversifié dans plus de 10 pays à travers le monde.",
    aboutText:
      "Maria GROUP s'est construite grâce à l'engagement de collaborateurs hautement qualifiés, qui possèdent une parfaite connaissance de l'évolution du marché international. L'entreprise s'organise autour de trois (03) activités principales : le Pôle BTP & Immobilier, le Pôle minier, et la Conception de projet et recherche de partenaire financier.",
    discover: "Découvrir le groupe",
    altTeam: "L'équipe de Maria GROUP en polos aux couleurs du groupe",
    altDesk: "Une collaboratrice de Maria GROUP à son bureau",
    altMeeting: "Réunion de travail de l'équipe",
    since: "Depuis 2017",
    sinceText: "Miensah Services, devenue Maria GROUP",
    polesEyebrow: "Nos pôles d'activité",
    polesTitle: "Trois pôles, une seule ambition",
    polesText: "Chaque pôle a son expertise et ses équipes, et partage avec les autres la même exigence de professionnalisme.",
    valEyebrow: "Ce qui nous guide",
    valTitle: "Nos 7 valeurs fondamentales",
    teamEyebrow: "Notre équipe",
    teamTitle: "Une équipe dynamique et engagée, sur le terrain et au bureau",
    teamLabel: "Le groupe",
    teamText: "Sérieux, respect et honnêteté, sens des responsabilités et volonté de contribuer à la réussite collective.",
    projEyebrow: "Projets",
    projTitle: "Nos projets en cours",
    projLabel: "Tous nos projets",
    projText: "Les chantiers et programmes actuellement menés par nos pôles.",
    realEyebrow: "Réalisations",
    realTitle: "Nos dernières réalisations",
    realLabel: "Toutes nos réalisations",
    realText: "Un aperçu des ouvrages et travaux livrés par nos équipes.",
  },
  en: {
    aboutEyebrow: "About us",
    aboutTitle: ["An Ivorian group: ", "serious, credible and lasting"],
    aboutLead:
      "Founded in 2017 as Miensah Services and now Maria GROUP, the company has more than 9 years of experience. It has grown steadily to fulfil its ambitions and has a rich, diversified network of relationships in more than 10 countries around the world.",
    aboutText:
      "Maria GROUP was built on the commitment of highly qualified staff with a thorough understanding of how the international market is evolving. The company is organised around three (03) main activities: Construction & Real Estate, Mining, and Project design and financial partner sourcing.",
    discover: "Discover the group",
    altTeam: "The Maria GROUP team in polo shirts in the group's colours",
    altDesk: "A Maria GROUP staff member at her desk",
    altMeeting: "Team working meeting",
    since: "Since 2017",
    sinceText: "Miensah Services, now Maria GROUP",
    polesEyebrow: "Our business divisions",
    polesTitle: "Three divisions, one ambition",
    polesText: "Each division has its own expertise and teams, and shares the same high standard of professionalism.",
    valEyebrow: "What guides us",
    valTitle: "Our 7 core values",
    teamEyebrow: "Our team",
    teamTitle: "A dynamic and committed team, on site and in the office",
    teamLabel: "The group",
    teamText: "Seriousness, respect and honesty, a sense of responsibility and a will to contribute to collective success.",
    projEyebrow: "Projects",
    projTitle: "Our current projects",
    projLabel: "All our projects",
    projText: "The sites and programmes currently run by our divisions.",
    realEyebrow: "Achievements",
    realTitle: "Our latest achievements",
    realLabel: "All our achievements",
    realText: "An overview of the structures and works delivered by our teams.",
  },
  es: {
    aboutEyebrow: "Quiénes somos",
    aboutTitle: ["Un grupo marfileño ", "serio, creíble y duradero"],
    aboutLead:
      "Creada en 2017 con la denominación de Miensah Services y hoy convertida en Maria GROUP, la empresa cuenta con más de 9 años de experiencia. Se ha desarrollado progresivamente para afirmar sus ambiciones y dispone de una rica red de relaciones, diversificada en más de 10 países de todo el mundo.",
    aboutText:
      "Maria GROUP se ha construido gracias al compromiso de colaboradores altamente cualificados, que conocen a la perfección la evolución del mercado internacional. La empresa se organiza en torno a tres (03) actividades principales: Construcción e Inmobiliaria, Minería, y Diseño de proyectos y búsqueda de socios financieros.",
    discover: "Descubrir el grupo",
    altTeam: "El equipo de Maria GROUP con polos de los colores del grupo",
    altDesk: "Una colaboradora de Maria GROUP en su escritorio",
    altMeeting: "Reunión de trabajo del equipo",
    since: "Desde 2017",
    sinceText: "Miensah Services, hoy Maria GROUP",
    polesEyebrow: "Nuestros polos de actividad",
    polesTitle: "Tres polos, una sola ambición",
    polesText: "Cada polo tiene su experiencia y sus equipos, y comparte con los demás la misma exigencia de profesionalidad.",
    valEyebrow: "Lo que nos guía",
    valTitle: "Nuestros 7 valores fundamentales",
    teamEyebrow: "Nuestro equipo",
    teamTitle: "Un equipo dinámico y comprometido, en el terreno y en la oficina",
    teamLabel: "El grupo",
    teamText: "Seriedad, respeto y honestidad, sentido de la responsabilidad y voluntad de contribuir al éxito colectivo.",
    projEyebrow: "Proyectos",
    projTitle: "Nuestros proyectos en curso",
    projLabel: "Todos nuestros proyectos",
    projText: "Las obras y programas que llevan a cabo actualmente nuestros polos.",
    realEyebrow: "Realizaciones",
    realTitle: "Nuestras últimas realizaciones",
    realLabel: "Todas nuestras realizaciones",
    realText: "Una muestra de las obras y trabajos entregados por nuestros equipos.",
  },
};

export default async function HomePage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const [projets, realisations, chiffres] = await Promise.all([
    getProjets("projet", lang),
    getProjets("realisation", lang),
    getChiffresCles(lang),
  ]);

  return (
    <>
      <HeroDA />

      <MotPresidente />

      <section className="section section-white" id="a-propos">
        <Watermark />
        <div className="container split split-about split-about-xl">
          <div className="reveal">
            <span className="eyebrow">{t.aboutEyebrow}</span>
            <h2>
              {t.aboutTitle[0]}
              <span className="gold-text-dark">{t.aboutTitle[1]}</span>
            </h2>
            <p className="lead">{t.aboutLead}</p>
            <p className="muted">{t.aboutText}</p>
            <Link className="btn btn-primary btn-sheen" href="/groupe">
              {t.discover} <Icon name="arrow" />
            </Link>
          </div>
          <div className="about-da about-xl reveal reveal-delay-1">
            <GoldFrame src={IMG.equipePolos} alt={t.altTeam} pos="50% 40%" className="about-main" />
            <GoldFrame src={IMG.reunion} alt={t.altMeeting} pos="55% 40%" className="about-side" />
            <GoldFrame src={IMG.collaboratriceBureau} alt={t.altDesk} pos="50% 30%" className="about-small" />
            <div className="about-tag">
              <strong>{t.since}</strong>
              <span>{t.sinceText}</span>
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
          <SectionHead eyebrow={t.polesEyebrow} title={t.polesTitle} text={t.polesText} />
          <PocketGrid />
        </div>
      </section>

      <PrincipesMarquee />

      <section className="section section-ivory" id="valeurs">
        <Watermark className="watermark watermark-left" />
        <div className="container">
          <SectionHead eyebrow={t.valEyebrow} title={t.valTitle} />
          <ValeursGrid />
        </div>
      </section>

      <section className="section section-night section-team" id="equipe">
        <div className="team-sticky">
        <div className="container">
          <SectionHeadRow eyebrow={t.teamEyebrow} title={t.teamTitle} href="/groupe" label={t.teamLabel} text={t.teamText} />
        </div>
        <TeamGallery />
        </div>
      </section>

      <Horizons />

      <section className="section">
        <div className="container">
          <SectionHeadRow eyebrow={t.projEyebrow} title={t.projTitle} href="/projets" label={t.projLabel} text={t.projText} />
          <ProjectGrid projets={apercu(projets)} />
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <SectionHeadRow eyebrow={t.realEyebrow} title={t.realTitle} href="/realisations" label={t.realLabel} text={t.realText} />
          <ProjectGrid projets={apercu(realisations)} />
        </div>
      </section>

      <Cta />
    </>
  );
}
