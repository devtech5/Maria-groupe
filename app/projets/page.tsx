import { Cta, PageHero } from "@/components/blocks";
import { ProjectGrid } from "@/components/ProjectGrid";
import { IMG } from "@/lib/content";
import { getProjets } from "@/lib/data";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    title: "Projets",
    description: "Projets en cours et en préparation de Maria GROUP : BTP & Immobilier et Pôle minier.",
    heroTitle: "Nos projets",
    lead: "Découvrez les chantiers et programmes actuellement menés ou préparés par nos pôles.",
    filter: "Filtrer les projets",
    ctaTitle: "Un projet à nous confier ?",
    ctaText: "Présentez-nous votre besoin : nous revenons vers vous avec une proposition adaptée.",
  },
  en: {
    title: "Projects",
    description: "Maria GROUP's current and upcoming projects: Construction & Real Estate and Mining.",
    heroTitle: "Our projects",
    lead: "Discover the sites and programmes currently run or prepared by our divisions.",
    filter: "Filter projects",
    ctaTitle: "A project to entrust to us?",
    ctaText: "Tell us what you need: we will come back to you with a tailored proposal.",
  },
  es: {
    title: "Proyectos",
    description: "Proyectos en curso y en preparación de Maria GROUP: Construcción e Inmobiliaria y Minería.",
    heroTitle: "Nuestros proyectos",
    lead: "Descubra las obras y programas que nuestros polos llevan a cabo o preparan actualmente.",
    filter: "Filtrar los proyectos",
    ctaTitle: "¿Un proyecto que confiarnos?",
    ctaText: "Preséntenos su necesidad: le responderemos con una propuesta adaptada.",
  },
};

export async function generateMetadata() {
  const { title, description } = pick(UI, await getLang());
  return { title, description };
}


export default async function ProjetsPage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const projets = await getProjets("projet", lang);
  return (
    <>
      <PageHero
        eyebrow={t.title}
        title={t.heroTitle}
        lead={t.lead}
        crumbs={[t.title]}
        image={IMG.grues}
        imagePos="50% 35%"
      />
      <section className="section">
        <div className="container">
          <ProjectGrid projets={projets} filterable label={t.filter} />
        </div>
      </section>
      <Cta title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}
