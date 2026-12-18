/* Photos du site et constructeur de projets d'exemple (sans dépendance au contenu traduit). */
import type { Filiale } from "@/components/icons";
import type { Projet, ProjetType } from "@/lib/content";

/** Photos du site (public/assets/img/site/). */
/** Photos de la visite de terrain à Mondoukou (Grand-Bassam), 27 novembre 2026. */
export const MONDOUKOU_PHOTOS = Array.from({ length: 16 }, (_, i) => `/assets/img/actus/mondoukou/${String(i + 1).padStart(2, "0")}.jpg`);

export const IMG = {
  toursPlateau: "/assets/img/site/tours-plateau.jpg",
  tourF: "/assets/img/site/tour-f.jpg",
  mine: "/assets/img/site/mine.jpg",
  mineFosse: "/assets/img/site/mine-fosse.jpg",
  chantier: "/assets/img/site/chantier-ouvriers.jpg",
  grues: "/assets/img/site/grues.jpg",
  villa: "/assets/img/site/villa.jpg",
  villaModerne: "/assets/img/site/villa-moderne.jpg",
  equipeAerienne: "/assets/img/site/equipe-aerienne.jpg",
  presidenteBureau: "/assets/img/site/presidente-bureau.jpg",
  equipeOrganisation: "/assets/img/site/equipe-organisation.jpg",
  collaboratriceBureau: "/assets/img/site/collaboratrice-bureau.jpg",
  cadreKouable: "/assets/img/site/cadre-kouable.jpg",
  cadreAdje: "/assets/img/site/cadre-adje.jpg",
  cadreKoye: "/assets/img/site/cadre-koye.jpg",
  cadreBeugre: "/assets/img/site/cadre-beugre.jpg",
  cadreKadio: "/assets/img/site/cadre-kadio.jpg",
  cadreAcho: "/assets/img/site/cadre-acho.jpg",
  cadreTechnicien: "/assets/img/site/cadre-technicien-btp.jpg",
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

/** Projet d'exemple (affiché tant que la base est vide). */
export function defaut(
  type: ProjetType,
  n: number,
  filiale: Filiale,
  categorie: string,
  statut: string | null,
  titre: string,
  description: string,
): Projet {
  return {
    id: `defaut-${type}-${n}`,
    type,
    filiale,
    categorie,
    statut,
    titre,
    description,
    lieu: null,
    annee: null,
    imageUrl: null,
  };
}
