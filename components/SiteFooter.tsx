import Link from "@/components/LocalLink";
import { Icon } from "@/components/icons";
import { CONTACT, IMG, getContent } from "@/lib/content";
import { pick, quote } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";
import { Email } from "@/components/Email";
import { SocialLinks } from "@/components/Social";

const UI = {
  fr: {
    homeLabel: "Maria GROUP, accueil",
    group: "Le groupe",
    activities: "Nos activités",
    reach: "Nous joindre",
    offices: "Nos bureaux",
    links: { mot: "Le mot de la Présidente", about: "Qui sommes-nous", org: "Organisation", news: "Actualités", projects: "Projets", achievements: "Réalisations" },
    siege: "Siège",
    annexes: "Bureaux annexes",
    contact: "Nous contacter",
    follow: "Suivez-nous",
    rights: "Tous droits réservés",
    legal: "Mentions légales",
    sitemap: "Plan du site",
  },
  en: {
    homeLabel: "Maria GROUP, home",
    group: "The group",
    activities: "Our activities",
    reach: "Get in touch",
    offices: "Our offices",
    links: { mot: "A word from the Chairwoman", about: "About us", org: "Organisation", news: "News", projects: "Projects", achievements: "Achievements" },
    siege: "Head office",
    annexes: "Branch offices",
    contact: "Contact us",
    follow: "Follow us",
    rights: "All rights reserved",
    legal: "Legal notice",
    sitemap: "Site map",
  },
  es: {
    homeLabel: "Maria GROUP, inicio",
    group: "El grupo",
    activities: "Nuestras actividades",
    reach: "Contáctenos",
    offices: "Nuestras oficinas",
    links: { mot: "Palabras de la Presidenta", about: "Quiénes somos", org: "Organización", news: "Noticias", projects: "Proyectos", achievements: "Realizaciones" },
    siege: "Sede",
    annexes: "Oficinas anexas",
    contact: "Contáctenos",
    follow: "Síganos",
    rights: "Todos los derechos reservados",
    legal: "Aviso legal",
    sitemap: "Mapa del sitio",
  },
};

/**
 * Pied de page : photo de l'équipe assombrie en fond, logo et slogan,
 * puis quatre colonnes (groupe, activités, contact, bureaux), réseaux sociaux et mentions.
 */
export async function SiteFooter() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const c = getContent(lang);
  const groupe = [
    { href: "/mot-de-la-presidente", label: t.links.mot },
    { href: "/groupe", label: t.links.about },
    { href: "/organisation", label: t.links.org },
    { href: "/actualites", label: t.links.news },
  ];
  const activites = [
    ...c.POLES.map((p) => ({ href: p.href, label: p.name })),
    { href: "/projets", label: t.links.projects },
    { href: "/realisations", label: t.links.achievements },
  ];

  return (
    <footer className="site-footer footer-pp footer-v2">
      <div className="footer-pp-bg" style={{ backgroundImage: `url('${IMG.equipeAerienne}')` }} aria-hidden="true" />

      <div className="container">
        <div className="fv2-top">
          <Link href="/" className="footer-pp-logo" aria-label={t.homeLabel}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/logo.png" alt="Maria GROUP" width={451} height={478} loading="lazy" />
          </Link>
          <p className="fv2-slogan">{quote(c.SLOGAN, lang)}</p>
          <Link href="/contact" className="btn btn-gold btn-sheen">
            {t.contact} <Icon name="arrow" />
          </Link>
        </div>

        <nav className="fv2-cols" aria-label={t.sitemap}>
          <div className="fv2-col">
            <h2>{t.group}</h2>
            <ul>
              {groupe.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="fv2-col">
            <h2>{t.activities}</h2>
            <ul>
              {activites.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="fv2-col">
            <h2>{t.reach}</h2>
            <ul className="fv2-contact">
              <li>
                <Icon name="phone" />
                <span>
                  <a href={`tel:${CONTACT.mobileHref}`}>{CONTACT.mobile}</a>
                  <br />
                  <a href={`tel:${CONTACT.fixeHref}`}>{CONTACT.fixe}</a>
                </span>
              </li>
              <li>
                <Icon name="mail" />
                <Email />
              </li>
              <li>
                <Icon name="clock" />
                <span>{c.ADDRESS.hours}</span>
              </li>
            </ul>
          </div>

          <div className="fv2-col">
            <h2>{t.offices}</h2>
            <address className="fv2-contact">
              <p>
                <Icon name="pin" />
                <span>
                  <strong>{t.siege}</strong>
                  <br />
                  {c.ADDRESS.siege}
                </span>
              </p>
              <p>
                <Icon name="building" />
                <span>
                  <strong>{t.annexes}</strong>
                  <br />
                  {c.ADDRESS.annexes}
                </span>
              </p>
            </address>
            <SocialLinks className="fv2-social" label={t.follow} />
          </div>
        </nav>

        <div className="fv2-bottom">
          <span>
            &copy; {new Date().getFullYear()} <strong>Maria GROUP</strong>. {t.rights}.
          </span>
          <Link href="/mentions-legales">{t.legal}</Link>
        </div>
      </div>
    </footer>
  );
}
