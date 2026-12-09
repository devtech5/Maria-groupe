import Link from "@/components/LocalLink";
import { Cta, PageHero } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { PhotoGallery } from "@/components/PhotoGallery";
import { getContent, IMG } from "@/lib/content";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    title: "Actualités",
    description: "Actualités de Maria GROUP : vie du groupe, chantiers, projets et partenariats.",
    heroTitle: "Nos actualités",
    lead: "Vie du groupe, chantiers, projets et partenariats : suivez l'actualité de Maria GROUP.",
    empty: "Les premières actualités arrivent bientôt.",
    press: "Journalistes, partenaires : une information à nous demander ?",
    write: "Écrivez-nous",
  },
  en: {
    title: "News",
    description: "Maria GROUP news: life of the group, sites, projects and partnerships.",
    heroTitle: "Our news",
    lead: "Life of the group, sites, projects and partnerships: follow Maria GROUP's news.",
    empty: "Our first news items are coming soon.",
    press: "Journalists, partners: would you like some information?",
    write: "Write to us",
  },
  es: {
    title: "Actualidad",
    description: "Actualidad de Maria GROUP: vida del grupo, obras, proyectos y alianzas.",
    heroTitle: "Nuestra actualidad",
    lead: "Vida del grupo, obras, proyectos y alianzas: siga la actualidad de Maria GROUP.",
    empty: "Las primeras noticias llegarán pronto.",
    press: "Periodistas, socios: ¿necesitan alguna información?",
    write: "Escríbanos",
  },
};

export async function generateMetadata() {
  const { title, description } = pick(UI, await getLang());
  return { title, description };
}

export default async function ActualitesPage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const [une, ...autres] = getContent(lang).ACTUALITES;
  return (
    <>
      <PageHero
        eyebrow={t.title}
        title={t.heroTitle}
        lead={t.lead}
        crumbs={[t.title]}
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
              {une.galerie && une.galerie.length > 1 && <PhotoGallery photos={une.galerie} title={une.titre} />}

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
                        {a.galerie && a.galerie.length > 1 && <PhotoGallery photos={a.galerie} title={a.titre} />}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <p className="muted empty-state">{t.empty}</p>
          )}

          <p className="actu-contact reveal">
            {t.press}{" "}
            <Link href="/contact">
              {t.write} <Icon name="arrow" />
            </Link>
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
