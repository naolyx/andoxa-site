"use client";

import { ArrowRight } from "lucide-react";
import { localizedHref, useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

const BOOKING_URL = "https://cal.com/andoxa";
const WAITLIST_URL = "/waitlist";

const CONTENT = {
  fr: {
    eyebrow: "Produit / Signaux d'achat",
    titre: "Trouve les entreprises selon ce qu'elles font maintenant.",
    titreMuted:
      "Recrutements, levées, changements de stack, activité sociale, tout est cherchable.",
    subtitle:
      "Au lieu de deviner qui pourrait avoir besoin de ton produit, cherche les entreprises qui montrent activement des signaux d'achat. Andoxa surveille les offres d'emploi, l'activité sociale, les bases de financement et les changements de stack technique pour repérer tes prospects au bon moment, pas six mois trop tard.",
  },
  en: {
    eyebrow: "Product / Buying signals",
    titre: "Find companies by what they're doing right now.",
    titreMuted:
      "Hiring, funding, tech changes, social activity, all searchable.",
    subtitle:
      "Instead of guessing who might need your product, search for companies actively showing buying signals. Andoxa monitors job boards, social activity, funding databases and tech-stack changes to catch your prospects at the right moment, not six months too late.",
  },
};

export function SignalsHero() {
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

      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-16 pt-14 text-center lg:pb-24 lg:pt-20">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {t.eyebrow}
        </p>

        <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl">
          {t.titre}
          <span className="mt-2 block text-muted-foreground">
            {t.titreMuted}
          </span>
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
