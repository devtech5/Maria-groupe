import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { LANGS, localize } from "@/lib/i18n";

const SITE_URL = process.env.SITE_URL ?? "https://maria-groupe.com";

// Pages publiques du site (les versions anglaise et espagnole sont ajoutées automatiquement).
const PAGES: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, freq: "weekly" },
  { path: "/groupe", priority: 0.9, freq: "monthly" },
  { path: "/mot-de-la-presidente", priority: 0.6, freq: "yearly" },
  { path: "/organisation", priority: 0.7, freq: "monthly" },
  { path: "/btp", priority: 0.9, freq: "monthly" },
  { path: "/minier", priority: 0.9, freq: "monthly" },
  { path: "/conception", priority: 0.9, freq: "monthly" },
  { path: "/projets", priority: 0.8, freq: "weekly" },
  { path: "/realisations", priority: 0.8, freq: "weekly" },
  { path: "/actualites", priority: 0.8, freq: "weekly" },
  { path: "/contact", priority: 0.7, freq: "yearly" },
  { path: "/mentions-legales", priority: 0.2, freq: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getContent("fr").ACTUALITES.map((a) => ({ path: `/actualites/${a.slug}`, priority: 0.6, freq: "monthly" as const }));
  const now = new Date();
  return [...PAGES, ...articles].map((p) => ({
    url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
    alternates: { languages: Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}${localize(p.path, l)}`])) },
  }));
}
