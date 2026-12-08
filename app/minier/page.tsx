import { PolePage, type PoleContent } from "@/components/PolePage";
import { IMG } from "@/lib/content";

export const metadata = {
  title: "Pôle minier",
  description:
    "Pôle minier de Maria GROUP : exploitation minière structurée et sécurisée, identification de permis et d'opportunités, partenariats dans le respect du cadre légal.",
};

const MINIER: PoleContent = {
  key: "minier",
  dbKey: "gold",
  eyebrow: "Pôle 02",
  title: "Pôle minier",
  lead: "Le secteur minier avec prudence et méthode : des projets bien préparés, structurés et économiquement fiables.",
  heroImage: IMG.mine,
  heroPos: "50% 60%",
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
};

export default function MinierPage() {
  return <PolePage c={MINIER} />;
}
