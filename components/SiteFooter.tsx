import Link from "next/link";
import { Icon } from "@/components/icons";
import { CONTACT, IMG, LEGAL, POLES } from "@/lib/content";

const LIENS = [
  { href: "/", label: "Accueil" },
  { href: "/groupe", label: "Qui sommes-nous" },
  { href: "/organisation", label: "Organisation" },
  ...POLES.map((p) => ({ href: p.href, label: p.name })),
  { href: "/projets", label: "Projets" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/actualites", label: "Actualités" },
  { href: "/contact", label: "Contact" },
];

/**
 * Pied de page plein écran : photo de l'équipe assombrie en fond,
 * logo sur carte blanche, adresse, coordonnées, plan du site, filet et mentions, tout centré.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer footer-pp">
      <div className="footer-pp-bg" style={{ backgroundImage: `url('${IMG.equipeAerienne}')` }} aria-hidden="true" />

      <div className="container footer-pp-inner">
        <Link href="/" className="footer-pp-logo" aria-label="Maria GROUP, accueil">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/logo.png" alt="Maria GROUP" width={451} height={478} loading="lazy" />
        </Link>

        <address className="footer-pp-address">
          <span>Siège : {CONTACT.siege}</span>
          <span>Bureaux annexes : {CONTACT.annexes}</span>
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
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </li>
          <li>
            <Icon name="globe" />
            <span>{CONTACT.site}</span>
          </li>
          <li>
            <Icon name="clock" />
            <span>{CONTACT.hours}</span>
          </li>
        </ul>

        <nav className="footer-pp-nav" aria-label="Plan du site">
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
            Tous droits réservés &copy; {new Date().getFullYear()} <strong>{LEGAL.denomination}</strong>
          </span>
          <Link href="/mentions-legales">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
}
