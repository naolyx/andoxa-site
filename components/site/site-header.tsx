"use client";

import { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Building2,
  ChevronDown,
  Code2,
  Handshake,
  MapPin,
  Menu,
  Search,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { Logo } from "./logo";
import { COMPARISONS } from "./comparisons";
import { localizedHref, useLocale } from "./locale-link";
import { LocaleSwitcher, LocaleSwitcherMobile } from "./locale-switcher";

// Lien de prise de rendez-vous, à remplacer par le vrai lien de booking.
const BOOKING_URL = "https://cal.com/andoxa";

// Écran d'inscription à la liste d'attente.
const WAITLIST_URL = "/waitlist";

type Bi = { fr: string; en: string };

type NavLink = { label: Bi; href: string; icon: LucideIcon; desc?: Bi };
type MegaColumn = {
  icon: LucideIcon;
  title: Bi;
  desc: Bi;
  // Animation (Design Component Andoxa) autonome, rendue en iframe et mise à
  // l'échelle depuis sa taille de conception `w`×`h` vers la vignette 16/9.
  anim: { src: string; w: number; h: number };
  links: { label: Bi; href: string }[];
};
type NavGroup = {
  label: Bi;
  href?: string;
  external?: boolean;
  items?: NavLink[];
  mega?: MegaColumn[];
};

// Libellés fixes du header (hors data de nav).
const UI = {
  waitlist: { fr: "Rejoindre la waitlist", en: "Join the waitlist" },
  byProfile: { fr: "Par profil", en: "By profile" },
  comparisons: { fr: "Comparatifs", en: "Comparisons" },
  product: { fr: "Produit", en: "Product" },
  solutions: { fr: "Solutions", en: "Solutions" },
};

// Méga-menu « Produit » (3 colonnes).
const PRODUCT_MEGA: MegaColumn[] = [
  {
    icon: Search,
    title: { fr: "Génération de leads", en: "Lead generation" },
    desc: {
      fr: "Google Maps, réseaux sociaux, offres d'emploi et 12+ sources en une seule recherche.",
      en: "Google Maps, social networks, job postings and 12+ sources in a single search.",
    },
    anim: { src: "/menu/lead-generation/Globe Lead Generation.dc.html", w: 1280, h: 720 },
    links: [
      { label: { fr: "Commerces locaux", en: "Local businesses" }, href: "/commerce-locaux" },
      { label: { fr: "Recherche d'entreprises", en: "Company search" }, href: "/recherche-entreprises" },
      { label: { fr: "Recherche de personnes", en: "People search" }, href: "/recherche-personnes" },
      { label: { fr: "Signaux d'achat", en: "Buying signals" }, href: "/signaux-achat" },
    ],
  },
  {
    icon: Sparkles,
    title: { fr: "Enrichissement", en: "Enrichment" },
    desc: {
      fr: "Emails, téléphones, stack technique et 30+ points de données pour n'importe quelle liste.",
      en: "Emails, phone numbers, tech stack and 30+ data points for any list.",
    },
    anim: { src: "/menu/enrichment/Enrichissement des leads.dc.html", w: 1600, h: 900 },
    links: [
      { label: { fr: "Recherche d'email", en: "Email finder" }, href: "/recherche-email" },
      { label: { fr: "Recherche de téléphone", en: "Phone finder" }, href: "/recherche-telephone" },
      { label: { fr: "Détection de stack technique", en: "Tech stack detection" }, href: "/detection-stack-technique" },
      { label: { fr: "Enrichissement CSV", en: "CSV enrichment" }, href: "/enrichissement-csv" },
    ],
  },
  {
    icon: Code2,
    title: { fr: "Web scraping", en: "Web scraping" },
    desc: {
      fr: "Colle une URL, extrais des données structurées. Sans code.",
      en: "Paste a URL, extract structured data. No code.",
    },
    anim: { src: "/menu/web-scraping/Web scraping Andoxa.dc.html", w: 1600, h: 900 },
    links: [
      { label: { fr: "Données en temps réel", en: "Real-time data" }, href: "/donnees-temps-reel" },
      { label: { fr: "Veille concurrentielle", en: "Competitive intel" }, href: "/veille-concurrentielle" },
      { label: { fr: "Données e-commerce", en: "E-commerce data" }, href: "/donnees-ecommerce" },
    ],
  },
];

const NAV: NavGroup[] = [
  { label: UI.product, mega: PRODUCT_MEGA },
  {
    label: UI.solutions,
    items: [
      {
        label: { fr: "Agences web & SEO", en: "Web & SEO agencies" },
        desc: {
          fr: "Des commerces locaux à équiper en site, SEO et acquisition.",
          en: "Local businesses to equip with sites, SEO and acquisition.",
        },
        href: "/solutions/agences-web-seo",
        icon: Search,
      },
      {
        label: { fr: "Freelances & consultants", en: "Freelancers & consultants" },
        desc: {
          fr: "Un flux régulier de missions, sans prospecter à la main.",
          en: "A steady stream of projects, without prospecting by hand.",
        },
        href: "/solutions/freelances-consultants",
        icon: Briefcase,
      },
      {
        label: { fr: "Agences marketing local", en: "Local marketing agencies" },
        desc: {
          fr: "Cible une zone entière et remplis ton pipeline.",
          en: "Target a whole area and fill your pipeline.",
        },
        href: "/solutions/agences-marketing-local",
        icon: MapPin,
      },
      {
        label: { fr: "Commerciaux & business developers", en: "Sales & business developers" },
        desc: {
          fr: "Des listes de comptes qualifiées, prêtes pour l'outbound.",
          en: "Qualified account lists, ready for outbound.",
        },
        href: "/solutions/commerciaux-business-developers",
        icon: Handshake,
      },
      {
        label: { fr: "Fondateurs de TPE/PME", en: "SMB founders" },
        desc: {
          fr: "Tes premiers clients, sans équipe commerciale.",
          en: "Your first customers, without a sales team.",
        },
        href: "/solutions/fondateurs-tpe-pme",
        icon: Building2,
      },
    ],
  },
  { label: { fr: "Réserver une démo", en: "Book a demo" }, href: BOOKING_URL, external: true },
];

/** Bouton de déclenchement (label + chevron) commun aux menus. */
function Trigger({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="flex items-center gap-1 text-[15px] font-semibold text-foreground/90 transition-colors group-hover:text-foreground"
    >
      {label}
      <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-200 group-hover:rotate-180" />
    </button>
  );
}

/**
 * Vignette d'animation d'une colonne : l'animation `.dc.html` (autonome, rendue
 * par son runtime support.js) est embarquée en iframe et mise à l'échelle depuis
 * sa taille de conception vers la largeur réelle de la vignette 16/9.
 * `mounted` = montage paresseux : tant que le menu n'a pas été ouvert au moins
 * une fois, on affiche un placeholder (icône) plutôt que de charger l'iframe.
 */
function MenuAnimFrame({
  col,
  mounted,
}: {
  col: MegaColumn;
  mounted: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  const locale = useLocale();
  const Icon = col.icon;

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / col.anim.w);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [col.anim.w]);

  return (
    <div
      ref={boxRef}
      className="relative mb-4 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-border bg-[#FAFAF8]"
    >
      {mounted ? (
        <iframe
          src={encodeURI(col.anim.src)}
          title={col.title[locale]}
          scrolling="no"
          loading="lazy"
          className="absolute left-0 top-0 border-0"
          style={{
            width: col.anim.w,
            height: col.anim.h,
            scale,
            transformOrigin: "top left",
            pointerEvents: "none",
          }}
        />
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: "url(/topography.svg)",
              backgroundSize: "320px",
            }}
          />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-brand-blue-tint text-brand-blue">
            <Icon className="h-6 w-6" />
          </span>
        </>
      )}
    </div>
  );
}

/** Méga-menu pleine largeur (onglet Produit). */
function ProductMega({ columns }: { columns: MegaColumn[] }) {
  // Montage paresseux des iframes : on ne les charge qu'au premier survol/focus
  // du menu (chaque animation embarque React + Babel, inutile au chargement).
  const [revealed, setRevealed] = useState(false);
  const locale = useLocale();
  return (
    <div
      className="group relative flex h-16 items-center"
      onMouseEnter={() => setRevealed(true)}
      onFocus={() => setRevealed(true)}
    >
      <Trigger label={UI.product[locale]} />
      <div className="pointer-events-none invisible fixed inset-x-0 top-16 z-40 flex justify-center px-4 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="pointer-events-auto w-full max-w-6xl pt-2">
          <div className="grid grid-cols-1 gap-6 rounded-2xl border border-border bg-card p-6 shadow-xl md:grid-cols-3">
            {columns.map((col) => {
              return (
                <div key={col.title.en}>
                  <MenuAnimFrame col={col} mounted={revealed} />
                  <p className="text-base font-semibold text-foreground">
                    {col.title[locale]}
                  </p>
                  <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
                    {col.desc[locale]}
                  </p>
                  <ul className="mt-4 space-y-2.5 border-t border-border pt-4">
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={localizedHref(link.href, locale)}
                          className="text-sm text-foreground/80 transition-colors hover:text-brand-blue"
                        >
                          {link.label[locale]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Menu « Solutions », dropdown 2 colonnes.
 * Gauche : personas (petite icône orange + label, minimaliste).
 * Droite : comparatifs vs autres outils, en cartes format « Produit ».
 */
function SolutionsMega({ items }: { items: NavLink[] }) {
  const locale = useLocale();
  return (
    <div className="group relative flex h-16 items-center">
      <Trigger label={UI.solutions[locale]} />
      <div className="invisible absolute left-0 top-full z-40 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="grid w-[620px] grid-cols-[1fr_1.35fr] gap-4 rounded-xl border border-border bg-card p-3 shadow-xl">
          {/* Colonne gauche, personas */}
          <div>
            <p className="px-2 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {UI.byProfile[locale]}
            </p>
            <div className="grid gap-0.5">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.href}
                    href={localizedHref(item.href, locale)}
                    className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted/60"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-orange-tint text-brand-orange">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[13px] font-medium leading-tight text-foreground">
                      {item.label[locale]}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Colonne droite, comparatifs */}
          <div className="border-l border-border pl-4">
            <p className="px-1 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {UI.comparisons[locale]}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {COMPARISONS.map((c) => (
                <a
                  key={c.slug}
                  href={localizedHref(`/comparatif/${c.slug}`, locale)}
                  className="flex aspect-[16/9] flex-col items-center justify-center gap-0.5 rounded-lg border border-border bg-gradient-to-br from-brand-blue-tint/50 to-secondary/30 transition-colors hover:border-brand-blue/50"
                >
                  <Image
                    src="/logo_1.png"
                    alt="Andoxa"
                    width={2639}
                    height={665}
                    className="-ml-2 h-4 w-auto"
                  />
                  <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    vs
                  </span>
                  <span className="text-[13px] font-semibold text-brand-blue">
                    {c.short}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const locale = useLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Gauche, logo + navigation (espacement généreux façon Unify) */}
        <div className="flex items-center gap-10">
          <Logo alt="Andoxa" />
          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((group) =>
              group.mega ? (
                <ProductMega key={group.label.en} columns={group.mega} />
              ) : group.items ? (
                <SolutionsMega key={group.label.en} items={group.items} />
              ) : (
                <a
                  key={group.label.en}
                  href={
                    group.href ? localizedHref(group.href, locale) : "#"
                  }
                  {...(group.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex h-16 items-center text-[15px] font-semibold text-foreground/90 transition-colors hover:text-foreground"
                >
                  {group.label[locale]}
                </a>
              )
            )}
          </nav>
        </div>

        {/* Droite, switcher + CTA (desktop) + burger (mobile) */}
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <a
            href={localizedHref(WAITLIST_URL, locale)}
            className="hidden rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-blue/20 transition-all hover:-translate-y-px hover:bg-brand-blue-light hover:shadow-md hover:shadow-brand-blue/30 md:inline-flex"
          >
            {UI.waitlist[locale]}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {open && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-background/95 backdrop-blur-md md:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
            {NAV.map((group) => {
              // Produit : on aplatit les colonnes en sous-sections.
              if (group.mega) {
                return (
                  <div key={group.label.en} className="py-1">
                    {group.mega.map((col) => (
                      <div key={col.title.en} className="mb-2">
                        <p className="px-2 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {col.title[locale]}
                        </p>
                        {col.links.map((link) => (
                          <a
                            key={link.href}
                            href={localizedHref(link.href, locale)}
                            onClick={() => setOpen(false)}
                            className="block rounded-md px-2 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                          >
                            {link.label[locale]}
                          </a>
                        ))}
                      </div>
                    ))}
                  </div>
                );
              }
              if (group.items) {
                return (
                  <div key={group.label.en} className="py-1">
                    <p className="px-2 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {group.label[locale]}
                    </p>
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.href}
                          href={localizedHref(item.href, locale)}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-orange-tint text-brand-orange">
                            <Icon className="h-4 w-4" />
                          </span>
                          {item.label[locale]}
                        </a>
                      );
                    })}
                    <p className="px-2 pb-1 pt-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {UI.comparisons[locale]}
                    </p>
                    {COMPARISONS.map((c) => (
                      <a
                        key={c.slug}
                        href={localizedHref(`/comparatif/${c.slug}`, locale)}
                        onClick={() => setOpen(false)}
                        className="block rounded-md px-2 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                      >
                        Andoxa vs {c.short}
                      </a>
                    ))}
                  </div>
                );
              }
              return (
                <a
                  key={group.label.en}
                  href={group.href ? localizedHref(group.href, locale) : "#"}
                  {...(group.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                >
                  {group.label[locale]}
                </a>
              );
            })}
            <a
              href={localizedHref(WAITLIST_URL, locale)}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-brand-blue px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-blue-light"
            >
              {UI.waitlist[locale]}
            </a>
            <LocaleSwitcherMobile onNavigate={() => setOpen(false)} />
          </nav>
        </div>
      )}
    </header>
  );
}
