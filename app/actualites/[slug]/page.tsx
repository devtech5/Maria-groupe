import { notFound } from "next/navigation";
import Link from "@/components/LocalLink";
import { ActuCard } from "@/components/ActuCard";
import { Cta } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { PhotoGallery } from "@/components/PhotoGallery";
import { CONTACT, getContent } from "@/lib/content";
import { localize, pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: { news: "Actualités", home: "Accueil", back: "Toutes les actualités", share: "Partager l'article", similar: "Articles similaires" },
  en: { news: "News", home: "Home", back: "All news", share: "Share the article", similar: "Related articles" },
  es: { news: "Actualidad", home: "Inicio", back: "Todas las noticias", share: "Compartir el artículo", similar: "Artículos relacionados" },
};

type Props = { params: Promise<{ slug: string }> };

async function load(params: Props["params"]) {
  const { slug } = await params;
  const lang = await getLang();
  const items = getContent(lang).ACTUALITES;
  const a = items.find((x) => x.slug === slug);
  return { lang, a, autres: items.filter((x) => x.slug !== slug) };
}

export async function generateMetadata({ params }: Props) {
  const { a } = await load(params);
  if (!a) return {};
  return { title: a.titre, description: a.resume, openGraph: { title: a.titre, description: a.resume, images: [a.image] } };
}

export default async function ArticlePage({ params }: Props) {
  const { lang, a, autres } = await load(params);
  if (!a) notFound();
  const t = pick(UI, lang);
  const url = `https://${CONTACT.site.replace(/^www\./, "www.")}${localize(`/actualites/${a.slug}`, lang)}`;
  const enc = encodeURIComponent(url);
  const text = encodeURIComponent(a.titre);
  const shares = [
    { name: "WhatsApp", href: `https://wa.me/?text=${text}%20${enc}`, icon: "whatsapp" as const },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc}`, icon: "facebook" as const },
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc}`, icon: "linkedin" as const },
  ];

  return (
    <>
      <section className="article-cover">
        <div className="article-cover-bg" style={{ backgroundImage: `url('${a.image}')`, backgroundPosition: a.imagePos }} aria-hidden="true" />
        <div className="article-cover-band">
          <div className="container">
            <nav className="article-crumbs" aria-label="Breadcrumb">
              <Link href="/">{t.home}</Link> <span aria-hidden="true">/</span> <Link href="/actualites">{t.news}</Link>
            </nav>
            <h1>{a.titre}</h1>
            <p className="article-meta">
              <time dateTime={a.date}>{a.dateLabel}</time>
              <span>{a.categorie}</span>
            </p>
          </div>
        </div>
      </section>

      <article className="section section-white article-body">
        <div className="container article-container">
          <p className="article-lead">{a.resume}</p>
          {a.contenu?.map((s, i) => (
            <section key={i}>
              {s.titre && <h2>{s.titre}</h2>}
              {s.paragraphes.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}

          {a.galerie && a.galerie.length > 1 && <PhotoGallery photos={a.galerie} title={a.titre} />}

          <div className="article-share">
            <span>{t.share}</span>
            <ul>
              {shares.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${t.share} : ${s.name}`} title={s.name}>
                    <Icon name={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/actualites" className="btn btn-outline-dark article-back">
            <Icon name="arrow" /> {t.back}
          </Link>
        </div>
      </article>

      {autres.length > 0 && (
        <section className="section actus-band">
          <div className="container">
            <h2 className="actus-similar-title">{t.similar}</h2>
            <ul className="actu-cards">
              {autres.slice(0, 3).map((x) => (
                <ActuCard key={x.slug} a={x} lang={lang} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <Cta />
    </>
  );
}
