import { Cta } from "@/components/blocks";
import { Watermark } from "@/components/da";
import { MotPresidenteContent } from "@/components/MotPresidentePage";
import { DIRECTION, IMG, MOT_PRESIDENTE } from "@/lib/content";

export const metadata = {
  title: "Mot de madame la Présidente",
  description: "Le mot de bienvenue de Florence KOUAKOU, Présidente Directrice Générale de Maria GROUP.",
};

export default function MotPresidentePage() {
  const m = MOT_PRESIDENTE;
  const bio = DIRECTION.find((d) => d.nom === m.nom)?.bio ?? [];
  return (
    <>
      <section className="mp-hero">
        <div className="mp-hero-bg" style={{ backgroundImage: `url('${IMG.presidenteBureau}')` }} aria-hidden="true" />
        <div className="mp-hero-shade" aria-hidden="true" />
        <div className="container">
          <h1>Mot de madame la Présidente</h1>
          <p className="mp-hero-name">
            {m.nom} · <span>Présidente Directrice Générale</span>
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
          salutation={m.salutation}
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
