import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { Effects } from "@/components/Effects";
import { Motion } from "@/components/Motion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Maria GROUP — BTP & Immobilier, Mines, Conception de projet", template: "%s | Maria GROUP" },
  description:
    "Maria GROUP : Pôle BTP & Immobilier, Pôle minier, Conception de projet et recherche de partenaire financier. Ouvrir les horizons, bâtir avec puissance et détermination.",
  icons: {
    icon: [
      { url: "/assets/img/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/img/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/assets/img/apple-touch-icon.png",
  },
  openGraph: { type: "website", siteName: "Maria GROUP", locale: "fr_FR", images: ["/assets/img/site/equipe-costumes.jpg"] },
};

export const viewport: Viewport = { themeColor: "#162E49" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  // Rendu à chaque requête : nécessaire au nonce de la Content-Security-Policy (voir proxy.ts).
  await connection();
  return (
    <html lang="fr" className={`${montserrat.variable} ${openSans.variable}`}>
      <body>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <Effects />
        <Motion />
      </body>
    </html>
  );
}
