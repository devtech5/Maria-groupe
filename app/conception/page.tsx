import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const META: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: "Conception de projet multisectoriel",
    description:
      "Maria GROUP conçoit des projets durables dans plusieurs secteurs, en assure la gestion stratégique et financière et réunit constructeurs, partenaires financiers et promoteurs, entre investisseurs internationaux et pays d'Afrique.",
  },
  en: {
    title: "Multisector project design",
    description:
      "Maria GROUP designs sustainable projects across several sectors, provides their strategic and financial management and brings together builders, financial partners and developers, linking international investors and African countries.",
  },
  es: {
    title: "Diseño de proyectos multisectoriales",
    description:
      "Maria GROUP diseña proyectos sostenibles en varios sectores, asegura su gestión estratégica y financiera y reúne a constructores, socios financieros y promotores, entre inversores internacionales y países de África.",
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
    title: "Conception de projet multisectoriel",
    lead: "Concevoir des projets durables dans plusieurs secteurs, en assurer la gestion stratégique et financière et réunir constructeurs, financiers et promoteurs, entre investisseurs internationaux et pays d'Afrique.",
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
      { icon: "ruler", title: "Conception de projets durables", text: "Des projets solides, structurés et durables.", bullets: ["Étude du projet", "Objectifs", "Planification"] },
      { icon: "clipboard", title: "Gestion stratégique et financière", text: "Piloter chaque projet avec méthode et rigueur.", bullets: ["Stratégie", "Plan de financement", "Suivi budgétaire"] },
      { icon: "handshake", title: "Partenariats constructeurs, financiers et promoteurs", text: "Réunir les bons partenaires autour de chaque projet.", bullets: ["Constructeurs", "Partenaires financiers", "Promoteurs"] },
      { icon: "globe", title: "Relations internationales", text: "Relier investisseurs internationaux et pays d'Afrique.", bullets: ["Présentation aux investisseurs", "Mises en relation", "Relations durables"] },
    ],
    quote: "Un projet crédible, c'est des objectifs précis, un budget cohérent et une rentabilité clairement établie.",
    ctaTitle: "Vous portez un projet ou souhaitez investir ?",
    ctaText: "Porteurs de projets, investisseurs ou bailleurs : parlons de vos objectifs.",
  },
  en: {
    ...BASE,
    eyebrow: "Division 03",
    title: "Multisector project design",
    lead: "Designing sustainable projects across several sectors, managing them strategically and financially and bringing together builders, financiers and developers, between international investors and African countries.",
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
      { icon: "ruler", title: "Designing sustainable projects", text: "Solid, structured and sustainable projects.", bullets: ["Project study", "Objectives", "Planning"] },
      { icon: "clipboard", title: "Strategic and financial management", text: "Steering each project with method and rigour.", bullets: ["Strategy", "Financing plan", "Budget monitoring"] },
      { icon: "handshake", title: "Partnerships with builders, financiers and developers", text: "Bringing the right partners together around each project.", bullets: ["Builders", "Financial partners", "Developers"] },
      { icon: "globe", title: "International relations", text: "Connecting international investors with African countries.", bullets: ["Investor presentations", "Introductions", "Lasting relationships"] },
    ],
    quote: "A credible project means clear objectives, a consistent budget and clearly established profitability.",
    ctaTitle: "Do you have a project or want to invest?",
    ctaText: "Project owners, investors or funders: let's talk about your objectives.",
  },
  es: {
    ...BASE,
    eyebrow: "Polo 03",
    title: "Diseño de proyectos multisectoriales",
    lead: "Diseñar proyectos sostenibles en varios sectores, asegurar su gestión estratégica y financiera y reunir a constructores, financiadores y promotores, entre inversores internacionales y países de África.",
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
      { icon: "ruler", title: "Diseño de proyectos sostenibles", text: "Proyectos sólidos, estructurados y sostenibles.", bullets: ["Estudio del proyecto", "Objetivos", "Planificación"] },
      { icon: "clipboard", title: "Gestión estratégica y financiera", text: "Dirigir cada proyecto con método y rigor.", bullets: ["Estrategia", "Plan de financiación", "Seguimiento presupuestario"] },
      { icon: "handshake", title: "Alianzas con constructores, financiadores y promotores", text: "Reunir a los socios adecuados en torno a cada proyecto.", bullets: ["Constructores", "Socios financieros", "Promotores"] },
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
