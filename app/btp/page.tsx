import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";

export const metadata = {
  title: "Pôle BTP & Immobilier",
  description:
    "Pôle BTP & Immobilier de Maria GROUP : bâtiment, construction, travaux publics, aménagement et infrastructures, agence immobilière (location, vente, gestion).",
};

const BTP: PoleContent = {
  key: "btp",
  dbKey: "btp",
  eyebrow: "Pôle 01",
  title: "Pôle BTP & Immobilier",
  lead: "Bâtiment, construction, travaux publics, aménagement et infrastructures, et une agence immobilière pour la location, la vente et la gestion de biens.",
  heroImage: IMG.grues,
  heroPos: "50% 35%",
  introTitle: "La confiance se gagne par le sérieux du travail",
  intro:
    "Notre pôle BTP & Immobilier conçoit et réalise des ouvrages solides et durables, pour des clients publics comme privés, en Côte d'Ivoire et en Afrique.",
  intro2:
    "Bonne organisation des chantiers, respect des délais et qualité des ouvrages : notre objectif est une réputation fondée sur la compétence, la rigueur et la satisfaction des clients.",
  checks: [
    ["Organisation des chantiers", "une planification rigoureuse et un suivi régulier."],
    ["Respect des délais", "des engagements tenus, du lancement à la livraison."],
    ["Qualité des ouvrages", "des contrôles à chaque étape."],
  ],
  photos: [
    [IMG.chantier, "Chefs de chantier sur un terrassement", "50% 35%"],
    [IMG.villa, "Résidence haut de gamme", "60% 50%"],
  ],
  services: [
    { icon: "building", title: "Bâtiment et construction", text: "Logements, bureaux, bâtiments et équipements.", bullets: ["Gros œuvre", "Second œuvre", "Clé en main"] },
    { icon: "road", title: "Travaux publics", text: "Voiries, réseaux et ouvrages pour les collectivités et les entreprises.", bullets: ["Terrassement", "Voiries", "Assainissement"] },
    { icon: "crane", title: "Aménagement et infrastructures", text: "Aménagement de sites et réalisation d'infrastructures.", bullets: ["Aménagement de terrains", "Infrastructures", "Viabilisation"] },
    { icon: "warehouse", title: "Agence immobilière", text: "Votre projet immobilier, entre de bonnes mains.", bullets: ["Location", "Vente", "Gestion"] },
  ],
  ctaTitle: "Votre projet de construction ou immobilier commence ici",
  ctaText: "Bâtiment, travaux publics, aménagement, location, vente ou gestion : présentez-nous votre projet.",
};

export default function BtpPage() {
  return <PolePage c={BTP} />;
}
