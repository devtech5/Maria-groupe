"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { Icon } from "@/components/icons";

const EMAIL_KEY = "MG-horizons";

function unscramble(code: string): string {
  const bytes = Uint8Array.from(atob(code), (c) => c.charCodeAt(0));
  const key = new TextEncoder().encode(EMAIL_KEY);
  return new TextDecoder().decode(bytes.map((b, i) => b ^ key[i % key.length]));
}

/** Dessine l'adresse dans un canvas : elle s'affiche à l'écran sans exister en texte dans la page. */
function drawAddress(canvas: HTMLCanvasElement, address: string) {
  const style = getComputedStyle(canvas.parentElement ?? canvas);
  const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.font = font;
  const size = parseFloat(style.fontSize) || 16;
  const width = Math.ceil(ctx.measureText(address).width) + 2;
  const height = Math.ceil(size * 1.4);
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.scale(dpr, dpr);
  ctx.font = font;
  ctx.fillStyle = style.color;
  ctx.textBaseline = "middle";
  ctx.fillText(address, 1, height / 2);
}

/**
 * Adresse e-mail protégée contre les robots.
 * - Rien dans le HTML ni le JavaScript : au départ, un simple bouton « Afficher l'adresse e-mail ».
 * - Au clic d'un visiteur (vrai clic, pas un clic simulé par script), le navigateur demande
 *   l'adresse au serveur (/api/email), brouillée pour le transport.
 * - L'adresse est alors dessinée dans une image (canvas), jamais écrite en texte ni en lien
 *   « mailto: » dans la page. Les boutons « Écrire » et « Copier » s'en servent au moment du clic.
 */
export function ProtectedEmail({ className }: { className?: string }) {
  const [state, setState] = useState<"hidden" | "loading" | "shown" | "error">("hidden");
  const [copied, setCopied] = useState(false);
  const address = useRef<string | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  const reveal = useCallback(async (e: MouseEvent<HTMLButtonElement>) => {
    if (!e.isTrusted) return;
    setState("loading");
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "x-maria-email": "1" },
        cache: "no-store",
        credentials: "same-origin",
      });
      const data = (await res.json()) as { ok: boolean; c?: string };
      if (!res.ok || !data.c) throw new Error();
      address.current = unscramble(data.c);
      setState("shown");
    } catch {
      setState("error");
    }
  }, []);

  useEffect(() => {
    if (state === "shown" && canvas.current && address.current) drawAddress(canvas.current, address.current);
  }, [state]);

  const write = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.isTrusted && address.current) window.location.href = `mailto:${address.current}`;
  };
  const copy = async (e: MouseEvent<HTMLButtonElement>) => {
    if (!e.isTrusted || !address.current) return;
    try {
      await navigator.clipboard.writeText(address.current);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* copie refusée par le navigateur : l'adresse reste affichée */
    }
  };

  if (state !== "shown") {
    return (
      <button type="button" className={`email-reveal ${className ?? ""}`} onClick={reveal} disabled={state === "loading"}>
        {state === "loading" ? "Chargement…" : state === "error" ? "Réessayer d'afficher l'adresse" : "Afficher l'adresse e-mail"}
      </button>
    );
  }

  return (
    <span className={`email-shown ${className ?? ""}`}>
      <canvas ref={canvas} className="email-canvas" role="img" aria-label="Adresse e-mail de Maria GROUP (image)" />
      <span className="email-actions">
        <button type="button" onClick={write} title="Ouvrir votre messagerie">
          <Icon name="mail" /> Écrire
        </button>
        <button type="button" onClick={copy} title="Copier l'adresse">
          {copied ? "Copiée" : "Copier"}
        </button>
      </span>
    </span>
  );
}
