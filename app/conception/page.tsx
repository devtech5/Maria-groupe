import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const META: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: "Conception de projet multisectoriel",
    description:
      "Maria GROUP conçoit des projets dans plusieurs domaines d'activité : étude, objectifs, dossiers techniques, planification et suivi jusqu'à leur réalisation.",
  },
  en: {
    title: "Multisector project design",
    description:
      "Maria GROUP designs projects across several fields of activity: study, objectives, technical files, planning and follow-up through to completion.",
  },
  es: {
    title: "Diseño de proyectos multisectoriales",
    description:
      "Maria GROUP diseña proyectos en varios ámbitos de actividad: estudio, objetivos, expedientes técnicos, planificación y seguimiento hasta su realización.",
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
    lead: "Concevoir des projets solides dans plusieurs domaines d'activité, de l'idée au dossier complet, et en assurer le suivi jusqu'à leur réalisation.",
    introTitle: "Des projets bien pensés, dans plusieurs domaines",
    intro:
      "Nous concevons des projets dans divers secteurs d'activité : nous étudions chaque idée, en définissons les objectifs et préparons des dossiers techniques complets.",
    intro2:
      "Notre rôle : transformer une idée en un projet clair, réaliste et prêt à être mis en œuvre, en réunissant les bons partenaires techniques.",
    checks: [
      ["Objectifs précis", "un projet clair et mesurable."],
      ["Étude rigoureuse", "des dossiers techniques complets."],
      ["Planification maîtrisée", "des étapes et des délais réalistes."],
    ],
    photos: [
      [IMG.reunion, "Réunion de travail de l'équipe", "55% 40%"],
      [IMG.direction, "La direction de Maria GROUP", "50% 35%"],
    ],
    services: [
      { icon: "ruler", title: "Étude et conception de projets", text: "De l'idée au projet structuré.", bullets: ["Étude de faisabilité", "Objectifs", "Planification"] },
      { icon: "clipboard", title: "Montage des dossiers techniques", text: "Des dossiers clairs, complets et documentés.", bullets: ["Dossier technique", "Budget prévisionnel", "Calendrier"] },
      { icon: "layers", title: "Projets multisectoriels", text: "Une approche adaptée à chaque domaine d'activité.", bullets: ["BTP et immobilier", "Mines", "Autres secteurs d'activité"] },
      { icon: "handshake", title: "Suivi et partenaires techniques", text: "Accompagner chaque projet jusqu'à sa réalisation.", bullets: ["Suivi de projet", "Constructeurs et prestataires", "Promoteurs"] },
    ],
    quote: "Un projet réussi commence par une conception claire : des objectifs précis, une étude rigoureuse et une planification maîtrisée.",
    ctaTitle: "Vous avez un projet à concevoir ?",
    ctaText: "Porteurs de projets, entreprises ou institutions : parlons de vos objectifs.",
  },
  en: {
    ...BASE,
    eyebrow: "Division 03",
    title: "Multisector project design",
    lead: "Designing solid projects across several fields of activity, from the initial idea to a complete file, and following them through to completion.",
    introTitle: "Well-designed projects, across several fields",
    intro:
      "We design projects in a range of sectors: we study each idea, define its objectives and prepare complete technical files.",
    intro2:
      "Our role: turning an idea into a clear, realistic project ready to be implemented, by bringing together the right technical partners.",
    checks: [
      ["Clear objectives", "a clear, measurable project."],
      ["Rigorous study", "complete technical files."],
      ["Controlled planning", "realistic stages and timelines."],
    ],
    photos: [
      [IMG.reunion, "Team working meeting", "55% 40%"],
      [IMG.direction, "Maria GROUP management", "50% 35%"],
    ],
    services: [
      { icon: "ruler", title: "Project study and design", text: "From idea to structured project.", bullets: ["Feasibility study", "Objectives", "Planning"] },
      { icon: "clipboard", title: "Technical file preparation", text: "Clear, complete and documented files.", bullets: ["Technical file", "Estimated budget", "Schedule"] },
      { icon: "layers", title: "Multisector projects", text: "An approach adapted to each field of activity.", bullets: ["Construction and real estate", "Mining", "Other sectors"] },
      { icon: "handshake", title: "Follow-up and technical partners", text: "Supporting each project through to completion.", bullets: ["Project follow-up", "Builders and contractors", "Developers"] },
    ],
    quote: "A successful project starts with clear design: precise objectives, a rigorous study and controlled planning.",
    ctaTitle: "Do you have a project to design?",
    ctaText: "Project owners, companies or institutions: let's talk about your objectives.",
  },
  es: {
    ...BASE,
    eyebrow: "División 03",
    title: "Diseño de proyectos multisectoriales",
    lead: "Diseñar proyectos sólidos en varios ámbitos de actividad, desde la idea hasta el expediente completo, y hacer su seguimiento hasta su realización.",
    introTitle: "Proyectos bien pensados, en varios ámbitos",
    intro:
      "Diseñamos proyectos en diversos sectores de actividad: estudiamos cada idea, definimos sus objetivos y preparamos expedientes técnicos completos.",
    intro2:
      "Nuestro papel: transformar una idea en un proyecto claro, realista y listo para ejecutarse, reuniendo a los socios técnicos adecuados.",
    checks: [
      ["Objetivos precisos", "un proyecto claro y medible."],
      ["Estudio riguroso", "expedientes técnicos completos."],
      ["Planificación controlada", "etapas y plazos realistas."],
    ],
    photos: [
      [IMG.reunion, "Reunión de trabajo del equipo", "55% 40%"],
      [IMG.direction, "La dirección de Maria GROUP", "50% 35%"],
    ],
    services: [
      { icon: "ruler", title: "Estudio y diseño de proyectos", text: "De la idea al proyecto estructurado.", bullets: ["Estudio de viabilidad", "Objetivos", "Planificación"] },
      { icon: "clipboard", title: "Preparación de expedientes técnicos", text: "Expedientes claros, completos y documentados.", bullets: ["Expediente técnico", "Presupuesto estimado", "Calendario"] },
      { icon: "layers", title: "Proyectos multisectoriales", text: "Un enfoque adaptado a cada ámbito de actividad.", bullets: ["Construcción e inmobiliaria", "Minería", "Otros sectores"] },
      { icon: "handshake", title: "Seguimiento y socios técnicos", text: "Acompañar cada proyecto hasta su realización.", bullets: ["Seguimiento de proyecto", "Constructores y proveedores", "Promotores"] },
    ],
    quote: "Un proyecto exitoso empieza con un diseño claro: objetivos precisos, un estudio riguroso y una planificación controlada.",
    ctaTitle: "¿Tiene un proyecto que diseñar?",
    ctaText: "Promotores de proyectos, empresas o instituciones: hablemos de sus objetivos.",
  },
};

export default function ConceptionPage() {
  return <PolePage byLang={CONCEPTION} />;
}
