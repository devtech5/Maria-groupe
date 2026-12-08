import Link from "next/link";
import { PageHero, SectionHead } from "@/components/blocks";
import { Watermark } from "@/components/da";
import { Icon } from "@/components/icons";
import { OrgChart, OrgTeam } from "@/components/Organisation";
import { DIRECTION, IMG, MOT_PRESIDENTE, POLES, SERVICES_DIRECTION } from "@/lib/content";

export const metadata = {
  title: "Organisation",
  description:
    "L'équipe de direction de Maria GROUP, la Direction générale et l'organisation du groupe autour de ses trois pôles d'activité.",
};

export default function OrganisationPage() {
  const presidente = DIRECTION[0];
  return (
    <>
      <PageHero
        className="org-hero"
        eyebrow="Organisation"
        title={"Ouvrir les horizons,\nbâtir ensemble"}
        lead="Une équipe engagée, déterminée à relever les défis d'un continent en pleine transformation, avec professionnalisme, rigueur et transparence."
        crumbs={["Le groupe", "Organisation"]}
      />

      <section className="section section-sand" id="equipe-direction">
        <div className="container">
          <SectionHead eyebrow="Équipe de direction" title="Celles et ceux qui conduisent le groupe" />
          <OrgTeam membres={DIRECTION} />

          <figure className="org-quote reveal">
            <blockquote>
              <p>
                « Maria GROUP, c&apos;est notre vision, notre engagement et{" "}
                <span className="gold-text-dark">notre ambition commune.</span> »
              </p>
              <footer>
                {presidente.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={presidente.photo} alt="" />
                )}
                <div>
                  {MOT_PRESIDENTE.nom}
                  <br />
                  <span>{presidente.poste}</span>
                </div>
              </footer>
            </blockquote>
          </figure>
        </div>
      </section>

      <section className="section section-ivory">
        <Watermark className="watermark watermark-left" />
        <div className="container">
          <SectionHead
            eyebrow="Organigramme"
            title="Une organisation claire"
            text="La Direction générale donne l'orientation du groupe et coordonne ses trois pôles d'activité."
          />
          <OrgChart lead={presidente} services={SERVICES_DIRECTION} poles={POLES} />
        </div>
      </section>

      <section className="org-ctas">
        <div className="container">
          <Link href="/contact" className="org-cta org-cta-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.equipeCostumes} alt="" loading="lazy" />
            <div>
              <h2>Une question ?</h2>
              <p>Construction, immobilier, mines ou recherche de financement : parlons de votre projet.</p>
            </div>
            <span className="btn btn-gold">
              Nous contacter <Icon name="arrow" />
            </span>
          </Link>
          <Link href="/contact" className="org-cta org-cta-gold">
            <div>
              <h2>Rejoindre Maria GROUP</h2>
              <p>Sérieux, respect, honnêteté et esprit d&apos;équipe : envoyez-nous votre candidature.</p>
            </div>
            <span className="btn">
              Candidater <Icon name="arrow" />
            </span>
            <svg className="org-cta-arrow" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M44 8h68v68h-15V33.6L23.3 107.3 12.7 96.7 86.4 23H44z" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
