import { Cta } from "@/components/blocks";
import { Watermark } from "@/components/da";
import { MotPresidenteContent } from "@/components/MotPresidentePage";
import { DIRECTION, IMG, MOT_PRESIDENTE } from "@/lib/content";

export const metadata = {
  title: "Le mot de la Présidente",
  description: "Le mot de bienvenue de Florence KOUAKOU, Présidente Directrice Générale de Maria GROUP.",
};

export default function MotPresidentePage() {
  const m = MOT_PRESIDENTE;
  const bio = DIRECTION.find((d) => d.nom === m.nom)?.bio ?? [];
  return (
    <>
      <section className="hero mp-hero">
        <div className="mp-hero-bg" style={{ backgroundImage: `url('${IMG.salleReunion}')` }} aria-hidden="true" />
        <div className="container">
          <h1>Le mot de la Présidente</h1>
        </div>
      </section>

      <section className="section section-white section-watermark mp-section">
        <Watermark className="watermark watermark-br" />
        <MotPresidenteContent
          nom={m.nom}
          titre={m.titre}
          photo={m.photo}
          photoPos={m.photoPos}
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
