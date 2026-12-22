import { NextResponse, type NextRequest } from "next/server";
import { trackingCsp } from "@/lib/tracking";

/*
 * En-têtes de sécurité appliqués à chaque page.
 * Le nonce (aléatoire à chaque requête) autorise uniquement les scripts générés par Next.js.
 */
export function proxy(request: NextRequest) {
  // Langue : /en/… et /es/… sont servis par les mêmes pages, avec l'en-tête x-lang.
  const { pathname, search } = request.nextUrl;
  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  const langMatch = pathname.match(/^\/(en|es)(?=\/|$)(.*)$/);
  const lang = langMatch ? langMatch[1] : "fr";

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const isDev = process.env.NODE_ENV === "development";

  // Domaines de Google Tag Manager / Meta, ajoutés seulement si leurs identifiants sont configurés.
  const t = trackingCsp();
  const extra = (list: string[]) => (list.length ? ` ${list.join(" ")}` : "");
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    // 'unsafe-inline' : attributs style (variables CSS des photos optionnelles)
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' blob: data:${extra(t.img)}`,
    "font-src 'self'",
    `connect-src 'self'${extra(t.connect)}${isDev ? " ws:" : ""}`,
    ...(t.frame.length ? [`frame-src${extra(t.frame)}`] : []),
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("x-lang", lang);
  requestHeaders.set("x-path", langMatch ? langMatch[2] || "/" : pathname);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = langMatch
    ? NextResponse.rewrite(new URL(`${langMatch[2] || "/"}${search}`, request.url), { request: { headers: requestHeaders } })
    : NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Language", lang);
  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=()");
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  // HSTS uniquement en HTTPS (le proxy Traefik de Dokploy transmet X-Forwarded-Proto).
  if (request.headers.get("x-forwarded-proto") === "https") {
    response.headers.set("Strict-Transport-Security", "max-age=31536000");
  }
  return response;
}

export const config = {
  matcher: [
    {
      // Toutes les routes sauf les fichiers statiques de Next.js et les ressources du dossier public/assets
      // (préchargements compris : ils doivent aussi recevoir la langue).
      source: "/((?!_next/static|_next/image|assets/|favicon.ico).*)",
    },
  ],
};
