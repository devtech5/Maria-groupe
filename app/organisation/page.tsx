import Link from "@/components/LocalLink";
import { SectionHead } from "@/components/blocks";
import { Watermark } from "@/components/da";
import { Icon } from "@/components/icons";
import { OrgChart, OrgTeam } from "@/components/Organisation";
import { getContent, IMG } from "@/lib/content";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    title: "Organisation",
    description:
      "L'équipe de direction de Maria GROUP, la Direction générale et l'organisation du groupe autour de ses trois pôles d'activité.",
    heroTitle: "Ouvrir les horizons,\nbâtir ensemble",
    heroLead:
      "Une équipe engagée, déterminée à relever les défis d'un continent en pleine transformation, avec professionnalisme, rigueur et transparence.",
    crumbs: ["Le groupe", "Organisation"],
    teamEyebrow: "Équipe de direction",
    teamTitle: "Celles et ceux qui conduisent le groupe",
    quote: ["« Maria GROUP, c'est notre vision, notre engagement et ", "notre ambition commune.", " »"],
    chartEyebrow: "Organigramme",
    chartTitle: "Une organisation claire",
    chartText: "La Direction générale donne l'orientation du groupe et coordonne ses trois pôles d'activité.",
    q: "Une question ?",
    qText: "Construction, immobilier, mines ou recherche de financement : parlons de votre projet.",
    qBtn: "Nous contacter",
    join: "Devenir partenaire",
    joinText: "Investisseurs, bailleurs ou porteurs de projets : bâtissons ensemble des projets crédibles et durables.",
    joinBtn: "Investir avec nous",
  },
  en: {
    title: "Organisation",
    description:
      "Maria GROUP's management team, the General Management and how the group is organised around its three business divisions.",
    heroTitle: "Opening horizons,\nbuilding together",
    heroLead:
      "A committed team, determined to take on the challenges of a continent in full transformation, with professionalism, rigour and transparency.",
    crumbs: ["The group", "Organisation"],
    teamEyebrow: "Management team",
    teamTitle: "The people who lead the group",
    quote: ["“Maria GROUP is our vision, our commitment and ", "our shared ambition.", "”"],
    chartEyebrow: "Organisation chart",
    chartTitle: "A clear organisation",
    chartText: "The General Management sets the group's direction and coordinates its three business divisions.",
    q: "A question?",
    qText: "Construction, real estate, mining or financing: let's talk about your project.",
    qBtn: "Contact us",
    join: "Become a partner",
    joinText: "Investors, funders or project owners: let's build credible, lasting projects together.",
    joinBtn: "Invest with us",
  },
  es: {
    title: "Organización",
    description:
      "El equipo directivo de Maria GROUP, la Dirección General y la organización del grupo en torno a sus tres polos de actividad.",
    heroTitle: "Abrir horizontes,\nconstruir juntos",
    heroLead:
      "Un equipo comprometido, decidido a afrontar los retos de un continente en plena transformación, con profesionalidad, rigor y transparencia.",
    crumbs: ["El grupo", "Organización"],
    teamEyebrow: "Equipo directivo",
    teamTitle: "Quienes dirigen el grupo",
    quote: ["«Maria GROUP es nuestra visión, nuestro compromiso y ", "nuestra ambición común.", "»"],
    chartEyebrow: "Organigrama",
    chartTitle: "Una organización clara",
    chartText: "La Dirección General orienta el grupo y coordina sus tres polos de actividad.",
    q: "¿Una pregunta?",
    qText: "Construcción, inmobiliaria, minería o búsqueda de financiación: hablemos de su proyecto.",
    qBtn: "Contáctenos",
    join: "Hágase socio",
    joinText: "Inversores, financiadores o promotores de proyectos: construyamos juntos proyectos creíbles y duraderos.",
    joinBtn: "Invierta con nosotros",
  },
};

export async function generateMetadata() {
  const { title, description } = pick(UI, await getLang());
  return { title, description };
}

export default async function OrganisationPage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const { DIRECTION, MOT_PRESIDENTE, POLES, SERVICES_DIRECTION } = getContent(lang);
  const presidente = DIRECTION[0];
  return (
    <>
      <section className="mp-hero org-cover">
        <div className="mp-hero-bg" style={{ backgroundImage: `url('${IMG.equipeOrganisation}')` }} aria-hidden="true" />
        <div className="mp-hero-shade" aria-hidden="true" />
        <div className="container">
          <span className="eyebrow">{t.title}</span>
          <h1>
            <span>
              {t.heroTitle.split("\n").map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </span>
          </h1>
          <p className="org-cover-lead">{t.heroLead}</p>
        </div>
      </section>

      <section className="section section-sand mp-section" id="equipe-direction">
        <div className="container">
          <SectionHead eyebrow={t.teamEyebrow} title={t.teamTitle} />
          <OrgTeam membres={DIRECTION} />

          <figure className="org-quote reveal">
            <blockquote>
              <p>
                {t.quote[0]}
                <span className="gold-text-dark">{t.quote[1]}</span>
                {t.quote[2]}
              </p>
              <footer>
                {presidente.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={presidente.photo} alt="" />
                )}
                <div>
                  {MOT_PRESIDENTE.nom}
                  <br />
                  <span>{presidente.poste}</span>
                </div>
              </footer>
            </blockquote>
          </figure>
        </div>
      </section>

      <section className="section section-ivory">
        <Watermark className="watermark watermark-left" />
        <div className="container">
          <SectionHead
            eyebrow={t.chartEyebrow}
            title={t.chartTitle}
            text={t.chartText}
          />
          <OrgChart lead={presidente} services={SERVICES_DIRECTION} poles={POLES} />
        </div>
      </section>

      <section className="org-ctas">
        <div className="container">
          <Link href="/contact" className="org-cta org-cta-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.equipeCostumes} alt="" loading="lazy" />
            <div>
              <h2>{t.q}</h2>
              <p>{t.qText}</p>
            </div>
            <span className="btn btn-gold">
              {t.qBtn} <Icon name="arrow" />
            </span>
          </Link>
          <Link href="/conception" className="org-cta org-cta-gold">
            <div>
              <h2>{t.join}</h2>
              <p>{t.joinText}</p>
            </div>
            <span className="btn">
              {t.joinBtn} <Icon name="arrow" />
            </span>
            <svg className="org-cta-arrow" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M44 8h68v68h-15V33.6L23.3 107.3 12.7 96.7 86.4 23H44z" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
