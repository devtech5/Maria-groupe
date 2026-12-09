import { Cta, PageHero, SectionHead } from "@/components/blocks";
import { DemarcheCards, GoldFrame, PocketGrid, PrincipesMarquee, ValeursGrid, Watermark } from "@/components/da";
import { Icon } from "@/components/icons";
import { TeamGallery } from "@/components/TeamGallery";
import { getContent, IMG } from "@/lib/content";
import { pick, quote } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const META = {
  fr: {
    title: "Qui sommes-nous",
    description:
      "Maria GROUP : né en 2017 sous le nom de Mienssa Services. Trois pôles, 7 valeurs fondamentales et une ambition commune.",
  },
  en: {
    title: "About us",
    description:
      "Maria GROUP: founded in 2017 as Mienssa Services. Three divisions, 7 core values and a shared ambition.",
  },
  es: {
    title: "Quiénes somos",
    description:
      "Maria GROUP: nacido en 2017 con el nombre de Mienssa Services. Tres polos, 7 valores fundamentales y una ambición común.",
  },
};

export async function generateMetadata() {
  return pick(META, await getLang());
}

const UI = {
  fr: {
    heroEyebrow: "Le groupe",
    heroTitle: "Qui sommes-nous ?",
    heroLead: "Une structure sérieuse, crédible et durable, au service du développement de la Côte d'Ivoire.",
    crumbs: ["Le groupe", "Qui sommes-nous"],
    histEyebrow: "Notre histoire",
    histTitle: ["De Mienssa Services ", "à Maria GROUP"],
    histLead:
      "Né en 2017 sous le nom de Mienssa Services, aujourd'hui devenu Maria GROUP, notre groupe est le fruit d'une volonté d'entreprendre et de bâtir des activités qui créent de la valeur et des opportunités.",
    histText:
      "Il s'est structuré autour de trois pôles complémentaires : le Pôle BTP & Immobilier, le Pôle minier, et la Conception de projet et recherche de partenaire financier. Trois pôles, une seule ambition : faire grandir Maria GROUP et bâtir une entreprise crédible, bien organisée, performante et durable.",
    altTeam: "L'équipe de Maria GROUP en polos aux couleurs du groupe",
    altMeeting: "Réunion de travail",
    founded: "Année de création",
    visionEyebrow: "Une vision commune",
    visionTitle: "Trois pôles, une seule ambition",
    visionText:
      "Faire grandir Maria GROUP et bâtir une entreprise crédible, bien organisée, performante et durable, guidée par des principes partagés par chacun de nos collaborateurs.",
    eng1Title: "Engagement de la direction",
    eng1Text: "Donner une orientation claire au groupe, créer les conditions de son développement et accompagner chacun dans ses missions.",
    eng2Title: "Ce qui est attendu de chacun",
    eng2Text: "Sérieux, respect et honnêteté ; sens des responsabilités ; volonté de contribuer à la réussite collective.",
    engQuote: "Maria GROUP, c'est notre vision, notre engagement et notre ambition commune.",
    valEyebrow: "Ce qui nous guide",
    valTitle: "Nos 7 valeurs fondamentales",
    polesEyebrow: "Nos pôles d'activité",
    polesTitle: "Trois expertises complémentaires",
    teamEyebrow: "Notre équipe",
    teamTitle: "Grandir étape par étape, ensemble",
    ctaTitle: "Construisons ensemble les projets de demain",
    ctaText: "Clients, investisseurs, partenaires ou candidats : prenez contact avec nos équipes.",
  },
  en: {
    heroEyebrow: "The group",
    heroTitle: "Who are we?",
    heroLead: "A serious, credible and lasting organisation, serving the development of Côte d'Ivoire.",
    crumbs: ["The group", "About us"],
    histEyebrow: "Our story",
    histTitle: ["From Mienssa Services ", "to Maria GROUP"],
    histLead:
      "Founded in 2017 as Mienssa Services and now Maria GROUP, our group grew out of a drive to do business and build activities that create value and opportunities.",
    histText:
      "It is built around three complementary divisions: Construction & Real Estate, Mining, and Project design and financial partner sourcing. Three divisions, one ambition: to grow Maria GROUP and build a credible, well-organised, high-performing and lasting company.",
    altTeam: "The Maria GROUP team in polo shirts in the group's colours",
    altMeeting: "Working meeting",
    founded: "Year founded",
    visionEyebrow: "A shared vision",
    visionTitle: "Three divisions, one ambition",
    visionText:
      "To grow Maria GROUP and build a credible, well-organised, high-performing and lasting company, guided by principles shared by every member of our staff.",
    eng1Title: "Management's commitment",
    eng1Text: "To give the group a clear direction, create the conditions for its growth and support everyone in their duties.",
    eng2Title: "What we expect of everyone",
    eng2Text: "Seriousness, respect and honesty; a sense of responsibility; a will to contribute to collective success.",
    engQuote: "Maria GROUP is our vision, our commitment and our shared ambition.",
    valEyebrow: "What guides us",
    valTitle: "Our 7 core values",
    polesEyebrow: "Our business divisions",
    polesTitle: "Three complementary areas of expertise",
    teamEyebrow: "Our team",
    teamTitle: "Growing step by step, together",
    ctaTitle: "Let's build tomorrow's projects together",
    ctaText: "Clients, investors, partners or applicants: get in touch with our teams.",
  },
  es: {
    heroEyebrow: "El grupo",
    heroTitle: "¿Quiénes somos?",
    heroLead: "Una estructura seria, creíble y duradera, al servicio del desarrollo de Costa de Marfil.",
    crumbs: ["El grupo", "Quiénes somos"],
    histEyebrow: "Nuestra historia",
    histTitle: ["De Mienssa Services ", "a Maria GROUP"],
    histLead:
      "Nacido en 2017 con el nombre de Mienssa Services y hoy convertido en Maria GROUP, nuestro grupo es fruto de la voluntad de emprender y de desarrollar actividades que crean valor y oportunidades.",
    histText:
      "Se ha estructurado en torno a tres polos complementarios: Construcción e Inmobiliaria, Minería, y Diseño de proyectos y búsqueda de socios financieros. Tres polos, una sola ambición: hacer crecer Maria GROUP y construir una empresa creíble, bien organizada, eficiente y duradera.",
    altTeam: "El equipo de Maria GROUP con polos de los colores del grupo",
    altMeeting: "Reunión de trabajo",
    founded: "Año de creación",
    visionEyebrow: "Una visión común",
    visionTitle: "Tres polos, una sola ambición",
    visionText:
      "Hacer crecer Maria GROUP y construir una empresa creíble, bien organizada, eficiente y duradera, guiada por principios compartidos por cada uno de nuestros colaboradores.",
    eng1Title: "Compromiso de la dirección",
    eng1Text: "Dar una orientación clara al grupo, crear las condiciones para su desarrollo y acompañar a cada uno en sus funciones.",
    eng2Title: "Lo que se espera de cada uno",
    eng2Text: "Seriedad, respeto y honestidad; sentido de la responsabilidad; voluntad de contribuir al éxito colectivo.",
    engQuote: "Maria GROUP es nuestra visión, nuestro compromiso y nuestra ambición común.",
    valEyebrow: "Lo que nos guía",
    valTitle: "Nuestros 7 valores fundamentales",
    polesEyebrow: "Nuestros polos de actividad",
    polesTitle: "Tres áreas de experiencia complementarias",
    teamEyebrow: "Nuestro equipo",
    teamTitle: "Crecer paso a paso, juntos",
    ctaTitle: "Construyamos juntos los proyectos del mañana",
    ctaText: "Clientes, inversores, socios o candidatos: póngase en contacto con nuestros equipos.",
  },
};

export default async function GroupePage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const { PRINCIPES } = getContent(lang);
  return (
    <>
      <PageHero
        eyebrow={t.heroEyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        crumbs={t.crumbs}
        image={IMG.equipeCostumes}
        imagePos="50% 28%"
      />

      <section className="section section-white">
        <Watermark />
        <div className="container split split-about">
          <div className="reveal">
            <span className="eyebrow">{t.histEyebrow}</span>
            <h2>
              {t.histTitle[0]}
              <span className="gold-text-dark">{t.histTitle[1]}</span>
            </h2>
            <p className="lead">{t.histLead}</p>
            <p className="muted">{t.histText}</p>
          </div>
          <div className="about-da reveal reveal-delay-1">
            <GoldFrame src={IMG.equipePolos} alt={t.altTeam} pos="50% 40%" className="about-main" />
            <GoldFrame src={IMG.reunion} alt={t.altMeeting} pos="55% 40%" className="about-small" />
            <div className="about-tag">
              <strong>2017</strong>
              <span>{t.founded}</span>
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
            <span className="eyebrow">{t.visionEyebrow}</span>
            <h2>{t.visionTitle}</h2>
            <p>{t.visionText}</p>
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
                <h3>{t.eng1Title}</h3>
                <p>{t.eng1Text}</p>
              </div>
            </article>
            <article>
              <div className="ring-icon"><Icon name="users" /></div>
              <div>
                <h3>{t.eng2Title}</h3>
                <p>{t.eng2Text}</p>
              </div>
            </article>
            <p className="engagements-quote">{quote(t.engQuote, lang)}</p>
          </div>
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

      <section className="section section-night" id="poles">
        <div className="container">
          <SectionHead eyebrow={t.polesEyebrow} title={t.polesTitle} />
          <PocketGrid />
        </div>
      </section>

      <section className="section section-night section-team" id="equipe">
        <div className="team-sticky">
        <div className="container">
          <SectionHead eyebrow={t.teamEyebrow} title={t.teamTitle} />
        </div>
        <TeamGallery />
        </div>
      </section>

      <Cta title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}
