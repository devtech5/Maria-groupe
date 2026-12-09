import { headers } from "next/headers";
import { DEFAULT_LANG, isLang, type Lang } from "@/lib/i18n";

/** Langue de la requête en cours (posée par proxy.ts dans l'en-tête x-lang). */
export async function getLang(): Promise<Lang> {
  const value = (await headers()).get("x-lang");
  return isLang(value) ? value : DEFAULT_LANG;
}

/** Chemin de la page sans préfixe de langue (posé par proxy.ts), pour les liens hreflang. */
export async function getPath(): Promise<string> {
  return (await headers()).get("x-path") ?? "/";
}
