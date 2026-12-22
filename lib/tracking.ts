/*
 * Mesure d'audience (facultative). Rien n'est chargé tant que les identifiants
 * ne sont pas définis dans les variables d'environnement du serveur :
 *   GTM_ID            identifiant Google Tag Manager, ex. GTM-ABC1234
 *   META_PIXEL_ID     identifiant du pixel Meta (Facebook / Instagram), ex. 1234567890
 * Même définis, les scripts ne se chargent qu'après l'accord du visiteur (bandeau cookies).
 */
export type TrackingIds = { gtm: string | null; pixel: string | null };

export function getTrackingIds(): TrackingIds {
  const gtm = process.env.GTM_ID?.trim() ?? "";
  const pixel = process.env.META_PIXEL_ID?.trim() ?? "";
  return {
    gtm: /^GTM-[A-Z0-9]+$/.test(gtm) ? gtm : null,
    pixel: /^\d{6,20}$/.test(pixel) ? pixel : null,
  };
}

export function trackingEnabled(ids: TrackingIds = getTrackingIds()): boolean {
  return Boolean(ids.gtm || ids.pixel);
}

/** Domaines à autoriser dans la Content-Security-Policy quand la mesure d'audience est active. */
export function trackingCsp(ids: TrackingIds = getTrackingIds()) {
  const img: string[] = [];
  const connect: string[] = [];
  const frame: string[] = [];
  if (ids.gtm) {
    img.push("https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com");
    connect.push("https://www.googletagmanager.com", "https://*.google-analytics.com", "https://*.analytics.google.com");
    frame.push("https://www.googletagmanager.com");
  }
  if (ids.pixel) {
    img.push("https://www.facebook.com");
    connect.push("https://www.facebook.com", "https://connect.facebook.net");
  }
  return { img, connect, frame };
}
