import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";

export const metadata = {
  title: "Conception de projet et recherche de partenaire financier",
  description:
    "Maria GROUP conçoit des projets solides, prépare les dossiers techniques et financiers et recherche partenaires financiers et investisseurs, entre investisseurs internationaux et pays d'Afrique.",
};

const CONCEPTION: PoleContent = {
  key: "conception",
  eyebrow: "Pôle 03",
  title: "Conception de projet et recherche de partenaire financier",
  lead: "Concevoir des projets solides, identifier les financements adaptés et relier investisseurs internationaux et pays d'Afrique.",
  heroImage: IMG.salleReunion,
  heroPos: "50% 45%",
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
};

export default function ConceptionPage() {
  return <PolePage c={CONCEPTION} />;
}
