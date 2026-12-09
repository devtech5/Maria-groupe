import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const META: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: "Conception de projet et recherche de partenaire financier",
    description:
      "Maria GROUP conçoit des projets solides, prépare les dossiers techniques et financiers et recherche partenaires financiers et investisseurs, entre investisseurs internationaux et pays d'Afrique.",
  },
  en: {
    title: "Project design and financial partner sourcing",
    description:
      "Maria GROUP designs solid projects, prepares technical and financial files and seeks financial partners and investors, linking international investors and African countries.",
  },
  es: {
    title: "Diseño de proyectos y búsqueda de socios financieros",
    description:
      "Maria GROUP diseña proyectos sólidos, prepara los expedientes técnicos y financieros y busca socios financieros e inversores, entre inversores internacionales y países de África.",
  },
};

export async function generateMetadata() {
  return META[await getLang()];
}

const BASE = { key: "conception", heroImage: IMG.salleReunion, heroPos: "50% 45%" } as const;

const CONCEPTION: Record<Lang, PoleContent> = {
  fr: {
    ...BASE,
    eyebrow: "Pôle 03",
    title: "Conception de projet et recherche de partenaire financier",
    lead: "Concevoir des projets solides, identifier les financements adaptés et relier investisseurs internationaux et pays d'Afrique.",
    introTitle: "Des projets crédibles, présentés aux bons partenaires",
    intro:
      "Nous concevons des projets solides, préparons les dossiers techniques et financiers et les présentons aux investisseurs et bailleurs.",
    intro2:
      "Notre rôle : tisser des relations durables entre porteurs de projets, investisseurs internationaux et pays d'Afrique.",
    checks: [
      ["Objectifs précis", "un projet clair et mesurable."],
      ["Budget cohérent", "des dossiers techniques et financiers complets."],
      ["Rentabilité établie", "des chiffres solides pour convaincre."],
    ],
    photos: [
      [IMG.reunion, "Réunion de travail de l'équipe", "55% 40%"],
      [IMG.direction, "La direction de Maria GROUP", "50% 35%"],
    ],
    services: [
      { icon: "ruler", title: "Conception de projets", text: "Des projets solides, structurés et réalistes.", bullets: ["Étude du projet", "Objectifs", "Planification"] },
      { icon: "clipboard", title: "Dossiers techniques et financiers", text: "Des dossiers complets, prêts à être présentés.", bullets: ["Dossier technique", "Plan de financement", "Rentabilité"] },
      { icon: "coins", title: "Recherche de financements", text: "Identifier les financements adaptés à chaque projet.", bullets: ["Partenaires financiers", "Investisseurs", "Bailleurs"] },
      { icon: "globe", title: "Relations internationales", text: "Relier investisseurs internationaux et pays d'Afrique.", bullets: ["Présentation aux investisseurs", "Mises en relation", "Relations durables"] },
    ],
    quote: "Un projet crédible, c'est des objectifs précis, un budget cohérent et une rentabilité clairement établie.",
    ctaTitle: "Vous portez un projet ou souhaitez investir ?",
    ctaText: "Porteurs de projets, investisseurs ou bailleurs : parlons de vos objectifs.",
  },
  en: {
    ...BASE,
    eyebrow: "Division 03",
    title: "Project design and financial partner sourcing",
    lead: "Designing solid projects, finding the right financing and connecting international investors with African countries.",
    introTitle: "Credible projects, presented to the right partners",
    intro:
      "We design solid projects, prepare the technical and financial files and present them to investors and funders.",
    intro2:
      "Our role: building lasting relationships between project owners, international investors and African countries.",
    checks: [
      ["Clear objectives", "a clear, measurable project."],
      ["Consistent budget", "complete technical and financial files."],
      ["Proven profitability", "solid figures that convince."],
    ],
    photos: [
      [IMG.reunion, "Team working meeting", "55% 40%"],
      [IMG.direction, "Maria GROUP management", "50% 35%"],
    ],
    services: [
      { icon: "ruler", title: "Project design", text: "Solid, structured and realistic projects.", bullets: ["Project study", "Objectives", "Planning"] },
      { icon: "clipboard", title: "Technical and financial files", text: "Complete files, ready to present.", bullets: ["Technical file", "Financing plan", "Profitability"] },
      { icon: "coins", title: "Financing search", text: "Finding the right financing for each project.", bullets: ["Financial partners", "Investors", "Funders"] },
      { icon: "globe", title: "International relations", text: "Connecting international investors with African countries.", bullets: ["Investor presentations", "Introductions", "Lasting relationships"] },
    ],
    quote: "A credible project means clear objectives, a consistent budget and clearly established profitability.",
    ctaTitle: "Do you have a project or want to invest?",
    ctaText: "Project owners, investors or funders: let's talk about your objectives.",
  },
  es: {
    ...BASE,
    eyebrow: "Polo 03",
    title: "Diseño de proyectos y búsqueda de socios financieros",
    lead: "Diseñar proyectos sólidos, identificar la financiación adecuada y conectar a inversores internacionales con países de África.",
    introTitle: "Proyectos creíbles, presentados a los socios adecuados",
    intro:
      "Diseñamos proyectos sólidos, preparamos los expedientes técnicos y financieros y los presentamos a inversores y financiadores.",
    intro2:
      "Nuestro papel: tejer relaciones duraderas entre promotores de proyectos, inversores internacionales y países de África.",
    checks: [
      ["Objetivos precisos", "un proyecto claro y medible."],
      ["Presupuesto coherente", "expedientes técnicos y financieros completos."],
      ["Rentabilidad demostrada", "cifras sólidas para convencer."],
    ],
    photos: [
      [IMG.reunion, "Reunión de trabajo del equipo", "55% 40%"],
      [IMG.direction, "La dirección de Maria GROUP", "50% 35%"],
    ],
    services: [
      { icon: "ruler", title: "Diseño de proyectos", text: "Proyectos sólidos, estructurados y realistas.", bullets: ["Estudio del proyecto", "Objetivos", "Planificación"] },
      { icon: "clipboard", title: "Expedientes técnicos y financieros", text: "Expedientes completos, listos para presentar.", bullets: ["Expediente técnico", "Plan de financiación", "Rentabilidad"] },
      { icon: "coins", title: "Búsqueda de financiación", text: "Identificar la financiación adecuada para cada proyecto.", bullets: ["Socios financieros", "Inversores", "Financiadores"] },
      { icon: "globe", title: "Relaciones internacionales", text: "Conectar a inversores internacionales con países de África.", bullets: ["Presentación a inversores", "Puesta en contacto", "Relaciones duraderas"] },
    ],
    quote: "Un proyecto creíble significa objetivos precisos, un presupuesto coherente y una rentabilidad claramente establecida.",
    ctaTitle: "¿Tiene un proyecto o desea invertir?",
    ctaText: "Promotores de proyectos, inversores o financiadores: hablemos de sus objetivos.",
  },
};

export default function ConceptionPage() {
  return <PolePage byLang={CONCEPTION} />;
}
