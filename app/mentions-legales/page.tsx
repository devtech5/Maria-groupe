import { PageHero } from "@/components/blocks";
import { CONTACT, getContent, LEGAL } from "@/lib/content";
import { Email } from "@/components/Email";
import { ConsentLink } from "@/components/Tracking";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    title: "Mentions légales",
    description: "Mentions légales du site Maria GROUP.",
    eyebrow: "Informations",
    lead: "Informations légales relatives au site de Maria GROUP.",
    editor: "Éditeur du site",
    company: (capital: string) => `société à responsabilité limitée au capital de ${capital}`,
    siege: "Siège social",
    annexes: "Bureaux annexes",
    phone: "Téléphone",
    email: "E-mail",
    director: "Directrice de la publication",
    hosting: "Hébergement",
    hostingText: "Nom, adresse et coordonnées de l'hébergeur du site : à compléter.",
    ip: "Propriété intellectuelle",
    ipText:
      "L'ensemble des contenus de ce site (textes, logos, images, éléments graphiques) est la propriété exclusive de Maria GROUP, sauf mention contraire. Toute reproduction, totale ou partielle, sans autorisation préalable écrite est interdite.",
    data: "Données personnelles",
    dataText:
      "Les informations transmises via le formulaire de contact sont enregistrées dans notre base de données, utilisées uniquement pour répondre à votre demande et ne sont jamais cédées à des tiers. Vous disposez d'un droit d'accès, de rectification et de suppression de vos données en nous écrivant via le formulaire de contact ou à l'adresse suivante : ",
    cookies: "Cookies",
    cookiesText:
      "Ce site n'utilise aucun cookie sans votre accord. Si vous l'acceptez dans le bandeau prévu à cet effet, des outils de mesure d'audience (Google Tag Manager / Google Analytics, pixel Meta) peuvent déposer des cookies afin de mesurer la fréquentation et l'efficacité de nos communications. Vous pouvez modifier votre choix à tout moment.",
    manage: "Gérer les cookies",
  },
  en: {
    title: "Legal notice",
    description: "Legal notice for the Maria GROUP website.",
    eyebrow: "Information",
    lead: "Legal information about the Maria GROUP website.",
    editor: "Website publisher",
    company: (capital: string) => `limited liability company (SARL) with share capital of ${capital}`,
    siege: "Registered office",
    annexes: "Branch offices",
    phone: "Telephone",
    email: "Email",
    director: "Publication director",
    hosting: "Hosting",
    hostingText: "Name, address and contact details of the website host: to be completed.",
    ip: "Intellectual property",
    ipText:
      "All content on this website (texts, logos, images, graphic elements) is the exclusive property of Maria GROUP unless otherwise stated. Any reproduction, in whole or in part, without prior written permission is prohibited.",
    data: "Personal data",
    dataText:
      "Information sent through the contact form is stored in our database, used only to answer your request and never passed on to third parties. You have the right to access, correct and delete your data by writing to us through the contact form or at the following address: ",
    cookies: "Cookies",
    cookiesText:
      "This website sets no cookies without your consent. If you accept them in the banner, audience measurement tools (Google Tag Manager / Google Analytics, Meta pixel) may set cookies to measure traffic and the effectiveness of our communications. You can change your choice at any time.",
    manage: "Manage cookies",
  },
  es: {
    title: "Aviso legal",
    description: "Aviso legal del sitio web de Maria GROUP.",
    eyebrow: "Información",
    lead: "Información legal relativa al sitio web de Maria GROUP.",
    editor: "Editor del sitio",
    company: (capital: string) => `sociedad de responsabilidad limitada (SARL) con un capital de ${capital}`,
    siege: "Domicilio social",
    annexes: "Oficinas anexas",
    phone: "Teléfono",
    email: "Correo electrónico",
    director: "Directora de la publicación",
    hosting: "Alojamiento",
    hostingText: "Nombre, dirección y datos de contacto del proveedor de alojamiento: por completar.",
    ip: "Propiedad intelectual",
    ipText:
      "Todos los contenidos de este sitio (textos, logotipos, imágenes, elementos gráficos) son propiedad exclusiva de Maria GROUP, salvo indicación contraria. Queda prohibida cualquier reproducción, total o parcial, sin autorización previa por escrito.",
    data: "Datos personales",
    dataText:
      "La información enviada a través del formulario de contacto se registra en nuestra base de datos, se utiliza únicamente para responder a su solicitud y nunca se cede a terceros. Tiene derecho a acceder, rectificar y suprimir sus datos escribiéndonos a través del formulario de contacto o a la siguiente dirección: ",
    cookies: "Cookies",
    cookiesText:
      "Este sitio no instala cookies sin su consentimiento. Si las acepta en el banner, herramientas de medición de audiencia (Google Tag Manager / Google Analytics, píxel de Meta) pueden instalar cookies para medir el tráfico y la eficacia de nuestras comunicaciones. Puede cambiar su elección en cualquier momento.",
    manage: "Gestionar las cookies",
  },
};

export async function generateMetadata() {
  const { title, description } = pick(UI, await getLang());
  return { title, description };
}

export default async function MentionsLegalesPage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const { ADDRESS, LEGAL_TEXT } = getContent(lang);
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} crumbs={[t.title]} />
      <section className="section">
        <div className="container prose">
          <h2>{t.editor}</h2>
          <p>
            {LEGAL.denomination}, {t.company(LEGAL.capital)}
            <br />
            RCCM : {LEGAL.rccm}
            <br />
            {t.siege} : {ADDRESS.siege} · {t.annexes} : {ADDRESS.annexes}
            <br />
            {t.phone} : {CONTACT.mobile} · {CONTACT.fixe}
            <br />
            {t.email} : <Email />
          </p>
          <p>
            {t.director} : {LEGAL_TEXT.dirigeante}.
          </p>

          <h2>{t.hosting}</h2>
          <p>{t.hostingText}</p>

          <h2>{t.ip}</h2>
          <p>{t.ipText}</p>

          <h2>{t.data}</h2>
          <p>
            {t.dataText}
            <Email />.
          </p>

          <h2 id="cookies">{t.cookies}</h2>
          <p>
            {t.cookiesText} <ConsentLink label={t.manage} />
          </p>
        </div>
      </section>
    </>
  );
}
