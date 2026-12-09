import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const META: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: "Pôle minier",
    description:
      "Pôle minier de Maria GROUP : exploitation minière structurée et sécurisée, identification de permis et d'opportunités, partenariats dans le respect du cadre légal.",
  },
  en: {
    title: "Mining",
    description:
      "Maria GROUP's Mining division: structured and safe mining operations, identification of permits and opportunities, partnerships within the legal framework.",
  },
  es: {
    title: "Minería",
    description:
      "Polo de Minería de Maria GROUP: explotación minera estructurada y segura, identificación de permisos y oportunidades, alianzas dentro del marco legal.",
  },
};

export async function generateMetadata() {
  return META[await getLang()];
}

const BASE = { key: "minier", dbKey: "gold", heroImage: IMG.mine, heroPos: "50% 60%" } as const;

const MINIER: Record<Lang, PoleContent> = {
  fr: {
    ...BASE,
    eyebrow: "Pôle 02",
    title: "Pôle minier",
    lead: "Le secteur minier avec prudence et méthode : des projets bien préparés, structurés et économiquement fiables.",
    introTitle: "Des projets miniers préparés avec méthode",
    intro:
      "Notre pôle minier développe des projets structurés et fiables, dans le respect des règles techniques, environnementales et de sécurité.",
    intro2:
      "Connaissance du terrain, compétences techniques, partenaires fiables et respect de la réglementation sont les conditions de chacun de nos engagements.",
    checks: [
      ["Connaissance du terrain", "une approche prudente et documentée."],
      ["Compétences techniques", "des projets préparés et structurés."],
      ["Respect de la réglementation", "chaque démarche dans le cadre légal."],
    ],
    photos: [
      [IMG.mineFosse, "Pelle mécanique dans une mine à ciel ouvert", "55% 60%"],
      [IMG.mine, "Engins et camions sur un site minier", "50% 50%"],
    ],
    services: [
      { icon: "excavator", title: "Exploitation minière", text: "Des projets bien préparés, structurés et économiquement fiables.", bullets: ["Préparation technique", "Sécurité", "Environnement"] },
      { icon: "clipboard", title: "Permis et opportunités", text: "Identifier les permis et les projets à fort potentiel.", bullets: ["Identification de permis", "Études préalables", "Cadre légal"] },
      { icon: "handshake", title: "Partenariats", text: "Rechercher des partenariats et faciliter les mises en relation.", bullets: ["Partenaires fiables", "Mises en relation", "Suivi des accords"] },
    ],
    ctaTitle: "Un projet minier à étudier ?",
    ctaText: "Permis, exploitation ou partenariat : échangeons sur votre projet, dans le respect du cadre légal.",
  },
  en: {
    ...BASE,
    eyebrow: "Division 02",
    title: "Mining",
    lead: "Mining with care and method: well-prepared, structured and economically sound projects.",
    introTitle: "Mining projects prepared with method",
    intro:
      "Our Mining division develops structured, reliable projects in compliance with technical, environmental and safety rules.",
    intro2:
      "Knowledge of the ground, technical skills, reliable partners and regulatory compliance are the conditions for each of our commitments.",
    checks: [
      ["Knowledge of the ground", "a careful, documented approach."],
      ["Technical skills", "prepared and structured projects."],
      ["Regulatory compliance", "every step within the legal framework."],
    ],
    photos: [
      [IMG.mineFosse, "Excavator in an open-pit mine", "55% 60%"],
      [IMG.mine, "Machinery and trucks on a mining site", "50% 50%"],
    ],
    services: [
      { icon: "excavator", title: "Mining operations", text: "Well-prepared, structured and economically sound projects.", bullets: ["Technical preparation", "Safety", "Environment"] },
      { icon: "clipboard", title: "Permits and opportunities", text: "Identifying permits and high-potential projects.", bullets: ["Permit identification", "Preliminary studies", "Legal framework"] },
      { icon: "handshake", title: "Partnerships", text: "Seeking partnerships and facilitating introductions.", bullets: ["Reliable partners", "Introductions", "Agreement follow-up"] },
    ],
    ctaTitle: "A mining project to assess?",
    ctaText: "Permit, operations or partnership: let's discuss your project, within the legal framework.",
  },
  es: {
    ...BASE,
    eyebrow: "Polo 02",
    title: "Minería",
    lead: "La minería con prudencia y método: proyectos bien preparados, estructurados y económicamente fiables.",
    introTitle: "Proyectos mineros preparados con método",
    intro:
      "Nuestro polo de Minería desarrolla proyectos estructurados y fiables, respetando las normas técnicas, medioambientales y de seguridad.",
    intro2:
      "Conocimiento del terreno, competencias técnicas, socios fiables y respeto de la normativa son las condiciones de cada uno de nuestros compromisos.",
    checks: [
      ["Conocimiento del terreno", "un enfoque prudente y documentado."],
      ["Competencias técnicas", "proyectos preparados y estructurados."],
      ["Respeto de la normativa", "cada gestión dentro del marco legal."],
    ],
    photos: [
      [IMG.mineFosse, "Excavadora en una mina a cielo abierto", "55% 60%"],
      [IMG.mine, "Maquinaria y camiones en un sitio minero", "50% 50%"],
    ],
    services: [
      { icon: "excavator", title: "Explotación minera", text: "Proyectos bien preparados, estructurados y económicamente fiables.", bullets: ["Preparación técnica", "Seguridad", "Medio ambiente"] },
      { icon: "clipboard", title: "Permisos y oportunidades", text: "Identificar permisos y proyectos de alto potencial.", bullets: ["Identificación de permisos", "Estudios previos", "Marco legal"] },
      { icon: "handshake", title: "Alianzas", text: "Buscar alianzas y facilitar los contactos.", bullets: ["Socios fiables", "Puesta en contacto", "Seguimiento de acuerdos"] },
    ],
    ctaTitle: "¿Un proyecto minero que estudiar?",
    ctaText: "Permiso, explotación o alianza: hablemos de su proyecto, dentro del marco legal.",
  },
};

export default function MinierPage() {
  return <PolePage byLang={MINIER} />;
}
