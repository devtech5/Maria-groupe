import Link from "@/components/LocalLink";
import { Icon } from "@/components/icons";
import type { Actualite } from "@/lib/content";
import { pick, type Lang } from "@/lib/i18n";

const UI = {
  fr: { read: "Lire l'article" },
  en: { read: "Read the article" },
  es: { read: "Leer el artículo" },
};

/** Carte d'actualité : grande photo, titre centré et bouton « Lire l'article ». Toute la carte est cliquable. */
export function ActuCard({ a, lang, className = "" }: { a: Actualite; lang: Lang; className?: string }) {
  const t = pick(UI, lang);
  return (
    <li className={`actu-card ${className}`.trim()}>
      <Link href={`/actualites/${a.slug}`} className="actu-card-link">
        <span className="actu-card-photo" style={{ backgroundImage: `url('${a.image}')`, backgroundPosition: a.imagePos }} aria-hidden="true" />
        <span className="actu-card-body">
          <span className="actu-card-meta">
            <time dateTime={a.date}>{a.dateLabel}</time>
            <span>{a.categorie}</span>
          </span>
          <strong className="actu-card-title">{a.titre}</strong>
          <span className="actu-card-btn">
            {t.read} <Icon name="arrow" />
          </span>
        </span>
      </Link>
    </li>
  );
}
