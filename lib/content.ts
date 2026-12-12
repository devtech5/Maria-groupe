/*
 * Contenu du site.
 * - Ici : ce qui ne dépend pas de la langue (téléphones, identifiants légaux, photos) et les types.
 * - lib/i18n/content/{fr,en,es}.ts : textes de chaque langue ; getContent(lang) choisit le bon.
 *
 * Référence : présentation officielle de Maria GROUP, mise à jour du 8 décembre 2026.
 */
import type { Filiale, IconName } from "@/components/icons";
import type { Lang } from "@/lib/i18n";
import { content as en } from "@/lib/i18n/content/en";
import { content as es } from "@/lib/i18n/content/es";
import { content as fr } from "@/lib/i18n/content/fr";

export const CONTACT = {
  mobile: "+225 07 04 61 74 74",
  mobileHref: "+2250704617474",
  fixe: "+225 27 22 42 63 98",
  fixeHref: "+2252722426398",
  // L'adresse e-mail s'affiche « hello{at}maria-groupe.com » via le composant <Email />.
  site: "www.maria-groupe.com",
};

export type SocialKey = "linkedin" | "x" | "facebook" | "instagram";

/**
 * Réseaux sociaux du groupe (pied de page et page Contact).
 * Renseigner l'adresse complète de chaque page ; une icône sans adresse n'est pas affichée.
 */
export const SOCIAL: { key: SocialKey; label: string; href: string }[] = [
  { key: "linkedin", label: "LinkedIn", href: "" },
  { key: "x", label: "X", href: "" },
  { key: "facebook", label: "Facebook", href: "" },
  { key: "instagram", label: "Instagram", href: "" },
];

export const LEGAL = {
  denomination: "Maria GROUP SARL",
  forme: "SARL",
  capital: "10 000 000 FCFA",
  rccm: "CI-TDI-01-2026-B12-00406",
};

export { IMG, defaut } from "@/lib/assets";

export type NavLink = { href: string; label: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export type PoleKey = "btp" | "minier" | "conception";

export type Pole = {
  key: PoleKey;
  href: string;
  num: string;
  name: string;
  sub: string;
  text: string;
  points: string[];
  tags: string[];
  icon: IconName;
  image: string;
  imagePos?: string;
  /** Photos de l'événement, affichées en galerie sous l'article. */
  galerie?: string[];
  /** Corps de l'article (le résumé sert d'introduction). */
  contenu?: ArticleSection[];
};

export type ArticleSection = { titre?: string; paragraphes: string[] };

export type Actualite = {
  /** Adresse de l'article : /actualites/<slug> (identique dans les trois langues). */
  slug: string;
  date: string;
  dateLabel: string;
  categorie: string;
  titre: string;
  resume: string;
  image: string;
  imagePos?: string;
  /** Photos de l'événement, affichées en galerie sous l'article. */
  galerie?: string[];
  /** Corps de l'article (le résumé sert d'introduction). */
  contenu?: ArticleSection[];
};

export type Membre = {
  nom: string;
  poste: string;
  departement: string;
  initiales: string;
  photo?: string;
  photoPos?: string;
  /** Pictogramme affiché à la place de la photo ou des initiales (poste sans nom publié). */
  icon?: IconName;
  bio: string[];
};

export type ProjetType = "projet" | "realisation";

export type Projet = {
  id: string;
  type: ProjetType;
  filiale: Filiale;
  categorie: string;
  statut: string | null;
  titre: string;
  description: string;
  lieu: string | null;
  annee: number | null;
  imageUrl: string | null;
};

/** Chiffre clé : `prefixe` (ex. « + ») s'affiche avant la valeur ; les valeurs < 10 s'écrivent sur deux chiffres (« 09 »). */
export type ChiffreCle = { valeur: number; suffixe: string; libelle: string; prefixe?: string };

/** Texte du mot de la Présidente. */
export type MotPresidente = {
  nom: string;
  titre: string;
  photo: string;
  photoPos: string;
  bioPhoto: string;
  bioPhotoPos: string;
  intro: string;
  axesIntro: string;
  axes: string[];
  suite: string[];
  citation: string;
  engagements: string[];
};

/** Tout le contenu éditorial qui change selon la langue (voir lib/i18n/content/). */
export type LocalContent = {
  SLOGAN: string;
  SIGNATURE: string;
  ADDRESS: { siege: string; annexes: string; hours: string };
  LEGAL_TEXT: { dirigeante: string; creation: string };
  NAV: NavItem[];
  FILIALE_LABEL: Record<Filiale, string>;
  POLES: Pole[];
  MOT_PRESIDENTE: MotPresidente;
  PRINCIPES: string[];
  VALEURS: [string, string][];
  DEMARCHE: [IconName, string, string][];
  ACTUALITES: Actualite[];
  DIRECTION: Membre[];
  /** Cadres présentés sur la page Organisation. */
  CADRES: Membre[];
  SERVICES_DIRECTION: string[];
  EQUIPE: { src: string; alt: string; pos?: string }[];
  DEFAULT_PROJETS: Projet[];
  DEFAULT_REALISATIONS: Projet[];
  DEFAULT_CHIFFRES: ChiffreCle[];
};

/**
 * Vidéo d'arrière-plan de l'ouverture (page d'accueil). Laisser à null pour garder le montage photo.
 * Exemple : { src: "/assets/video/maria-group.mp4", poster: IMG.toursPlateau }
 */
export const HERO_VIDEO: { src: string; poster: string } | null = null;

const BY_LANG: Record<Lang, LocalContent> = { fr, en, es };

/** Contenu éditorial dans la langue demandée. */
export function getContent(lang: Lang): LocalContent {
  return BY_LANG[lang] ?? fr;
}
