import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/icons";
import { CONTACT, getContent, IMG } from "@/lib/content";
import { Email } from "@/components/Email";
import { SocialLinks } from "@/components/Social";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    title: "Contacts",
    description:
      "Contactez Maria GROUP : BTP & Immobilier, Pôle minier, Conception de projet et recherche de partenaire financier. Demande de devis, information ou partenariat.",
    eyebrow: "Contact",
    heroTitle: "Parlons de votre projet",
    heroLead:
      "Une question, une demande de devis, un projet à financer ou un partenariat ? Notre équipe vous répond dans les meilleurs délais.",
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
    write: "Nous écrire",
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
    write: "Write to us",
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
    write: "Escríbanos",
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
  const { ADDRESS } = getContent(lang);
  return (
    <>
      <section className="contact-glass">
        <div className="contact-glass-bg" style={{ backgroundImage: `url('${IMG.equipeCostumes}')` }} aria-hidden="true" />
        <div className="container contact-glass-grid">
          <aside className="glass-panel contact-glass-info reveal">
            <h1>{t.write}</h1>
            <p className="contact-glass-lead">{t.heroLead}</p>
            <ul className="contact-glass-items">
              <li>
                <Icon name="pin" />
                <span>
                  <strong>{t.siege}</strong> · {ADDRESS.siege}
                </span>
              </li>
              <li>
                <Icon name="building" />
                <span>
                  <strong>{t.annexes}</strong> · {ADDRESS.annexes}
                </span>
              </li>
              <li>
                <Icon name="phone" />
                <span>
                  <a href={`tel:${CONTACT.mobileHref}`}>{CONTACT.mobile}</a> · <a href={`tel:${CONTACT.fixeHref}`}>{CONTACT.fixe}</a>
                </span>
              </li>
              <li>
                <Icon name="mail" />
                <Email />
              </li>
              <li>
                <Icon name="clock" />
                <span>{ADDRESS.hours}</span>
              </li>
            </ul>
            <SocialLinks className="contact-social" label={t.follow} />
          </aside>

          <div className="glass-panel contact-glass-form reveal reveal-delay-1">
            <h2 className="form-title">{t.formTitle}</h2>
            <p className="contact-glass-req">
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
