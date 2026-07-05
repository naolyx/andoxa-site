"use client";

import Image from "next/image";
import { LocaleLink, useLocale } from "./locale-link";
import { COMPARISONS } from "./comparisons";

const WAITLIST_URL = "/waitlist";
const BOOKING_URL = "https://cal.com/andoxa";

type Loc = "fr" | "en";
type FooterLink = { fr: string; en: string; href: string; external?: boolean };
type FooterCol = { title: { fr: string; en: string }; links: FooterLink[] };

// Colonnes du footer — toutes les pages, labels par locale (hrefs localisés
// automatiquement par <LocaleLink>).
const COLUMNS: FooterCol[] = [
  {
    title: { fr: "Génération de leads", en: "Lead generation" },
    links: [
      { fr: "Commerces locaux", en: "Local businesses", href: "/commerce-locaux" },
      { fr: "Recherche d'entreprises", en: "Company search", href: "/recherche-entreprises" },
      { fr: "Recherche de personnes", en: "People search", href: "/recherche-personnes" },
      { fr: "Signaux d'achat", en: "Buying signals", href: "/signaux-achat" },
    ],
  },
  {
    title: { fr: "Enrichissement", en: "Enrichment" },
    links: [
      { fr: "Recherche d'email", en: "Email finder", href: "/recherche-email" },
      { fr: "Recherche de téléphone", en: "Phone finder", href: "/recherche-telephone" },
      { fr: "Stack technique", en: "Tech stack", href: "/detection-stack-technique" },
      { fr: "Enrichissement CSV", en: "CSV enrichment", href: "/enrichissement-csv" },
    ],
  },
  {
    title: { fr: "Web scraping", en: "Web scraping" },
    links: [
      { fr: "Données temps réel", en: "Real-time data", href: "/donnees-temps-reel" },
      { fr: "Veille concurrentielle", en: "Competitive intel", href: "/veille-concurrentielle" },
      { fr: "Données e-commerce", en: "E-commerce data", href: "/donnees-ecommerce" },
    ],
  },
  {
    title: { fr: "Solutions", en: "Solutions" },
    links: [
      { fr: "Agences web & SEO", en: "Web & SEO agencies", href: "/solutions/agences-web-seo" },
      { fr: "Freelances & consultants", en: "Freelancers & consultants", href: "/solutions/freelances-consultants" },
      { fr: "Marketing local", en: "Local marketing", href: "/solutions/agences-marketing-local" },
      { fr: "Commerciaux & BizDev", en: "Sales & BizDev", href: "/solutions/commerciaux-business-developers" },
      { fr: "Fondateurs TPE/PME", en: "SMB founders", href: "/solutions/fondateurs-tpe-pme" },
    ],
  },
  {
    title: { fr: "Comparatifs", en: "Comparisons" },
    links: COMPARISONS.map((c) => ({
      fr: `vs ${c.short}`,
      en: `vs ${c.short}`,
      href: `/comparatif/${c.slug}`,
    })),
  },
  {
    title: { fr: "Ressources", en: "Resources" },
    links: [
      { fr: "Rejoindre la waitlist", en: "Join the waitlist", href: WAITLIST_URL },
      { fr: "Réserver une démo", en: "Book a demo", href: BOOKING_URL, external: true },
      { fr: "FAQ", en: "FAQ", href: "/#faq" },
      { fr: "À propos", en: "About", href: "#" },
      { fr: "Contact", en: "Contact", href: "#" },
    ],
  },
];

const LEGAL: FooterLink[] = [
  { fr: "Conditions", en: "Terms", href: "#" },
  { fr: "Confidentialité", en: "Privacy", href: "#" },
  { fr: "Mentions légales", en: "Legal", href: "#" },
];

const TAGLINE = {
  fr: "Décris ton client idéal, Andoxa trouve tes prochains clients dans le tissu local français, en une phrase.",
  en: "Describe your ideal customer — Andoxa finds your next clients among the local businesses other databases miss, in one sentence.",
};

const DEFAULT_CTA = {
  fr: {
    title: "Trouve tes prochains clients parfaits.",
    subtitle:
      "Décris ton client idéal, Andoxa s'occupe du reste. Rejoins la liste d'attente et fais partie des premiers à trouver tes prochains clients parfaits.",
  },
  en: {
    title: "Find your next perfect customers.",
    subtitle:
      "Describe your ideal customer and Andoxa handles the rest. Join the waitlist and be among the first to find your next perfect customers.",
  },
};

const CTA_BUTTON = { fr: "Rejoindre la waitlist", en: "Join the waitlist" };

const LINK_CLASS =
  "text-[13px] leading-relaxed text-foreground/70 transition-colors hover:text-brand-blue";

function FooterLinkItem({ link, locale }: { link: FooterLink; locale: Loc }) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={LINK_CLASS}
      >
        {link[locale]}
      </a>
    );
  }
  return (
    <LocaleLink href={link.href} className={LINK_CLASS}>
      {link[locale]}
    </LocaleLink>
  );
}

export function Closing({
  ctaTitle,
  ctaSubtitle,
}: {
  ctaTitle?: string;
  ctaSubtitle?: string;
} = {}) {
  const locale = useLocale();
  const title = ctaTitle ?? DEFAULT_CTA[locale].title;
  const subtitle = ctaSubtitle ?? DEFAULT_CTA[locale].subtitle;

  return (
    <section id="waitlist" className="relative scroll-mt-16 overflow-hidden">
      {/* Fond image commun (même photo que le champ de la hero) */}
      <Image
        src="/hero-crowd.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/55 to-black/45"
      />

      {/* CTA */}
      <div className="mx-auto max-w-3xl px-6 pb-28 pt-24 text-center sm:pb-32 sm:pt-32">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80">
          {subtitle}
        </p>
        <LocaleLink
          href={WAITLIST_URL}
          className="mt-8 inline-flex items-center rounded-full bg-white px-7 py-3.5 text-base font-semibold text-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
        >
          {CTA_BUTTON[locale]}
        </LocaleLink>
      </div>

      {/* Footer — carte blanche à coins arrondis, par-dessus l'image */}
      <footer className="mx-auto max-w-7xl rounded-t-3xl bg-card px-6 pb-8 pt-12 sm:px-10 sm:pt-14">
        {/* Marque + tagline */}
        <div className="border-b border-border pb-10">
          <div className="max-w-sm">
            <LocaleLink href="/" aria-label="Andoxa" className="inline-flex">
              <Image
                src="/logo_1.png"
                alt="Andoxa"
                width={2639}
                height={665}
                className="h-7 w-auto"
              />
            </LocaleLink>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {TAGLINE[locale]}
            </p>
          </div>
        </div>

        {/* Grille des liens — toutes les pages */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:grid-cols-3 lg:grid-cols-6">
          {COLUMNS.map((col) => (
            <div key={col.title.en}>
              <p className="text-xs font-semibold uppercase tracking-wide text-foreground">
                {col.title[locale]}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.en + link.href}>
                    <FooterLinkItem link={link} locale={locale} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bas de footer — mentions */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
          <span className="text-xs text-muted-foreground">Andoxa © 2026</span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {LEGAL.map((l) => (
              <a
                key={l.en}
                href={l.href}
                className="transition-colors hover:text-foreground"
              >
                {l[locale]}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
}
