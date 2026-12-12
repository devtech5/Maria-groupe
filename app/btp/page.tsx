import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const META: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: "Pôle BTP & Immobilier",
    description:
      "Pôle BTP & Immobilier de Maria GROUP : bâtiment et travaux publics, VRD (voirie et réseaux divers), promotion immobilière, lotissement et agence immobilière (location, vente, gestion).",
  },
  en: {
    title: "Construction & Real Estate",
    description:
      "Maria GROUP's Construction & Real Estate division: building and public works, road and utility networks (VRD), property development, land subdivision and a real estate agency (rental, sales, management).",
  },
  es: {
    title: "Construcción e Inmobiliaria",
    description:
      "Polo de Construcción e Inmobiliaria de Maria GROUP: edificación y obras públicas, VRD (vías y redes diversas), promoción inmobiliaria, parcelación y agencia inmobiliaria (alquiler, venta, gestión).",
  },
};

export async function generateMetadata() {
  return META[await getLang()];
}

const BASE = { key: "btp", dbKey: "btp", heroImage: IMG.grues, heroPos: "50% 35%" } as const;

const BTP: Record<Lang, PoleContent> = {
  fr: {
    ...BASE,
    eyebrow: "Pôle 01",
    title: "Pôle BTP & Immobilier",
    lead: "Bâtiment et travaux publics, VRD, promotion immobilière et lotissement, et une agence immobilière pour la location, la vente et la gestion de biens.",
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
      { icon: "building", title: "Bâtiment et travaux publics", text: "Logements, bureaux, bâtiments et ouvrages pour les clients publics et privés.", bullets: ["Gros œuvre", "Second œuvre", "Travaux publics"] },
      { icon: "road", title: "VRD (voirie et réseaux divers)", text: "Voiries, réseaux et viabilisation des sites.", bullets: ["Voirie", "Assainissement", "Réseaux divers"] },
      { icon: "crane", title: "Promotion immobilière", text: "Programmes immobiliers et lotissements, de l'étude à la livraison.", bullets: ["Programmes immobiliers", "Lotissement", "Viabilisation"] },
      { icon: "warehouse", title: "Agence immobilière", text: "Votre projet immobilier, entre de bonnes mains.", bullets: ["Location", "Vente", "Gestion"] },
    ],
    ctaTitle: "Votre projet de construction ou immobilier commence ici",
    ctaText: "Bâtiment, travaux publics, VRD, promotion immobilière, location, vente ou gestion : présentez-nous votre projet.",
  },
  en: {
    ...BASE,
    eyebrow: "Division 01",
    title: "Construction & Real Estate",
    lead: "Building and public works, road and utility networks, property development and land subdivision, plus a real estate agency for property rental, sales and management.",
    introTitle: "Trust is earned through serious work",
    intro:
      "Our Construction & Real Estate division designs and delivers solid, lasting structures for public and private clients in Côte d'Ivoire and across Africa.",
    intro2:
      "Well-organised sites, deadlines met and quality workmanship: we aim for a reputation built on competence, rigour and client satisfaction.",
    checks: [
      ["Site organisation", "rigorous planning and regular follow-up."],
      ["Deadlines met", "commitments kept, from kick-off to handover."],
      ["Quality workmanship", "checks at every stage."],
    ],
    photos: [
      [IMG.chantier, "Site managers on an earthworks site", "50% 35%"],
      [IMG.villa, "High-end residence", "60% 50%"],
    ],
    services: [
      { icon: "building", title: "Building and public works", text: "Housing, offices, buildings and structures for public and private clients.", bullets: ["Structural works", "Finishing works", "Public works"] },
      { icon: "road", title: "Road and utility networks (VRD)", text: "Roads, networks and site servicing.", bullets: ["Roads", "Sanitation", "Utility networks"] },
      { icon: "crane", title: "Property development", text: "Property programmes and land subdivisions, from study to handover.", bullets: ["Property programmes", "Land subdivision", "Site servicing"] },
      { icon: "warehouse", title: "Real estate agency", text: "Your property project, in good hands.", bullets: ["Rental", "Sales", "Management"] },
    ],
    ctaTitle: "Your construction or real estate project starts here",
    ctaText: "Building, public works, utility networks, property development, rental, sales or management: tell us about your project.",
  },
  es: {
    ...BASE,
    eyebrow: "Polo 01",
    title: "Construcción e Inmobiliaria",
    lead: "Edificación y obras públicas, VRD, promoción inmobiliaria y parcelación, y una agencia inmobiliaria para el alquiler, la venta y la gestión de inmuebles.",
    introTitle: "La confianza se gana con un trabajo serio",
    intro:
      "Nuestro polo de Construcción e Inmobiliaria diseña y ejecuta obras sólidas y duraderas para clientes públicos y privados, en Costa de Marfil y en África.",
    intro2:
      "Buena organización de las obras, cumplimiento de plazos y calidad de ejecución: buscamos una reputación basada en la competencia, el rigor y la satisfacción de los clientes.",
    checks: [
      ["Organización de las obras", "una planificación rigurosa y un seguimiento regular."],
      ["Cumplimiento de plazos", "compromisos cumplidos, del inicio a la entrega."],
      ["Calidad de las obras", "controles en cada etapa."],
    ],
    photos: [
      [IMG.chantier, "Jefes de obra en un movimiento de tierras", "50% 35%"],
      [IMG.villa, "Residencia de alta gama", "60% 50%"],
    ],
    services: [
      { icon: "building", title: "Edificación y obras públicas", text: "Viviendas, oficinas, edificios y obras para clientes públicos y privados.", bullets: ["Obra gruesa", "Acabados", "Obras públicas"] },
      { icon: "road", title: "VRD (vías y redes diversas)", text: "Vías, redes y urbanización de terrenos.", bullets: ["Vías", "Saneamiento", "Redes diversas"] },
      { icon: "crane", title: "Promoción inmobiliaria", text: "Programas inmobiliarios y parcelaciones, del estudio a la entrega.", bullets: ["Programas inmobiliarios", "Parcelación", "Urbanización"] },
      { icon: "warehouse", title: "Agencia inmobiliaria", text: "Su proyecto inmobiliario, en buenas manos.", bullets: ["Alquiler", "Venta", "Gestión"] },
    ],
    ctaTitle: "Su proyecto de construcción o inmobiliario empieza aquí",
    ctaText: "Edificación, obras públicas, VRD, promoción inmobiliaria, alquiler, venta o gestión: preséntenos su proyecto.",
  },
};

export default function BtpPage() {
  return <PolePage byLang={BTP} />;
}
