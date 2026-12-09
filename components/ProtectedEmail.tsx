"use client";

import { useEffect, useState } from "react";

/**
 * Adresse e-mail protégée contre les robots collecteurs.
 * Le HTML envoyé par le serveur ne contient ni l'adresse ni de lien « mailto: » :
 * seulement une forme lisible par un humain (« hello [at] … [point] com ») et l'adresse
 * encodée (inversée puis en base64). Elle n'est reconstituée que dans le navigateur,
 * une fois la page chargée.
 */
export function ProtectedEmail({ code, fallback, className }: { code: string; fallback: string; className?: string }) {
  const [address, setAddress] = useState<string | null>(null);

  useEffect(() => {
    try {
      setAddress([...atob(code)].reverse().join(""));
    } catch {
      setAddress(null);
    }
  }, [code]);

  if (!address) {
    return (
      <span className={className} translate="no">
        {fallback}
      </span>
    );
  }
  return (
    <a className={className} href={`mailto:${address}`} translate="no">
      {address}
    </a>
  );
}
