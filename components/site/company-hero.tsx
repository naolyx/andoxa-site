"use client";

import { ArrowRight } from "lucide-react";
import { localizedHref, useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

const BOOKING_URL = "https://cal.com/andoxa";
const WAITLIST_URL = "/waitlist";

const CONTENT = {
  fr: {
    eyebrow: "Produit / Recherche d'entreprises",
    titre: "Des millions d'entreprises.",
    titreMuted: "Une seule requête en langage naturel.",
    subtitle:
      "Andoxa interroge le graphe mondial des entreprises sans abonnement data hors de prix. Décris qui tu cherches et obtiens une liste d'entreprises avec effectif, secteur, localisation, croissance et levées de fonds, exportée et prête à l'emploi.",
  },
  en: {
    eyebrow: "Product / Company search",
    titre: "Millions of companies.",
    titreMuted: "One natural-language prompt.",
    subtitle:
      "Andoxa searches the global company graph without an expensive data subscription. Describe who you're looking for and get a list of companies with headcount, industry, location, growth and funding, exported and ready to work.",
  },
};

export function CompanyHero() {
  const locale = useLocale();
  const t = CONTENT[locale];
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "url(/topography.svg)",
          backgroundSize: "640px",
          backgroundRepeat: "repeat",
          maskImage:
            "radial-gradient(ellipse 72% 55% at 50% 25%, transparent 25%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 55% at 50% 25%, transparent 25%, #000 100%)",
        }}
      />

      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-16 pt-14 text-center lg:pb-20 lg:pt-20">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {t.eyebrow}
        </p>

        <h1 className="font-display text-4xl font-medium leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {t.titre}
          <br />
          <span className="text-muted-foreground">{t.titreMuted}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {t.subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={localizedHref(WAITLIST_URL, locale)}
            className="group inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-brand-blue/25 transition-all hover:-translate-y-0.5 hover:bg-brand-blue-light hover:shadow-xl hover:shadow-brand-blue/30"
          >
            {UI[locale].waitlist}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-border bg-card px-7 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-accent"
          >
            {UI[locale].demo}
          </a>
        </div>
      </div>
    </section>
  );
}
