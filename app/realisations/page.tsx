import { Cta, PageHero } from "@/components/blocks";
import { ProjectGrid } from "@/components/ProjectGrid";
import { IMG } from "@/lib/content";
import { getProjets } from "@/lib/data";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    title: "Réalisations",
    description: "Réalisations de Maria GROUP : bâtiment, travaux publics, immobilier et projets miniers.",
    heroTitle: "Nos réalisations",
    lead: "Bâtiment, travaux publics, immobilier et mines : découvrez les ouvrages et travaux livrés par nos équipes.",
    filter: "Filtrer les réalisations",
    ctaTitle: "Votre projet sera notre prochaine réalisation",
    ctaText: "Présentez-nous votre besoin : nous revenons vers vous avec une proposition adaptée.",
  },
  en: {
    title: "Achievements",
    description: "Maria GROUP's achievements: building, public works, real estate and mining projects.",
    heroTitle: "Our achievements",
    lead: "Building, public works, real estate and mining: discover the structures and works delivered by our teams.",
    filter: "Filter achievements",
    ctaTitle: "Your project will be our next achievement",
    ctaText: "Tell us what you need: we will come back to you with a tailored proposal.",
  },
  es: {
    title: "Realizaciones",
    description: "Realizaciones de Maria GROUP: edificación, obras públicas, inmobiliaria y proyectos mineros.",
    heroTitle: "Nuestras realizaciones",
    lead: "Edificación, obras públicas, inmobiliaria y minería: descubra las obras y trabajos entregados por nuestros equipos.",
    filter: "Filtrar las realizaciones",
    ctaTitle: "Su proyecto será nuestra próxima realización",
    ctaText: "Preséntenos su necesidad: le responderemos con una propuesta adaptada.",
  },
};

export async function generateMetadata() {
  const { title, description } = pick(UI, await getLang());
  return { title, description };
}


export default async function RealisationsPage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const realisations = await getProjets("realisation", lang);
  return (
    <>
      <PageHero
        eyebrow={t.title}
        title={t.heroTitle}
        lead={t.lead}
        crumbs={[t.title]}
        image={IMG.villa}
        imagePos="60% 50%"
      />
      <section className="section">
        <div className="container">
          <ProjectGrid projets={realisations} filterable label={t.filter} />
        </div>
      </section>
      <Cta title={t.ctaTitle} text={t.ctaText} />
    </>
  );
}
