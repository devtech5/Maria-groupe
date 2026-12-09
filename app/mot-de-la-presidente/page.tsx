import { Cta } from "@/components/blocks";
import { Watermark } from "@/components/da";
import { MotPresidenteContent } from "@/components/MotPresidentePage";
import { getContent, IMG } from "@/lib/content";
import { pick } from "@/lib/i18n";
import { getLang } from "@/lib/i18n/server";

const UI = {
  fr: {
    title: "Mot de madame la Présidente",
    description: "Le mot de bienvenue de Florence KOUAKOU, Présidente Directrice Générale de Maria GROUP.",
    role: "Présidente Directrice Générale",
  },
  en: {
    title: "A word from the Chairwoman",
    description: "A welcome message from Florence KOUAKOU, Chairwoman and Chief Executive Officer of Maria GROUP.",
    role: "Chairwoman and Chief Executive Officer",
  },
  es: {
    title: "Palabras de la Presidenta",
    description: "El mensaje de bienvenida de Florence KOUAKOU, Presidenta Directora General de Maria GROUP.",
    role: "Presidenta Directora General",
  },
};

export async function generateMetadata() {
  const { title, description } = pick(UI, await getLang());
  return { title, description };
}

export default async function MotPresidentePage() {
  const lang = await getLang();
  const t = pick(UI, lang);
  const { MOT_PRESIDENTE: m, DIRECTION } = getContent(lang);
  const bio = DIRECTION.find((d) => d.nom === m.nom)?.bio ?? [];
  return (
    <>
      <section className="mp-hero">
        <div className="mp-hero-bg" style={{ backgroundImage: `url('${IMG.presidenteBureau}')` }} aria-hidden="true" />
        <div className="mp-hero-shade" aria-hidden="true" />
        <div className="container">
          <h1>{t.title}</h1>
          <p className="mp-hero-name">
            {m.nom} · <span>{t.role}</span>
          </p>
        </div>
      </section>

      <section className="section section-white section-watermark mp-section">
        <Watermark className="watermark watermark-br" />
        <MotPresidenteContent
          nom={m.nom}
          titre={m.titre}
          photo={IMG.direction}
          photoPos="50% 30%"
          bioPhoto={m.bioPhoto}
          bioPhotoPos={m.bioPhotoPos}
          intro={m.intro}
          axesIntro={m.axesIntro}
          axes={m.axes}
          suite={m.suite}
          citation={m.citation}
          bio={bio}
        />
      </section>

      <Cta />
    </>
  );
}
