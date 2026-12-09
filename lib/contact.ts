/* Validation du formulaire de contact et limite d'envois par adresse IP. */

export const FILIALES_CONTACT = [
  "Pôle BTP & Immobilier",
  "Pôle minier",
  "Conception de projet et recherche de partenaire financier",
  "Maria GROUP (général)",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export type ContactData = {
  nom: string;
  societe: string;
  email: string;
  telephone: string;
  filiale: string;
  message: string;
};

export function validateContact(body: Record<string, unknown>): { data: ContactData; errors: string[] } {
  const data: ContactData = {
    nom: clean(body.nom, 120),
    societe: clean(body.societe, 160),
    email: clean(body.email, 200),
    telephone: clean(body.telephone, 40),
    filiale: clean(body.pole, 60),
    message: clean(body.message, 5000),
  };
  const errors: string[] = [];
  if (!data.nom) errors.push("nom");
  if (!EMAIL_RE.test(data.email)) errors.push("email");
  if (!(FILIALES_CONTACT as readonly string[]).includes(data.filiale)) errors.push("pole");
  if (data.message.length < 5) errors.push("message");
  if (body.consent !== true) errors.push("consent");
  return { data, errors };
}

/*
 * Filtres anti-robots et anti-hameçonnage, en plus du champ piège « website » :
 * - temps de remplissage : moins de 3 secondes entre l'affichage du formulaire et l'envoi ;
 * - liens : plus de 2 liens dans le message, ou un lien dans le nom ou la société ;
 * - balises HTML ou scripts dans les champs.
 * Un envoi suspect reçoit une réponse « ok » mais n'est pas enregistré, pour ne pas renseigner le robot.
 */
const MIN_FILL_MS = 3000;
const URL_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(?:ru|cn|xyz|top|click|link|zip|mov|tk|gq|ml)\b)/gi;
const MARKUP_RE = /<\s*\/?\s*(a|script|iframe|img|form|input|svg|object|embed|style|link|meta)\b|javascript:|data:text\/html/i;

export function looksLikeSpam(body: Record<string, unknown>): boolean {
  const elapsed = typeof body.elapsed === "number" ? body.elapsed : 0;
  if (elapsed < MIN_FILL_MS) return true;
  const text = (key: string) => (typeof body[key] === "string" ? (body[key] as string) : "");
  const links = text("message").match(URL_RE)?.length ?? 0;
  if (links > 2) return true;
  const hasUrl = (value: string) => new RegExp(URL_RE.source, "i").test(value);
  if (hasUrl(text("nom")) || hasUrl(text("societe"))) return true;
  return ["nom", "societe", "message", "telephone"].some((k) => MARKUP_RE.test(text(k)));
}

/* Limite de requêtes par adresse IP, en mémoire ; 10 000 adresses suivies au maximum par limiteur. */
const RATE_MAX_TRACKED = 10_000;

function makeLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; reset: number }>();
  return (ip: string): boolean => {
    const now = Date.now();
    const entry = hits.get(ip);
    if (!entry || entry.reset < now) {
      if (!entry && hits.size >= RATE_MAX_TRACKED) {
        for (const [key, e] of hits) if (e.reset < now) hits.delete(key);
        if (hits.size >= RATE_MAX_TRACKED) {
          const oldest = hits.keys().next().value;
          if (oldest !== undefined) hits.delete(oldest);
        }
      }
      hits.set(ip, { count: 1, reset: now + windowMs });
      return false;
    }
    entry.count += 1;
    return entry.count > max;
  };
}

/** Formulaire : 5 envois par adresse IP toutes les 10 minutes. */
export const rateLimited = makeLimiter(5, 10 * 60 * 1000);
/** Affichage de l'adresse e-mail : 10 demandes par adresse IP toutes les 10 minutes. */
export const emailRateLimited = makeLimiter(10, 10 * 60 * 1000);

/**
 * Adresse du visiteur : dernière valeur de X-Forwarded-For, ajoutée par le proxy Traefik.
 * (Les valeurs précédentes peuvent être envoyées par le client et ne sont pas fiables.)
 */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((p) => p.trim()).filter(Boolean);
    if (parts.length) return parts[parts.length - 1];
  }
  return headers.get("x-real-ip") ?? "inconnue";
}
