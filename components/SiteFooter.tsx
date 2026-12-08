import Link from "next/link";
import { Icon } from "@/components/icons";
import { CONTACT, LEGAL, POLES, SLOGAN } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer footer-da">
      <svg className="footer-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="footer-wave-g" x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0" stopColor="#8A672A" />
            <stop offset=".3" stopColor="#F7E8B4" />
            <stop offset=".55" stopColor="#C9A65C" />
            <stop offset=".8" stopColor="#EBD18C" />
            <stop offset="1" stopColor="#9C7733" />
          </linearGradient>
        </defs>
        <path d="M0 50 C360 8 760 92 1440 14 L1440 90 L0 90 Z" fill="#0B1828" />
        <path d="M0 50 C360 8 760 92 1440 14" fill="none" stroke="url(#footer-wave-g)" strokeWidth="2.5" />
        <path d="M0 64 C420 24 840 100 1440 34" fill="none" stroke="url(#footer-wave-g)" strokeWidth="1" opacity=".7" />
      </svg>
      <div className="container footer-main">
        <div className="footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/img/logo-white.png" alt="Maria GROUP" width={130} height={138} />
          <p>
            Groupe d&apos;entreprises présent dans le BTP et l&apos;immobilier, les mines et la conception de
            projets, au service du développement de la Côte d&apos;Ivoire et de l&apos;Afrique.
          </p>
          <p className="footer-slogan">« {SLOGAN} »</p>
        </div>
        <div>
          <h4>Nos pôles</h4>
          <ul className="footer-links">
            {POLES.map((p) => (
              <li key={p.key}>
                <Link href={p.href}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/groupe">Qui sommes-nous</Link></li>
            <li><Link href="/equipe">Notre équipe</Link></li>
            <li><Link href="/groupe#valeurs">Nos valeurs</Link></li>
            <li><Link href="/projets">Projets</Link></li>
            <li><Link href="/realisations">Réalisations</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li><Icon name="phone" /><span><a href={`tel:${CONTACT.mobileHref}`}>{CONTACT.mobile}</a> · <a href={`tel:${CONTACT.fixeHref}`}>{CONTACT.fixe}</a></span></li>
            <li><Icon name="mail" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><Icon name="pin" /><span>Siège : {CONTACT.siege}</span></li>
            <li><Icon name="building" /><span>Bureaux annexes : {CONTACT.annexes}</span></li>
            <li><Icon name="clock" /><span>{CONTACT.hours}</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>
            &copy; {new Date().getFullYear()} {LEGAL.denomination}. Tous droits réservés.
          </span>
          <Link href="/mentions-legales">Mentions légales</Link>
        </div>
      </div>
    </footer>
  );
}
