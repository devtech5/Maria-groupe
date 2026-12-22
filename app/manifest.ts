import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Maria GROUP",
    short_name: "Maria GROUP",
    description: "BTP & Immobilier, Pôle minier, Conception de projet et recherche de partenaire financier.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B1828",
    theme_color: "#162E49",
    icons: [
      { src: "/assets/img/favicon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/assets/img/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
