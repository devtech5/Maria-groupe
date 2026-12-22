import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { Effects } from "@/components/Effects";
import { Motion } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { LangProvider } from "@/components/LangProvider";
import { LangFlag } from "@/components/LangFlag";
import { SiteHeader } from "@/components/SiteHeader";
import { Tracking } from "@/components/Tracking";
import { getTrackingIds, trackingEnabled } from "@/lib/tracking";
import { SOCIAL } from "@/lib/content";
import { LANGS, LANG_LOCALE, localize, pick, type Lang } from "@/lib/i18n";
import { getLang, getPath } from "@/lib/i18n/server";
import "./globals.css";

// Polices hébergées avec le site (SIL Open Font License, voir app/fonts/).
const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-montserrat",
});
const openSans = localFont({
  src: "./fonts/open-sans-latin.woff2",
  weight: "300 800",
  display: "swap",
  variable: "--font-open-sans",
});

const SITE_URL = process.env.SITE_URL ?? "https://maria-groupe.com";

const META: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: "Maria GROUP — BTP & Immobilier, Mines, Conception de projet",
    description:
      "Maria GROUP : Pôle BTP & Immobilier, Pôle minier, Conception de projet et recherche de partenaire financier. Ouvrir les horizons, bâtir avec puissance et détermination.",
  },
  en: {
    title: "Maria GROUP — Construction & Real Estate, Mining, Project design",
    description:
      "Maria GROUP: Construction & Real Estate, Mining, Project design and financial partner sourcing. Opening horizons, building with strength and determination.",
  },
  es: {
    title: "Maria GROUP — Construcción e Inmobiliaria, Minería, Diseño de proyectos",
    description:
      "Maria GROUP: Construcción e Inmobiliaria, Minería, Diseño de proyectos y búsqueda de socios financieros. Abrir horizontes, construir con fuerza y determinación.",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const path = await getPath();
  const m = pick(META, lang);
  return {
    metadataBase: new URL(SITE_URL),
    // Versions de la page dans les trois langues (référencement).
    alternates: {
      canonical: localize(path, lang),
      languages: { ...Object.fromEntries(LANGS.map((l) => [l, localize(path, l)])), "x-default": path },
    },
    title: { default: m.title, template: "%s | Maria GROUP" },
    description: m.description,
    icons: {
      icon: [
        { url: "/assets/img/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/assets/img/favicon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: "/assets/img/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      siteName: "Maria GROUP",
      locale: LANG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => LANG_LOCALE[l]),
      images: ["/assets/img/site/equipe-costumes.jpg"],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/assets/img/site/equipe-costumes.jpg"] },
    // Codes de validation Google Search Console et Meta (domaine), lus côté serveur.
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.META_DOMAIN_VERIFICATION ? { "facebook-domain-verification": process.env.META_DOMAIN_VERIFICATION } : undefined,
    },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#162E49" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Rendu à chaque requête : nécessaire au nonce de la Content-Security-Policy (voir proxy.ts).
  await connection();
  const lang = await getLang();
  // Identifiants lus côté serveur uniquement : rien n'est envoyé au navigateur s'ils ne sont pas définis.
  const tracking = getTrackingIds();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Maria GROUP",
    legalName: "Maria GROUP SARL",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/img/logo.png`,
    slogan: "Ouvrir les horizons, bâtir avec puissance et détermination",
    address: { "@type": "PostalAddress", addressLocality: "Yamoussoukro", addressCountry: "CI" },
    areaServed: ["Côte d'Ivoire", "Afrique", "International"],
    knowsAbout: ["BTP", "Immobilier", "Mines", "Conception de projet", "Recherche de partenaire financier"],
    sameAs: SOCIAL.map((s) => s.href).filter(Boolean),
  };
  return (
    <html lang={lang} className={`${montserrat.variable} ${openSans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <LangProvider lang={lang}>
          <SiteHeader />
          <main id="contenu">{children}</main>
          <SiteFooter />
          <Effects />
          <LangFlag />
          <Motion />
          {trackingEnabled(tracking) && <Tracking gtm={tracking.gtm} pixel={tracking.pixel} />}
        </LangProvider>
      </body>
    </html>
  );
}
