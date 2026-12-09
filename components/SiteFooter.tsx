import Link from "@/components/LocalLink";
import { Icon } from "@/components/icons";
import { CONTACT, IMG, LEGAL, getContent } from "@/lib/content";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { Email } from "@/components/Email";

const UI = {
  fr: {
    links: { home: "Accueil", about: "Qui sommes-nous", org: "Organisation", projects: "Projets", achievements: "Réalisations", news: "Actualités", contact: "Contact" },
    homeLabel: "Maria GROUP, accueil",
    siege: "Siège",
    annexes: "Bureaux annexes",
    sitemap: "Plan du site",
    rights: "Tous droits réservés",
    legal: "Mentions légales",
  },
  en: {
    links: { home: "Home", about: "About us", org: "Organisation", projects: "Projects", achievements: "Achievements", news: "News", contact: "Contact" },
    homeLabel: "Maria GROUP, home",
    siege: "Head office",
    annexes: "Branch offices",
    sitemap: "Site map",
    rights: "All rights reserved",
    legal: "Legal notice",
  },
  es: {
    links: { home: "Inicio", about: "Quiénes somos", org: "Organización", projects: "Proyectos", achievements: "Realizaciones", news: "Noticias", contact: "Contacto" },
    homeLabel: "Maria GROUP, inicio",
    siege: "Sede",
    annexes: "Oficinas anexas",
    sitemap: "Mapa del sitio",
    rights: "Todos los derechos reservados",
    legal: "Aviso legal",
  },
};

/**
 * Pied de page plein écran : photo de l'équipe assombrie en fond,
 * logo sur carte blanche, adresse, coordonnées, plan du site, filet et mentions, tout centré.
 */
export async function SiteFooter() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const c = getContent(lang);
  const LIENS = [
    { href: "/", label: t.links.home },
    { href: "/groupe", label: t.links.about },
    { href: "/organisation", label: t.links.org },
    ...c.POLES.map((p) => ({ href: p.href, label: p.name })),
    { href: "/projets", label: t.links.projects },
    { href: "/realisations", label: t.links.achievements },
    { href: "/actualites", label: t.links.news },
    { href: "/contact", label: t.links.contact },
  ];
  return (
    <footer className="site-footer footer-pp">
      <div className="footer-pp-bg" style={{ backgroundImage: `url('${IMG.equipeAerienne}')` }} aria-hidden="true" />

      <div className="container footer-pp-inner">
        <Link href="/" className="footer-pp-logo" aria-label={t.homeLabel}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/logo.png" alt="Maria GROUP" width={451} height={478} loading="lazy" />
        </Link>

        <address className="footer-pp-address">
          <span>
            {t.siege} : {c.ADDRESS.siege}
          </span>
          <span>
            {t.annexes} : {c.ADDRESS.annexes}
          </span>
        </address>

        <ul className="footer-pp-contact">
          <li>
            <Icon name="phone" />
            <a href={`tel:${CONTACT.mobileHref}`}>{CONTACT.mobile}</a>
            <span aria-hidden="true">·</span>
            <a href={`tel:${CONTACT.fixeHref}`}>{CONTACT.fixe}</a>
          </li>
          <li>
            <Icon name="mail" />
            <Email />
          </li>
          <li>
            <Icon name="globe" />
            <span>{CONTACT.site}</span>
          </li>
          <li>
            <Icon name="clock" />
            <span>{c.ADDRESS.hours}</span>
          </li>
        </ul>

        <nav className="footer-pp-nav" aria-label={t.sitemap}>
          <ul>
            {LIENS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-pp-bottom">
          <span>
            {t.rights} &copy; {new Date().getFullYear()} <strong>{LEGAL.denomination}</strong>
          </span>
          <Link href="/mentions-legales">{t.legal}</Link>
        </div>
      </div>
    </footer>
  );
}
