"use client";

/*
 * Motion design au défilement (GSAP + ScrollTrigger).
 * Tout est désactivé si le visiteur a demandé de réduire les animations ;
 * sans JavaScript, le contenu reste entièrement visible.
 */
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const q = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

export function Motion() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 961px) and (prefers-reduced-motion: no-preference)",
        finePointer: "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const { motion, desktop, finePointer } = ctx.conditions as Record<string, boolean>;
        if (!motion) return;
        const cleanups: (() => void)[] = [];

        /* Barre de progression or */
        if (bar.current) {
          gsap.fromTo(
            bar.current,
            { scaleX: 0 },
            { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } }
          );
        }

        /* Ouverture de l'accueil : profondeur entre les couches de photos */
        const hero = document.querySelector(".hero-da");
        if (hero) {
          const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
          gsap.to(".hp-sky", { yPercent: 14, ease: "none", scrollTrigger: st });
          gsap.to(".hp-tour", { yPercent: 6, scale: 1.06, ease: "none", scrollTrigger: st });
          gsap.to(".hp-mine", { yPercent: -10, ease: "none", scrollTrigger: st });
          gsap.to(".hero-da-inner", { yPercent: 22, autoAlpha: 0.15, ease: "none", scrollTrigger: { ...st, end: "70% top" } });
          gsap.to(".hero-da .gold-arcs", { yPercent: -60, ease: "none", scrollTrigger: st });
        }

        /* Pages internes : photo d'en-tête en parallaxe */
        if (document.querySelector(".page-hero-photo")) {
          const st = { trigger: ".page-hero", start: "top top", end: "bottom top", scrub: true };
          gsap.to(".page-hero-photo", { yPercent: 18, ease: "none", scrollTrigger: st });
          gsap.to(".page-hero .hero-content", { y: 70, autoAlpha: 0.2, ease: "none", scrollTrigger: st });
        }

        /* Page « Le mot de la Présidente » : la couverture reste en place (position sticky,
           voir globals.css) pendant que le contenu monte par-dessus ; la photo zoome
           et le titre s'éloigne au défilement. Puis le portrait se resserre en entrant. */
        const mpHero = document.querySelector(".mp-hero");
        if (mpHero) {
          const st = { trigger: mpHero, start: "top top", end: "bottom top", scrub: true };
          gsap.fromTo(".mp-hero-bg", { scale: 1 }, { scale: 1.22, ease: "none", scrollTrigger: st });
          gsap.to(".mp-hero .container", { yPercent: -40, autoAlpha: 0, ease: "none", scrollTrigger: { ...st, end: "60% top" } });
          gsap.fromTo(".mp-hero-shade", { opacity: 0 }, { opacity: 0.55, ease: "none", scrollTrigger: st });
          q(".mp-photo img").forEach((img) =>
            gsap.fromTo(
              img,
              { scale: 1.25, yPercent: -6 },
              {
                scale: 1,
                yPercent: 0,
                ease: "none",
                scrollTrigger: { trigger: img.closest(".mp-photo") ?? img, start: "top bottom", end: "center center", scrub: true },
              }
            )
          );
        }

        /* Titres de section : dévoilement par masque */
        q(".section-head h2, .split h2, .horizons h2, .cta-da h2").forEach((h) => {
          gsap.fromTo(
            h,
            { clipPath: "inset(0 0 100% 0)", y: 30 },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              duration: 1.1,
              ease: "expo.out",
              scrollTrigger: { trigger: h, start: "top 88%", once: true },
            }
          );
        });

        /* Filets dorés des sur-titres */
        q(".eyebrow").forEach((el) => {
          gsap.fromTo(
            el,
            { letterSpacing: "0.6em", autoAlpha: 0 },
            { letterSpacing: "0.28em", autoAlpha: 1, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }
          );
        });

        /* Cartes « poche » des pôles : arrivée en cascade, photo en parallaxe */
        ScrollTrigger.batch(".pocket", {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { y: 90, rotateX: 12, autoAlpha: 0, transformPerspective: 900 },
              { y: 0, rotateX: 0, autoAlpha: 1, duration: 1.1, stagger: 0.14, ease: "power3.out", clearProps: "transform,opacity,visibility" }
            ),
        });
        q(".pocket-photo").forEach((ph) => {
          gsap.fromTo(
            ph,
            { "--py": "-12%" },
            { "--py": "12%", ease: "none", scrollTrigger: { trigger: ph, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });

        /* Origine / démarche / ambition et sept valeurs */
        ScrollTrigger.batch(".demarche-card, .valeur", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { y: 50, scale: 0.94, autoAlpha: 0 },
              { y: 0, scale: 1, autoAlpha: 1, duration: 0.9, stagger: 0.08, ease: "back.out(1.4)", clearProps: "transform,opacity,visibility" }
            ),
        });

        /* Photos encadrées d'or : volet qui s'ouvre puis légère parallaxe */
        q(".gold-frame").forEach((f) => {
          gsap.fromTo(
            f,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 1.3, ease: "power4.inOut", scrollTrigger: { trigger: f, start: "top 85%", once: true } }
          );
          const img = f.querySelector("img");
          if (img) {
            gsap.fromTo(img, { scale: 1.18, yPercent: -6 }, { scale: 1.04, yPercent: 6, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } });
          }
        });

        /* Courbes or hors de l'ouverture : tracées au rythme du défilement */
        q<SVGPathElement>(".cta-da .arc, .horizons .arc").forEach((p) => {
          p.style.animation = "none";
          const len = p.getTotalLength();
          gsap.fromTo(
            p,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: p.closest("section") ?? p, start: "top 90%", end: "top 30%", scrub: 0.6 } }
          );
        });

        /* Bande internationale */
        if (document.querySelector(".horizons")) {
          gsap.fromTo(".horizons-bg", { yPercent: -12, scale: 1.12 }, { yPercent: 12, scale: 1, ease: "none", scrollTrigger: { trigger: ".horizons", start: "top bottom", end: "bottom top", scrub: true } });
          gsap.fromTo(".horizons-inner", { scale: 0.92, autoAlpha: 0.4 }, { scale: 1, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: ".horizons", start: "top 80%", end: "center center", scrub: true } });
        }

        /* Bandeau des principes : vitesse et inclinaison selon le défilement */
        const track = document.querySelector<HTMLElement>(".marquee-track");
        if (track) {
          const anim = track.getAnimations?.()[0];
          const skew = gsap.quickTo(track, "skewX", { duration: 0.4, ease: "power3" });
          const st = ScrollTrigger.create({
            trigger: ".marquee",
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const v = self.getVelocity();
              if (anim) anim.playbackRate = gsap.utils.clamp(-6, 6, 1 + v / 250);
              skew(gsap.utils.clamp(-10, 10, v / -180));
            },
            onLeave: () => anim && (anim.playbackRate = 1),
            onLeaveBack: () => anim && (anim.playbackRate = 1),
          });
          cleanups.push(() => st.kill());
        }

        /* Galerie de l'équipe : défilement horizontal « épinglé » (ordinateur).
           On n'utilise pas l'option pin de ScrollTrigger : elle enveloppe la section
           dans un élément ajouté au DOM, que React ne connaît pas, ce qui casse le
           changement de page. Ici, la section est allongée et son contenu reste
           collé en haut de l'écran (position: sticky) pendant le défilement. */
        if (desktop) {
          q(".section-team").forEach((section) => {
            const sticky = section.querySelector<HTMLElement>(".team-sticky");
            const gallery = section.querySelector<HTMLElement>(".team-gallery");
            const trackEl = section.querySelector<HTMLElement>(".team-track");
            if (!sticky || !gallery || !trackEl) return;
            section.classList.add("is-scrubbed");
            const distance = () => Math.max(0, trackEl.scrollWidth - gallery.clientWidth);
            const sizeSection = () => {
              const pad = parseFloat(getComputedStyle(section).paddingTop) + parseFloat(getComputedStyle(section).paddingBottom);
              section.style.height = `${sticky.offsetHeight + distance() + pad}px`;
            };
            sizeSection();
            const tween = gsap.to(trackEl, {
              x: () => -distance(),
              ease: "none",
              scrollTrigger: {
                trigger: sticky,
                start: "top top",
                end: () => `+=${distance()}`,
                scrub: 0.8,
                invalidateOnRefresh: true,
                onRefreshInit: sizeSection,
              },
            });
            cleanups.push(() => {
              tween.scrollTrigger?.kill();
              tween.kill();
              gsap.set(trackEl, { clearProps: "transform" });
              section.style.height = "";
              section.classList.remove("is-scrubbed");
            });
          });
        }

        /* Boutons or « aimantés » */
        if (finePointer) {
          q(".btn-gold, .nav-cta .btn").forEach((btn) => {
            const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
            const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
            const move = (e: PointerEvent) => {
              const r = btn.getBoundingClientRect();
              xTo((e.clientX - r.left - r.width / 2) * 0.25);
              yTo((e.clientY - r.top - r.height / 2) * 0.35);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            btn.addEventListener("pointermove", move);
            btn.addEventListener("pointerleave", leave);
            cleanups.push(() => {
              btn.removeEventListener("pointermove", move);
              btn.removeEventListener("pointerleave", leave);
            });
          });
        }

        return () => cleanups.forEach((fn) => fn());
      }
    );

    // Les images chargées après coup changent les hauteurs : recalcul des déclencheurs.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [pathname]);

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}
