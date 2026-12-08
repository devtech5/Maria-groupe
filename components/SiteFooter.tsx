import Link from "next/link";
import { CONTACT, IMG, LEGAL, POLES, VALEURS } from "@/lib/content";

const LIENS = [
  { href: "/", label: "Accueil" },
  { href: "/groupe", label: "Qui sommes-nous" },
  { href: "/equipe", label: "Notre équipe" },
  ...POLES.map((p) => ({ href: p.href, label: p.name })),
  { href: "/projets", label: "Projets" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
];

/** Arcs or doubles, comme au dos de la plaquette commerciale. */
function FooterArcs() {
  return (
    <svg className="footer-pl-arcs" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="footer-arc-g" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#8A672A" />
          <stop offset=".3" stopColor="#F7E8B4" />
          <stop offset=".55" stopColor="#C9A65C" />
          <stop offset=".8" stopColor="#EBD18C" />
          <stop offset="1" stopColor="#9C7733" />
        </linearGradient>
      </defs>
      <path d="M-10 100 C360 30 940 110 1450 10" fill="none" stroke="url(#footer-arc-g)" strokeWidth="7" opacity=".3" />
      <path d="M-10 100 C360 30 940 110 1450 10" fill="none" stroke="url(#footer-arc-g)" strokeWidth="2.4" />
      <path d="M-10 116 C430 50 980 120 1450 40" fill="none" stroke="url(#footer-arc-g)" strokeWidth="1" opacity=".75" />
    </svg>
  );
}

/**
 * Pied de page plein écran, au dessin du dos de la plaquette :
 * photo de l'équipe fondue dans le bleu nuit, cadre or, arcs or, sept valeurs,
 * logo et coordonnées centrés, slogan.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer footer-pl">
      <div className="footer-pl-photo" style={{ backgroundImage: `url('${IMG.equipePolos}')` }} aria-hidden="true" />
      <div className="footer-pl-frame" aria-hidden="true">
        <span className="c tl" /><span className="c tr" /><span className="c bl" /><span className="c br" />
      </div>
      <FooterArcs />

      <div className="container footer-pl-inner">
        <div className="footer-pl-valeurs">
          <span className="eyebrow center">Ce qui nous guide</span>
          <p className="footer-pl-title">
            Nos sept <span className="gold-text">valeurs</span>
          </p>
          <ol>
            {VALEURS.map(([v], i) => (
              <li key={v}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {v}
              </li>
            ))}
          </ol>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="footer-pl-logo" src="/assets/img/logo-white.png" alt="Maria GROUP" width={150} height={159} loading="lazy" />

        <address className="footer-pl-contact">
          <span>
            <a href={`tel:${CONTACT.mobileHref}`}>{CONTACT.mobile}</a> · <a href={`tel:${CONTACT.fixeHref}`}>{CONTACT.fixe}</a>
          </span>
          <span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> · {CONTACT.site}
          </span>
          <span>
            Siège : {CONTACT.siege} · Bureaux annexes : {CONTACT.annexes}
          </span>
          <span className="footer-pl-hours">{CONTACT.hours}</span>
        </address>

        <p className="footer-pl-slogan">
          « Ouvrir les horizons, bâtir avec <span className="gold-text">puissance et détermination</span> »
        </p>

        <nav className="footer-pl-nav" aria-label="Plan du site">
          <ul>
            {LIENS.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-pl-bottom">
          <span>
            &copy; {new Date().getFullYear()} {LEGAL.denomination}. Tous droits réservés.
          </span>
          <Link href="/mentions-legales">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
}
