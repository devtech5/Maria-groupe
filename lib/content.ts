/*
 * Contenu éditorial du site : coordonnées, menu, pôles d'activité,
 * et données par défaut (affichées tant que la base PostgreSQL est vide ou indisponible).
 *
 * Référence : présentation officielle de Maria GROUP, mise à jour du 8 décembre 2026.
 */
import type { Filiale, IconName } from "@/components/icons";

export const SLOGAN = "Ouvrir les horizons, bâtir avec puissance et détermination";
export const SIGNATURE = "Ensemble, construisons durablement";

export const CONTACT = {
  mobile: "+225 07 04 61 74 74",
  mobileHref: "+2250704617474",
  fixe: "+225 27 22 42 63 98",
  fixeHref: "+2252722426398",
  // L'adresse e-mail s'affiche « hello{at}maria-groupe.com » via le composant <Email />.
  site: "www.maria-groupe.com",
  siege: "Yamoussoukro, quartier Kami CAFOP",
  annexes: "Abidjan, Cocody Angré 7ème tranche",
  address: "Siège : Yamoussoukro, quartier Kami CAFOP · Bureaux annexes : Abidjan, Cocody Angré 7ème tranche",
  hours: "Du lundi au vendredi : 8h00 – 12h00 et 13h00 – 17h00",
};

export const LEGAL = {
  denomination: "Maria GROUP SARL",
  forme: "SARL",
  capital: "10 000 000 FCFA",
  rccm: "CI-TDI-01-2026-B12-00406",
  dirigeante: "Florence KOUAKOU, Présidente Directrice Générale",
  creation: "2017, sous le nom de Mienssa Services",
};

/** Photos du site (public/assets/img/site/). */
export const IMG = {
  toursPlateau: "/assets/img/site/tours-plateau.jpg",
  tourF: "/assets/img/site/tour-f.jpg",
  mine: "/assets/img/site/mine.jpg",
  mineFosse: "/assets/img/site/mine-fosse.jpg",
  chantier: "/assets/img/site/chantier-ouvriers.jpg",
  grues: "/assets/img/site/grues.jpg",
  villa: "/assets/img/site/villa.jpg",
  equipeAerienne: "/assets/img/site/equipe-aerienne.jpg",
  presidenteBureau: "/assets/img/site/presidente-bureau.jpg",
  presidentePortrait: "/assets/img/site/presidente-portrait.jpg",
  presidenteBio: "/assets/img/site/presidente-bio.jpg",
  equipeCostumes: "/assets/img/site/equipe-costumes.jpg",
  equipePolos: "/assets/img/site/equipe-polos.jpg",
  equipePolo: "/assets/img/site/equipe-polo.jpg",
  salleReunion: "/assets/img/site/salle-reunion.jpg",
  reunion: "/assets/img/site/reunion.jpg",
  direction: "/assets/img/site/direction.jpg",
  accueil: "/assets/img/site/accueil.jpg",
};

export type NavLink = { href: string; label: string };
export type NavItem = NavLink | { label: string; children: NavLink[] };

export const NAV: NavItem[] = [
  { href: "/", label: "Accueil" },
  {
    label: "Le groupe",
    children: [
      { href: "/mot-de-la-presidente", label: "Le mot de la Présidente" },
      { href: "/groupe", label: "Qui sommes-nous" },
      { href: "/organisation", label: "Organisation" },
    ],
  },
  {
    label: "Nos pôles",
    children: [
      { href: "/btp", label: "Pôle BTP & Immobilier" },
      { href: "/minier", label: "Pôle minier" },
      { href: "/conception", label: "Conception de projet et recherche de partenaire financier" },
    ],
  },
  { href: "/projets", label: "Projets" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/actualites", label: "Actualités" },
];

/** Libellés des pôles enregistrés en base (colonne `filiale` : btp / gold). */
export const FILIALE_LABEL: Record<Filiale, string> = { btp: "Pôle BTP & Immobilier", gold: "Pôle minier" };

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
};

export const POLES: Pole[] = [
  {
    key: "btp",
    href: "/btp",
    num: "01",
    name: "Pôle BTP & Immobilier",
    sub: "Bâtiment, travaux publics et agence immobilière",
    text: "Bâtiment, construction, travaux publics, aménagement et infrastructures, ainsi qu'une agence immobilière pour la location, la vente et la gestion de biens.",
    points: ["Bâtiment et construction", "Travaux publics, aménagement et infrastructures", "Agence immobilière : location, vente et gestion"],
    tags: ["Bâtiment", "Travaux publics", "Aménagement", "Immobilier"],
    icon: "building",
    image: IMG.chantier,
    imagePos: "50% 35%",
  },
  {
    key: "minier",
    href: "/minier",
    num: "02",
    name: "Pôle minier",
    sub: "Exploitation minière, permis et opportunités",
    text: "Un engagement dans le secteur minier avec prudence et méthode : des projets bien préparés, structurés et fiables, dans le respect des règles techniques, environnementales et de sécurité.",
    points: ["Exploitation minière structurée et sécurisée", "Identification de permis et d'opportunités", "Partenariats dans le respect du cadre légal"],
    tags: ["Exploitation", "Permis", "Opportunités", "Partenariats"],
    icon: "pickaxe",
    image: IMG.mineFosse,
    imagePos: "55% 60%",
  },
  {
    key: "conception",
    href: "/conception",
    num: "03",
    name: "Conception de projet et recherche de partenaire financier",
    sub: "Investisseurs, bailleurs et financements",
    text: "Nous concevons des projets solides, préparons les dossiers techniques et financiers et les présentons aux investisseurs et bailleurs, pour relier investisseurs internationaux et pays d'Afrique.",
    points: ["Conception de projets solides", "Dossiers techniques et financiers", "Mise en relation avec investisseurs et bailleurs"],
    tags: ["Dossiers", "Financements", "Investisseurs", "Bailleurs"],
    icon: "briefcase",
    image: IMG.salleReunion,
    imagePos: "50% 45%",
  },
];

/** Mot de bienvenue de la Présidente (texte du dossier de présentation). */
export const MOT_PRESIDENTE = {
  nom: "Florence KOUAKOU",
  titre: "Présidente Directrice Générale, Maria GROUP",
  photo: IMG.presidentePortrait,
  photoPos: "50% 22%",
  bioPhoto: IMG.presidenteBio,
  bioPhotoPos: "50% 20%",
  salutation: "Chers partenaires, chers clients,",
  intro:
    "Créée en 2017 sous le nom de Mienssa Services et aujourd'hui devenue Maria GROUP, notre entreprise est née d'une volonté d'entreprendre, de bâtir une structure solide, de développer des activités capables de créer de la valeur, de générer des opportunités et de contribuer au développement de notre beau pays, la Côte d'Ivoire.",
  axesIntro: "Ses principales activités s'articulent autour de trois (03) grands axes majeurs, à savoir :",
  axes: [
    "le pôle BTP & Immobilier, dédié au bâtiment, aux travaux publics et à l'immobilier ;",
    "le pôle minier, dédié au secteur minier ;",
    "la conception de projet et la recherche de partenaires financiers.",
  ],
  suite: [
    "Pour réussir, nous misons sur le professionnalisme, la responsabilité, la transparence, la rigueur et des résultats concrets. Chaque chantier, chaque projet minier et chaque dossier de financement est conduit avec sérieux et dans le respect des règles.",
    "Nous avançons étape par étape, ensemble, guidés par nos valeurs.",
  ],
  citation: "Maria GROUP, c'est notre vision, notre engagement et notre ambition commune.",
  engagements: [
    "Donner une orientation claire au groupe",
    "Créer les conditions de son développement",
    "Accompagner chacun dans ses missions",
    "Avancer étape par étape, ensemble",
  ],
};

export const PRINCIPES = ["Professionnalisme", "Responsabilité", "Transparence", "Rigueur", "Résultats concrets"];

export const VALEURS: [string, string][] = [
  ["Respect", "Des personnes, de la hiérarchie, des clients et des partenaires."],
  ["Discipline", "Consignes, horaires, procédures et engagements tenus."],
  ["Honnêteté", "Sincérité et intégrité pour gagner la confiance."],
  ["Responsabilité", "Assumer ses missions et prendre des initiatives."],
  ["Professionnalisme", "Compétence, sérieux, ponctualité et travail bien fait."],
  ["Esprit d'équipe", "Collaborer, se soutenir et avancer ensemble."],
  ["Crainte de Dieu", "Humilité, sagesse, justice et respect du prochain."],
];

export const DEMARCHE: [IconName, string, string][] = [
  ["flag", "Notre origine", "Une volonté d'entreprendre et de bâtir des activités qui créent de la valeur et des opportunités."],
  ["target", "Notre démarche", "Porter une vision, prendre des initiatives, saisir les opportunités et travailler ensemble."],
  ["award", "Notre ambition", "Un groupe organisé, dynamique et professionnel, présent dans plusieurs secteurs et porté par des valeurs fortes."],
];

/**
 * Vidéo d'arrière-plan de l'ouverture (page d'accueil). Laisser à null pour garder le montage photo.
 * Exemple : { src: "/assets/video/maria-group.mp4", poster: IMG.toursPlateau }
 */
export const HERO_VIDEO: { src: string; poster: string } | null = null;

/* ---- Actualités (page /actualites) ---- */

export type Actualite = { date: string; dateLabel: string; categorie: string; titre: string; resume: string; image: string; imagePos?: string };

/** Ajouter une actualité : une entrée de plus en tête de liste (la plus récente d'abord). */
export const ACTUALITES: Actualite[] = [
  {
    date: "2026-12",
    dateLabel: "Décembre 2026",
    categorie: "Pôle BTP & Immobilier",
    titre: "Visite de terrain à Mondoukou, Grand-Bassam",
    resume:
      "Nos équipes se sont rendues à Mondoukou, à Grand-Bassam, pour une visite de repérage en vue d'un futur chantier : étude du site, des accès et des conditions de réalisation.",
    image: IMG.grues,
    imagePos: "50% 50%",
  },
  {
    date: "2026-12",
    dateLabel: "Décembre 2026",
    categorie: "Pôle BTP & Immobilier",
    titre: "Visite du site d'un promoteur immobilier à Yamoussoukro",
    resume:
      "À Yamoussoukro, siège du groupe, Maria GROUP a visité le site d'un promoteur immobilier, une étape pour développer de nouveaux projets avec nos partenaires.",
    image: IMG.villa,
    imagePos: "50% 55%",
  },
];

/* ---- Organisation : équipe de direction (page /organisation) ---- */

export type Membre = {
  nom: string;
  poste: string;
  departement: string;
  initiales: string;
  photo?: string;
  photoPos?: string;
  bio: string[];
};

/** Pour ajouter un membre : une entrée de plus ici (photo facultative, les initiales s'affichent sinon). */
export const DIRECTION: Membre[] = [
  {
    nom: "Florence KOUAKOU",
    poste: "Présidente Directrice Générale",
    departement: "Direction générale",
    initiales: "FK",
    photo: IMG.presidenteBio,
    photoPos: "50% 18%",
    bio: [
      "Fondatrice de Maria GROUP, Florence KOUAKOU a créé l'entreprise en 2017 sous le nom de Mienssa Services, avec la volonté de bâtir une structure solide, capable de créer de la valeur et des opportunités.",
      "Présidente Directrice Générale, elle fixe l'orientation du groupe et conduit le développement de ses trois pôles : le Pôle BTP & Immobilier, le Pôle minier, et la Conception de projet et recherche de partenaire financier.",
      "Son ambition : faire de Maria GROUP une entreprise crédible, bien organisée, performante et durable, guidée par des valeurs fortes partagées par chacun.",
    ],
  },
  {
    nom: "Michael KADIO",
    poste: "Responsable Informatique et Communication",
    departement: "Informatique et Communication",
    initiales: "MK",
    bio: [
      "Michael KADIO est Responsable Informatique et Communication de Maria GROUP depuis novembre 2026.",
      "Il pilote les outils numériques du groupe, son site internet et ses supports de communication, et veille à la cohérence de son identité visuelle auprès des clients et des partenaires.",
    ],
  },
];

/** Services rattachés directement à la Direction générale (organigramme). */
export const SERVICES_DIRECTION = ["Informatique et Communication"];

export const EQUIPE: { src: string; alt: string; pos?: string }[] = [
  { src: IMG.equipePolos, alt: "L'équipe de Maria GROUP en polos aux couleurs du groupe", pos: "50% 40%" },
  { src: IMG.equipeCostumes, alt: "L'équipe de Maria GROUP devant ses bureaux", pos: "50% 30%" },
  { src: IMG.salleReunion, alt: "Réunion de l'équipe en salle de conférence" },
  { src: IMG.direction, alt: "La direction de Maria GROUP dans son bureau", pos: "50% 35%" },
  { src: IMG.accueil, alt: "L'accueil de Maria GROUP", pos: "50% 30%" },
  { src: IMG.reunion, alt: "Réunion de travail", pos: "55% 40%" },
  { src: IMG.equipePolo, alt: "Deux collaborateurs au travail" },
  { src: IMG.equipeAerienne, alt: "L'équipe réunie devant les bureaux, vue du ciel" },
];

/* ---- Données dynamiques (types partagés avec lib/data.ts) ---- */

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

export type ChiffreCle = { valeur: number; suffixe: string; libelle: string };

function defaut(
  type: ProjetType,
  n: number,
  filiale: Filiale,
  categorie: string,
  statut: string | null,
  titre: string,
  description: string
): Projet {
  return { id: `defaut-${type}-${n}`, type, filiale, categorie, statut, titre, description, lieu: null, annee: null, imageUrl: null };
}

/** Exemples génériques, remplacés dès que la table `projets` contient des lignes publiées. */
export const DEFAULT_PROJETS: Projet[] = [
  defaut("projet", 1, "btp", "Bâtiment", "En cours", "Ensemble résidentiel", "Construction de logements avec voiries et réseaux divers."),
  defaut("projet", 2, "btp", "Immobilier", "En cours", "Programme immobilier", "Commercialisation, location et gestion de logements."),
  defaut("projet", 3, "btp", "Travaux publics", "En préparation", "Aménagement et infrastructures", "Études d'exécution et préparation du chantier."),
  defaut("projet", 4, "gold", "Permis", "En cours", "Identification de permis miniers", "Étude de permis et recherche de partenaires, dans le cadre légal."),
  defaut("projet", 5, "gold", "Exploitation", "En préparation", "Projet d'exploitation minière", "Préparation technique, environnementale et économique du projet."),
  defaut("projet", 6, "gold", "Partenariats", "En cours", "Mise en relation de partenaires", "Rapprochement d'opérateurs et de partenaires fiables."),
];

export const DEFAULT_REALISATIONS: Projet[] = [
  defaut("realisation", 1, "btp", "Bâtiment", null, "Immeuble de bureaux", "Gros œuvre, second œuvre et corps d'état techniques."),
  defaut("realisation", 2, "btp", "Travaux publics", null, "Aménagement de voirie urbaine", "Terrassement, chaussée, assainissement et éclairage."),
  defaut("realisation", 3, "btp", "Immobilier", null, "Résidence haut de gamme", "Construction et mise en location de logements."),
  defaut("realisation", 4, "gold", "Études", null, "Étude de site minier", "Reconnaissance de terrain et étude préalable du projet."),
  defaut("realisation", 5, "gold", "Exploitation", null, "Travaux de découverture", "Décapage, terrassement de masse et pistes d'accès."),
  defaut("realisation", 6, "gold", "Infrastructures", null, "Plateformes et pistes minières", "Aménagement des zones d'exploitation et de stockage."),
];

/** Valeurs par défaut, remplacées dès que la table `chiffres_cles` contient des lignes publiées. */
export const DEFAULT_CHIFFRES: ChiffreCle[] = [
  { valeur: 2017, suffixe: "", libelle: "Année de création" },
  { valeur: 3, suffixe: "", libelle: "Pôles d'activité" },
  { valeur: 7, suffixe: "", libelle: "Valeurs fondamentales" },
  { valeur: 2, suffixe: "", libelle: "Implantations : Yamoussoukro et Abidjan" },
];
