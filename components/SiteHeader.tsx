"use client";

import Link from "@/components/LocalLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { useLang } from "@/components/LangProvider";
import { getContent } from "@/lib/content";
import { LANGS, LANG_LABEL, localize, pick, splitLang } from "@/lib/i18n";

const UI = {
  fr: { skip: "Aller au contenu", home: "Maria GROUP — accueil", nav: "Navigation principale", open: "Ouvrir le menu", close: "Fermer le menu", langs: "Choisir la langue" },
  en: { skip: "Skip to content", home: "Maria GROUP — home", nav: "Main navigation", open: "Open the menu", close: "Close the menu", langs: "Choose a language" },
  es: { skip: "Ir al contenido", home: "Maria GROUP — inicio", nav: "Navegación principal", open: "Abrir el menú", close: "Cerrar el menú", langs: "Elegir el idioma" },
};

const subId = (label: string) => `sub-${label.toLowerCase().replace(/\s+/g, "-")}`;

export function SiteHeader() {
  const lang = useLang();
  const t = pick(UI, lang);
  const { NAV } = getContent(lang);
  // Chemin sans le préfixe de langue (/en/groupe → /groupe) pour repérer la page active.
  const { path: pathname } = splitLang(usePathname());
  const [navOpen, setNavOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Ferme les menus à chaque changement de page.
  useEffect(() => {
    setNavOpen(false);
    setOpenSub(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", navOpen);
    if (navOpen && headerRef.current) {
      const top = headerRef.current.getBoundingClientRect().top;
      document.documentElement.style.setProperty("--topbar-offset", `${Math.max(0, top)}px`);
    }
  }, [navOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // La barre reste toujours visible ; l'effet verre apparaît dès que l'on descend.
      setScrolled(y > 10);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNavOpen(false);
        setOpenSub(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".has-sub")) setOpenSub(null);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setNavOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <>
      <a className="skip-link" href="#contenu">
        {t.skip}
      </a>

      <header
        ref={headerRef}
        className={`site-header${scrolled ? " is-scrolled" : ""}`}
      >
        <div className="container">
          <Link className="brand" href="/" aria-label={t.home}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/img/logo-mark-white.png" alt="" width={52} height={53} />
            <span className="brand-text">
              <span className="brand-name">MARIA</span>
              <span className="brand-sub">GROUP</span>
            </span>
          </Link>

          <nav className="main-nav" id="main-nav" aria-label={t.nav}>
            <ul>
              {NAV.map((item) =>
                "children" in item ? (
                  <li
                    key={item.label}
                    className={[
                      "has-sub",
                      item.children.some((c) => c.href === pathname) ? "is-active" : "",
                      openSub === item.label ? "is-open" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <button
                      className="sub-toggle"
                      type="button"
                      aria-expanded={openSub === item.label}
                      aria-controls={subId(item.label)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenSub(openSub === item.label ? null : item.label);
                      }}
                    >
                      {item.label}
                      <Icon name="chevron" />
                    </button>
                    <ul className="sub-menu" id={subId(item.label)}>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} aria-current={current(c.href)}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={current(item.href)}>
                      {item.label}
                    </Link>
                  </li>
                )
              )}
              <li className="nav-lang">
                {/* Changement de langue : rechargement complet, tout le contenu change. */}
                <span className="lang-switch" role="group" aria-label={t.langs}>
                  {LANGS.map((l) => (
                    <a
                      key={l}
                      href={localize(pathname, l)}
                      hrefLang={l}
                      lang={l}
                      title={LANG_LABEL[l]}
                      aria-current={l === lang ? "true" : undefined}
                      className={l === lang ? "is-current" : undefined}
                    >
                      {l.toUpperCase()}
                    </a>
                  ))}
                </span>
              </li>
              <li className="nav-cta">
                <Link className="btn btn-gold btn-sheen" href="/contact" aria-current={current("/contact")}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <button
            className="nav-toggle"
            type="button"
            aria-controls="main-nav"
            aria-expanded={navOpen}
            aria-label={navOpen ? t.close : t.open}
            onClick={() => setNavOpen(!navOpen)}
          >
            <span />
          </button>
        </div>
      </header>
    </>
  );
}
