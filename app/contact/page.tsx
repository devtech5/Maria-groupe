import { PageHero } from "@/components/blocks";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/icons";
import { CONTACT, IMG, SLOGAN } from "@/lib/content";
import { Email } from "@/components/Email";
import { Watermark } from "@/components/da";

export const metadata = {
  title: "Contacts",
  description:
    "Contactez Maria GROUP : BTP & Immobilier, Pôle minier, Conception de projet et recherche de partenaire financier. Demande de devis, information ou partenariat.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre projet"
        lead="Une question, une demande de devis, un projet à financer ou un partenariat ? Notre équipe vous répond dans les meilleurs délais."
        crumbs={["Contact"]}
        image={IMG.accueil}
        imagePos="50% 30%"
      />
      <section className="section section-white section-watermark">
        <Watermark className="watermark watermark-br" />
        <div className="container contact-grid">
          <aside className="contact-info reveal">
            <span className="eyebrow">Coordonnées</span>
            <h2>Maria GROUP</h2>
            <p>Nos équipes sont à votre écoute pour étudier vos projets de construction, d&apos;immobilier, de mines et de financement.</p>
            <ul className="contact-items">
              <li>
                <div className="icon-box"><Icon name="phone" /></div>
                <div><strong>Mobile</strong><a href={`tel:${CONTACT.mobileHref}`}>{CONTACT.mobile}</a></div>
              </li>
              <li>
                <div className="icon-box"><Icon name="phone" /></div>
                <div><strong>Fixe</strong><a href={`tel:${CONTACT.fixeHref}`}>{CONTACT.fixe}</a></div>
              </li>
              <li>
                <div className="icon-box"><Icon name="mail" /></div>
                <div><strong>E-mail</strong><Email /></div>
              </li>
              <li>
                <div className="icon-box"><Icon name="pin" /></div>
                <div><strong>Siège</strong>{CONTACT.siege}</div>
              </li>
              <li>
                <div className="icon-box"><Icon name="building" /></div>
                <div><strong>Bureaux annexes</strong>{CONTACT.annexes}</div>
              </li>
              <li>
                <div className="icon-box"><Icon name="clock" /></div>
                <div><strong>Horaires</strong>{CONTACT.hours}</div>
              </li>
            </ul>
            <p className="contact-slogan">« {SLOGAN} »</p>
          </aside>

          <div className="form-card reveal reveal-delay-1">
            <span className="eyebrow">Formulaire</span>
            <h2 className="form-title">Demande de devis ou d&apos;information</h2>
            <p className="muted">Les champs marqués d&apos;un <span className="req">*</span> sont obligatoires.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
