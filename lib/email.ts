/*
 * Adresse e-mail de contact, gardée uniquement côté serveur.
 * Elle n'apparaît ni dans le HTML ni dans le JavaScript du site : le navigateur la demande
 * à /api/email quand un visiteur clique sur « Afficher l'adresse e-mail ».
 * Elle peut être remplacée par la variable d'environnement CONTACT_EMAIL.
 */
const DEFAULT_EMAIL = ["hello", "maria-groupe.com"].join("@");

export function contactEmail(): string {
  return process.env.CONTACT_EMAIL?.trim() || DEFAULT_EMAIL;
}

/** Clé de brouillage partagée avec le navigateur (voir components/ProtectedEmail.tsx). */
export const EMAIL_KEY = "MG-horizons";

/** Adresse brouillée (XOR avec la clé, puis base64) pour le transport. */
export function scrambledEmail(): string {
  const bytes = Buffer.from(contactEmail(), "utf8");
  const key = Buffer.from(EMAIL_KEY, "utf8");
  return Buffer.from(bytes.map((b, i) => b ^ key[i % key.length])).toString("base64");
}
