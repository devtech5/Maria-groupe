/*
 * Langues du site. Le français est servi aux adresses habituelles (/groupe…),
 * l'anglais et l'espagnol sous /en/… et /es/… (proxy.ts réécrit ces adresses
 * vers les mêmes pages en transmettant la langue dans l'en-tête x-lang).
 */
export const LANGS = ["fr", "en", "es"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "fr";

export const LANG_LABEL: Record<Lang, string> = { fr: "Français", en: "English", es: "Español" };
export const LANG_LOCALE: Record<Lang, string> = { fr: "fr_FR", en: "en_US", es: "es_ES" };

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (LANGS as readonly string[]).includes(value);
}

/** Adresse interne dans la langue voulue : /groupe → /en/groupe. Les liens externes et ancres restent tels quels. */
export function localize(href: string, lang: Lang): string {
  if (lang === DEFAULT_LANG || !href.startsWith("/") || href.startsWith("//") || href.startsWith("/api/") || href.startsWith("/assets/")) {
    return href;
  }
  if (href === "/") return `/${lang}`;
  if (href.startsWith("/#")) return `/${lang}${href.slice(1)}`;
  return `/${lang}${href}`;
}

/** Sépare la langue du chemin : /en/groupe → { lang: "en", path: "/groupe" }. */
export function splitLang(pathname: string): { lang: Lang; path: string } {
  const m = pathname.match(/^\/(en|es)(?=\/|$)(.*)$/);
  if (m) return { lang: m[1] as Lang, path: m[2] || "/" };
  return { lang: DEFAULT_LANG, path: pathname || "/" };
}

/** Choisit le texte de la langue : pick({ fr, en, es }, lang). */
export function pick<T>(byLang: Record<Lang, T>, lang: Lang): T {
  return byLang[lang] ?? byLang[DEFAULT_LANG];
}

/** Guillemets selon la langue : « texte » (fr), “text” (en), «texto» (es). */
export function quote(text: string, lang: Lang): string {
  if (lang === "en") return `“${text}”`;
  if (lang === "es") return `«${text}»`;
  return `« ${text} »`;
}
