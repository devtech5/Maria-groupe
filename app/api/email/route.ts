import { NextResponse, type NextRequest } from "next/server";
import { clientIp, emailRateLimited } from "@/lib/contact";
import { scrambledEmail } from "@/lib/email";

/*
 * Révèle l'adresse e-mail de contact à la demande d'un visiteur.
 * Conditions : requête POST envoyée par le site lui-même (même origine, en-tête dédié),
 * au plus 10 demandes par adresse IP toutes les 10 minutes. Réponse jamais mise en cache.
 */
export async function POST(request: NextRequest) {
  const fetchSite = request.headers.get("sec-fetch-site");
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const sameOrigin = fetchSite ? fetchSite === "same-origin" : !!origin && !!host && new URL(origin).host === host;

  if (request.headers.get("x-maria-email") !== "1" || !sameOrigin) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  if (emailRateLimited(clientIp(request.headers))) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }
  return NextResponse.json(
    { ok: true, c: scrambledEmail() },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } }
  );
}
