import Link from "@/components/LocalLink";
import { Icon, Pattern } from "@/components/icons";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

export const metadata = { title: "404" };

const UI = {
  fr: { eyebrow: "Erreur 404", title: "Page introuvable", lead: "La page que vous recherchez n'existe pas ou a été déplacée.", home: "Retour à l'accueil", contact: "Nous contacter" },
  en: { eyebrow: "Error 404", title: "Page not found", lead: "The page you are looking for does not exist or has been moved.", home: "Back to home", contact: "Contact us" },
  es: { eyebrow: "Error 404", title: "Página no encontrada", lead: "La página que busca no existe o ha sido trasladada.", home: "Volver al inicio", contact: "Contáctenos" },
};

export default async function NotFound() {
  const t = pick(UI, await getLang());
  return (
    <section className="hero page-hero">
      <Pattern />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-mark" src="/assets/img/logo-mark-white.png" alt="" />
      <div className="container">
        <div className="hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p className="hero-lead">{t.lead}</p>
          <div className="hero-actions">
            <Link className="btn btn-gold" href="/">
              {t.home} <Icon name="arrow" />
            </Link>
            <Link className="btn btn-outline" href="/contact">
              {t.contact}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
