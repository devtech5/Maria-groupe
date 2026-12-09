import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const META: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: "Pôle BTP & Immobilier",
    description:
      "Pôle BTP & Immobilier de Maria GROUP : bâtiment, construction, travaux publics, aménagement et infrastructures, agence immobilière (location, vente, gestion).",
  },
  en: {
    title: "Construction & Real Estate",
    description:
      "Maria GROUP's Construction & Real Estate division: building, construction, public works, site development and infrastructure, and a real estate agency (rental, sales, management).",
  },
  es: {
    title: "Construcción e Inmobiliaria",
    description:
      "Polo de Construcción e Inmobiliaria de Maria GROUP: edificación, construcción, obras públicas, urbanización e infraestructuras, y agencia inmobiliaria (alquiler, venta, gestión).",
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
    lead: "Bâtiment, construction, travaux publics, aménagement et infrastructures, et une agence immobilière pour la location, la vente et la gestion de biens.",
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
  },
  en: {
    ...BASE,
    eyebrow: "Division 01",
    title: "Construction & Real Estate",
    lead: "Building, construction, public works, site development and infrastructure, plus a real estate agency for property rental, sales and management.",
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
      { icon: "building", title: "Building and construction", text: "Housing, offices, buildings and facilities.", bullets: ["Structural works", "Finishing works", "Turnkey"] },
      { icon: "road", title: "Public works", text: "Roads, networks and structures for local authorities and businesses.", bullets: ["Earthworks", "Roads", "Sanitation"] },
      { icon: "crane", title: "Site development and infrastructure", text: "Site development and infrastructure delivery.", bullets: ["Land development", "Infrastructure", "Servicing"] },
      { icon: "warehouse", title: "Real estate agency", text: "Your property project, in good hands.", bullets: ["Rental", "Sales", "Management"] },
    ],
    ctaTitle: "Your construction or real estate project starts here",
    ctaText: "Building, public works, site development, rental, sales or management: tell us about your project.",
  },
  es: {
    ...BASE,
    eyebrow: "Polo 01",
    title: "Construcción e Inmobiliaria",
    lead: "Edificación, construcción, obras públicas, urbanización e infraestructuras, y una agencia inmobiliaria para el alquiler, la venta y la gestión de inmuebles.",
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
      { icon: "building", title: "Edificación y construcción", text: "Viviendas, oficinas, edificios y equipamientos.", bullets: ["Obra gruesa", "Acabados", "Llave en mano"] },
      { icon: "road", title: "Obras públicas", text: "Vías, redes y obras para administraciones y empresas.", bullets: ["Movimiento de tierras", "Vías", "Saneamiento"] },
      { icon: "crane", title: "Urbanización e infraestructuras", text: "Acondicionamiento de terrenos y ejecución de infraestructuras.", bullets: ["Acondicionamiento de terrenos", "Infraestructuras", "Urbanización"] },
      { icon: "warehouse", title: "Agencia inmobiliaria", text: "Su proyecto inmobiliario, en buenas manos.", bullets: ["Alquiler", "Venta", "Gestión"] },
    ],
    ctaTitle: "Su proyecto de construcción o inmobiliario empieza aquí",
    ctaText: "Edificación, obras públicas, urbanización, alquiler, venta o gestión: preséntenos su proyecto.",
  },
};

export default function BtpPage() {
  return <PolePage byLang={BTP} />;
}
