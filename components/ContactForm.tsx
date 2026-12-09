"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/icons";
import { useLang } from "@/components/LangProvider";
import { FILIALES_CONTACT } from "@/lib/contact";
import { pick } from "@/lib/i18n";

/* Les valeurs envoyées au serveur restent les libellés français (FILIALES_CONTACT) ; seuls les textes affichés changent. */
const UI = {
  fr: {
    poles: FILIALES_CONTACT as readonly string[],
    incomplete: "Merci de compléter correctement les champs obligatoires.",
    tooMany: "Trop de demandes envoyées. Merci de réessayer dans quelques minutes.",
    sent: "Merci ! Votre message a bien été envoyé. Nous vous répondrons rapidement.",
    failed: "Une erreur est survenue. Veuillez réessayer ou nous écrire directement par e-mail.",
    nom: "Nom & prénom", nomErr: "Veuillez indiquer votre nom.",
    societe: "Société",
    email: "E-mail", emailErr: "Veuillez indiquer une adresse e-mail valide.",
    tel: "Téléphone", telErr: "Veuillez indiquer un numéro de téléphone valide.",
    pole: "Pôle concerné", choose: "— Sélectionnez —", poleErr: "Veuillez sélectionner un pôle.",
    message: "Votre message", messageErr: "Veuillez décrire votre demande.",
    consent: "J'accepte que mes données soient utilisées pour traiter ma demande.", consentErr: "Votre accord est nécessaire.",
    website: "Site web",
    sending: "Envoi en cours…", send: "Envoyer ma demande",
  },
  en: {
    poles: ["Construction & Real Estate", "Mining", "Project design and financial partner sourcing", "Maria GROUP (general)"],
    incomplete: "Please fill in the required fields correctly.",
    tooMany: "Too many requests sent. Please try again in a few minutes.",
    sent: "Thank you! Your message has been sent. We will get back to you shortly.",
    failed: "Something went wrong. Please try again or contact us directly by email.",
    nom: "Full name", nomErr: "Please enter your name.",
    societe: "Company",
    email: "Email", emailErr: "Please enter a valid email address.",
    tel: "Phone", telErr: "Please enter a valid phone number.",
    pole: "Division concerned", choose: "— Select —", poleErr: "Please select a division.",
    message: "Your message", messageErr: "Please describe your request.",
    consent: "I agree that my data may be used to process my request.", consentErr: "Your consent is required.",
    website: "Website",
    sending: "Sending…", send: "Send my request",
  },
  es: {
    poles: ["Construcción e Inmobiliaria", "Minería", "Diseño de proyectos y búsqueda de socios financieros", "Maria GROUP (general)"],
    incomplete: "Por favor, complete correctamente los campos obligatorios.",
    tooMany: "Demasiadas solicitudes enviadas. Vuelva a intentarlo dentro de unos minutos.",
    sent: "¡Gracias! Su mensaje ha sido enviado. Le responderemos rápidamente.",
    failed: "Se ha producido un error. Vuelva a intentarlo o escríbanos directamente por correo electrónico.",
    nom: "Nombre y apellidos", nomErr: "Indique su nombre.",
    societe: "Empresa",
    email: "Correo electrónico", emailErr: "Indique una dirección de correo electrónico válida.",
    tel: "Teléfono", telErr: "Indique un número de teléfono válido.",
    pole: "División correspondiente", choose: "— Seleccione —", poleErr: "Seleccione una división.",
    message: "Su mensaje", messageErr: "Describa su solicitud.",
    consent: "Acepto que mis datos se utilicen para tramitar mi solicitud.", consentErr: "Su consentimiento es necesario.",
    website: "Sitio web",
    sending: "Enviando…", send: "Enviar mi solicitud",
  },
};

type Field = "nom" | "email" | "telephone" | "pole" | "message" | "consent";
type Status = { kind: "success" | "error"; text: string } | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Numéro : chiffres, espaces, points, tirets, parenthèses et « + » ; au moins 8 chiffres.
const PHONE_RE = /^(?=(?:\D*\d){8,15}\D*$)[+\d\s().-]{8,40}$/;

function findErrors(form: HTMLFormElement): Set<Field> {
  const v = (name: string) => ((form.elements.namedItem(name) as HTMLInputElement | null)?.value ?? "").trim();
  const errors = new Set<Field>();
  if (!v("nom")) errors.add("nom");
  if (!EMAIL_RE.test(v("email"))) errors.add("email");
  if (!PHONE_RE.test(v("telephone"))) errors.add("telephone");
  if (!v("pole")) errors.add("pole");
  if (v("message").length < 5) errors.add("message");
  if (!(form.elements.namedItem("consent") as HTMLInputElement).checked) errors.add("consent");
  return errors;
}

export function ContactForm() {
  const t = pick(UI, useLang());
  const formRef = useRef<HTMLFormElement>(null);
  // Heure d'affichage du formulaire : un envoi en moins de 3 secondes trahit un robot.
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);
  const [errors, setErrors] = useState<Set<Field>>(new Set());
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);

  const fieldClass = (name: Field, extra = "") => `field${extra}${errors.has(name) ? " has-error" : ""}`;
  const invalid = (name: Field) => (errors.has(name) ? true : undefined);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus(null);

    const found = findErrors(form);
    setErrors(found);
    if (found.size) {
      setStatus({ kind: "error", text: t.incomplete });
      const first = form.querySelector<HTMLElement>(`[name="${[...found][0]}"]`);
      first?.focus();
      return;
    }

    const payload: Record<string, unknown> = Object.fromEntries(new FormData(form).entries());
    payload.consent = true;
    payload.elapsed = shownAt.current ? Date.now() - shownAt.current : 0;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 429) throw new Error(t.tooMany);
      if (!res.ok) throw new Error();
      form.reset();
      setStatus({ kind: "success", text: t.sent });
    } catch (err) {
      setStatus({
        kind: "error",
        text:
          (err as Error).message ||
          t.failed,
      });
    } finally {
      setSending(false);
    }
  }

  function onBlur(name: Field) {
    if (!formRef.current) return;
    const found = findErrors(formRef.current);
    setErrors((prev) => {
      const next = new Set(prev);
      if (found.has(name)) next.add(name);
      else next.delete(name);
      return next;
    });
  }

  return (
    <form ref={formRef} id="contact-form" noValidate onSubmit={onSubmit}>
      <div className="form-grid">
        <div className={fieldClass("nom")}>
          <label htmlFor="nom">{t.nom} <span className="req">*</span></label>
          <input id="nom" name="nom" type="text" autoComplete="name" maxLength={120} required aria-invalid={invalid("nom")} onBlur={() => onBlur("nom")} />
          <span className="error-msg">{t.nomErr}</span>
        </div>
        <div className="field">
          <label htmlFor="societe">{t.societe}</label>
          <input id="societe" name="societe" type="text" autoComplete="organization" maxLength={160} />
        </div>
        <div className={fieldClass("email")}>
          <label htmlFor="email">{t.email} <span className="req">*</span></label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={200} required aria-invalid={invalid("email")} onBlur={() => onBlur("email")} />
          <span className="error-msg">{t.emailErr}</span>
        </div>
        <div className={fieldClass("telephone")}>
          <label htmlFor="telephone">{t.tel} <span className="req">*</span></label>
          <input id="telephone" name="telephone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} required placeholder="+225 07 00 00 00 00" aria-invalid={invalid("telephone")} onBlur={() => onBlur("telephone")} />
          <span className="error-msg">{t.telErr}</span>
        </div>
        <div className={fieldClass("pole", " full")}>
          <label htmlFor="pole">{t.pole} <span className="req">*</span></label>
          <select id="pole" name="pole" required defaultValue="" aria-invalid={invalid("pole")} onBlur={() => onBlur("pole")}>
            <option value="">{t.choose}</option>
            {FILIALES_CONTACT.map((f, i) => (
              <option key={f} value={f}>
                {t.poles[i] ?? f}
              </option>
            ))}
          </select>
          <span className="error-msg">{t.poleErr}</span>
        </div>
        <div className={fieldClass("message", " full")}>
          <label htmlFor="message">{t.message} <span className="req">*</span></label>
          <textarea id="message" name="message" maxLength={5000} required aria-invalid={invalid("message")} onBlur={() => onBlur("message")} />
          <span className="error-msg">{t.messageErr}</span>
        </div>
        <div className={fieldClass("consent", " full")}>
          <label className="form-consent" htmlFor="consent">
            <input id="consent" name="consent" type="checkbox" required aria-invalid={invalid("consent")} />
            <span>{t.consent} <span className="req">*</span></span>
          </label>
          <span className="error-msg">{t.consentErr}</span>
        </div>
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="website">{t.website}</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="full">
          {/* Le clic n'enlève pas le focus du champ en cours : sa validation (onBlur) ne décale plus
              le bouton entre l'appui et le relâchement, ce qui faisait échouer le premier clic. */}
          <button className="btn btn-primary btn-sheen" type="submit" disabled={sending} onMouseDown={(e) => e.preventDefault()}>
            {sending ? t.sending : t.send} <Icon name="arrow" />
          </button>
        </div>
      </div>
      <div className={`form-status${status ? ` is-${status.kind}` : ""}`} role="status" aria-live="polite">
        {status?.text}
      </div>
    </form>
  );
}
