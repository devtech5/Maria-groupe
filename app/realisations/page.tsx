import { Cta, PageHero } from "@/components/blocks";
import { ProjectGrid } from "@/components/ProjectGrid";
import { IMG } from "@/lib/content";
import { getProjets } from "@/lib/data";

export const metadata = {
  title: "Réalisations",
  description: "Réalisations de Maria GROUP : bâtiment, travaux publics, immobilier et projets miniers.",
};

export default async function RealisationsPage() {
  const realisations = await getProjets("realisation");
  return (
    <>
      <PageHero
        eyebrow="Réalisations"
        title="Nos réalisations"
        lead="Bâtiment, travaux publics, immobilier et mines : découvrez les ouvrages et travaux livrés par nos équipes."
        crumbs={["Réalisations"]}
        image={IMG.villa}
        imagePos="60% 50%"
      />
      <section className="section">
        <div className="container">
          <ProjectGrid projets={realisations} filterable label="Filtrer les réalisations" />
        </div>
      </section>
      <Cta
        title="Votre projet sera notre prochaine réalisation"
        text="Présentez-nous votre besoin : nous revenons vers vous avec une proposition adaptée."
      />
    </>
  );
}
