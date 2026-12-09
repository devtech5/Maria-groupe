/**
 * Adresse e-mail de contact, écrite « hello{at}maria-groupe.com » :
 * lisible par un visiteur, mais sans « @ » ni lien « mailto: » que les robots collecteurs repèrent.
 */
export const EMAIL_AFFICHAGE = "hello{at}maria-groupe.com";

export function Email({ className }: { className?: string }) {
  return (
    <span className={`email-text${className ? ` ${className}` : ""}`} translate="no">
      {EMAIL_AFFICHAGE}
    </span>
  );
}
