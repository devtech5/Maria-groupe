import Link from "next/link";
import { Cta, PageHero } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { ACTUALITES, IMG } from "@/lib/content";

export const metadata = {
  title: "Actualités",
  description: "Actualités de Maria GROUP : vie du groupe, chantiers, projets et partenariats.",
};

export default function ActualitesPage() {
  const [une, ...autres] = ACTUALITES;
  return (
    <>
      <PageHero
        eyebrow="Actualités"
        title="Nos actualités"
        lead="Vie du groupe, chantiers, projets et partenariats : suivez l'actualité de Maria GROUP."
        crumbs={["Actualités"]}
        image={IMG.equipeAerienne}
        imagePos="50% 50%"
      />

      <section className="section section-ivory">
        <div className="container">
          {une ? (
            <>
              <article className="actu-une reveal">
                <div className="actu-une-photo" style={{ backgroundImage: `url('${une.image}')`, backgroundPosition: une.imagePos }} aria-hidden="true" />
                <div className="actu-une-body">
                  <p className="actu-meta">
                    <time dateTime={une.date}>{une.dateLabel}</time>
                    <span>{une.categorie}</span>
                  </p>
                  <h2>{une.titre}</h2>
                  <p>{une.resume}</p>
                </div>
              </article>

              {autres.length > 0 && (
                <ul className="actus">
                  {autres.map((a, i) => (
                    <li key={a.titre} className={`actu reveal reveal-delay-${(i % 3) + 1}`}>
                      <div className="actu-photo" style={{ backgroundImage: `url('${a.image}')`, backgroundPosition: a.imagePos }} aria-hidden="true" />
                      <div className="actu-body">
                        <p className="actu-meta">
                          <time dateTime={a.date}>{a.dateLabel}</time>
                          <span>{a.categorie}</span>
                        </p>
                        <h3>{a.titre}</h3>
                        <p>{a.resume}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <p className="muted empty-state">Les premières actualités arrivent bientôt.</p>
          )}

          <p className="actu-contact reveal">
            Journalistes, partenaires : une information à nous demander ?{" "}
            <Link href="/contact">
              Écrivez-nous <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
