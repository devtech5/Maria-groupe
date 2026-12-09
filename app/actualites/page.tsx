import Link from "@/components/LocalLink";
import { Cta, PageHero } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { ActuCard } from "@/components/ActuCard";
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
  const items = getContent(lang).ACTUALITES;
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

      <section className="section actus-band">
        <div className="container">
          {items.length ? (
            <ul className="actu-cards">
              {items.map((a, i) => (
                <ActuCard key={a.slug} a={a} lang={lang} className={`reveal reveal-delay-${(i % 3) + 1}`} />
              ))}
            </ul>
          ) : (
            <p className="empty-state">{t.empty}</p>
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
