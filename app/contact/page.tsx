import { PageHero } from "@/components/blocks";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/icons";
import { CONTACT, getContent, IMG } from "@/lib/content";
import { Email } from "@/components/Email";
import { Watermark } from "@/components/da";
import { SocialLinks } from "@/components/Social";
import { pick, quote } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    title: "Contacts",
    description:
      "Contactez Maria GROUP : BTP & Immobilier, Pôle minier, Conception de projet et recherche de partenaire financier. Demande de devis, information ou partenariat.",
    eyebrow: "Contact",
    heroTitle: "Parlons de votre projet",
    heroLead:
      "Une question, une demande de devis, un projet à financer ou un partenariat ? Notre équipe vous répond dans les meilleurs délais.",
    details: "Coordonnées",
    intro: "Nos équipes sont à votre écoute pour étudier vos projets de construction, d'immobilier, de mines et de financement.",
    mobile: "Mobile",
    fixe: "Fixe",
    email: "E-mail",
    siege: "Siège",
    annexes: "Bureaux annexes",
    hours: "Horaires",
    follow: "Suivez-nous",
    form: "Formulaire",
    formTitle: "Demande de devis ou d'information",
    required: ["Les champs marqués d'un ", " sont obligatoires."],
  },
  en: {
    title: "Contact",
    description:
      "Contact Maria GROUP: Construction & Real Estate, Mining, Project design and financial partner sourcing. Quote requests, information or partnerships.",
    eyebrow: "Contact",
    heroTitle: "Let's talk about your project",
    heroLead:
      "A question, a quote request, a project to finance or a partnership? Our team will get back to you as soon as possible.",
    details: "Contact details",
    intro: "Our teams are here to study your construction, real estate, mining and financing projects.",
    mobile: "Mobile",
    fixe: "Landline",
    email: "Email",
    siege: "Head office",
    annexes: "Branch offices",
    hours: "Opening hours",
    follow: "Follow us",
    form: "Form",
    formTitle: "Quote or information request",
    required: ["Fields marked with ", " are required."],
  },
  es: {
    title: "Contacto",
    description:
      "Contacte con Maria GROUP: Construcción e Inmobiliaria, Minería, Diseño de proyectos y búsqueda de socios financieros. Presupuestos, información o alianzas.",
    eyebrow: "Contacto",
    heroTitle: "Hablemos de su proyecto",
    heroLead:
      "¿Una pregunta, una solicitud de presupuesto, un proyecto que financiar o una alianza? Nuestro equipo le responderá lo antes posible.",
    details: "Datos de contacto",
    intro: "Nuestros equipos están a su disposición para estudiar sus proyectos de construcción, inmobiliaria, minería y financiación.",
    mobile: "Móvil",
    fixe: "Fijo",
    email: "Correo electrónico",
    siege: "Sede",
    annexes: "Oficinas anexas",
    hours: "Horario",
    follow: "Síganos",
    form: "Formulario",
    formTitle: "Solicitud de presupuesto o de información",
    required: ["Los campos marcados con ", " son obligatorios."],
  },
};

export async function generateMetadata() {
  const { title, description } = pick(UI, await getLang());
  return { title, description };
}

export default async function ContactPage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const { ADDRESS, SLOGAN } = getContent(lang);
  return (
    <>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.heroTitle}
        lead={t.heroLead}
        crumbs={[t.eyebrow]}
        image={IMG.accueil}
        imagePos="50% 30%"
      />
      <section className="section section-white section-watermark">
        <Watermark className="watermark watermark-br" />
        <div className="container contact-grid">
          <aside className="contact-info reveal">
            <span className="eyebrow">{t.details}</span>
            <h2>Maria GROUP</h2>
            <p>{t.intro}</p>
            <ul className="contact-items">
              <li>
                <div className="icon-box"><Icon name="phone" /></div>
                <div><strong>{t.mobile}</strong><a href={`tel:${CONTACT.mobileHref}`}>{CONTACT.mobile}</a></div>
              </li>
              <li>
                <div className="icon-box"><Icon name="phone" /></div>
                <div><strong>{t.fixe}</strong><a href={`tel:${CONTACT.fixeHref}`}>{CONTACT.fixe}</a></div>
              </li>
              <li>
                <div className="icon-box"><Icon name="mail" /></div>
                <div><strong>{t.email}</strong><Email /></div>
              </li>
              <li>
                <div className="icon-box"><Icon name="pin" /></div>
                <div><strong>{t.siege}</strong>{ADDRESS.siege}</div>
              </li>
              <li>
                <div className="icon-box"><Icon name="building" /></div>
                <div><strong>{t.annexes}</strong>{ADDRESS.annexes}</div>
              </li>
              <li>
                <div className="icon-box"><Icon name="clock" /></div>
                <div><strong>{t.hours}</strong>{ADDRESS.hours}</div>
              </li>
            </ul>
            <SocialLinks className="contact-social" label={t.follow} />
            <p className="contact-slogan">{quote(SLOGAN, lang)}</p>
          </aside>

          <div className="form-card reveal reveal-delay-1">
            <span className="eyebrow">{t.form}</span>
            <h2 className="form-title">{t.formTitle}</h2>
            <p className="muted">
              {t.required[0]}
              <span className="req">*</span>
              {t.required[1]}
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
