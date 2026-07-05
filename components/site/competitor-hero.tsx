"use client";

import { ArrowRight } from "lucide-react";
import { localizedHref, useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

const BOOKING_URL = "https://cal.com/andoxa";
const WAITLIST_URL = "/waitlist";

type Stat = { val: string; label: string };

const CONTENT = {
  fr: {
    eyebrow: "Produit / Veille concurrentielle",
    titre: "Trouve leurs clients.",
    titreMuted: "Convertis-les en tiens.",
    subtitle:
      "Andoxa identifie les entreprises qui utilisent les produits de tes concurrents en détectant leur stack technique, en lisant les sites d'avis et en surveillant l'activité sociale. Construis des listes de déplacement ciblées avec des contacts vérifiés, et atteins-les au moment précis où elles sont les plus ouvertes au changement.",
    stats: [
      { val: "10K+", label: "Technologies détectées" },
      { val: "G2 + Trustpilot", label: "Plateformes d'avis surveillées" },
      { val: "< 48 h", label: "Pour lancer une campagne de déplacement" },
      { val: "3–5×", label: "De conversion vs. cold outbound" },
    ] as Stat[],
  },
  en: {
    eyebrow: "Product / Competitive intelligence",
    titre: "Find their customers.",
    titreMuted: "Convert them into yours.",
    subtitle:
      "Andoxa identifies companies using your competitors' products by detecting their tech stack, reading review sites and monitoring social activity. Build targeted switch lists with verified contacts, and reach them at the exact moment they're most open to change.",
    stats: [
      { val: "10K+", label: "Technologies detected" },
      { val: "G2 + Trustpilot", label: "Review platforms monitored" },
      { val: "< 48h", label: "To launch a switch campaign" },
      { val: "3–5×", label: "Conversion vs. cold outbound" },
    ] as Stat[],
  },
};

function StatCard({ val, label }: Stat) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card px-5 py-6 shadow-sm">
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-0.5 bg-brand-blue"
      />
      <div className="font-display text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
        {val}
      </div>
      <div className="mt-2 text-sm leading-snug text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function CompetitorHero() {
  const locale = useLocale();
  const t = CONTENT[locale];
  return (
    <section className="relative overflow-hidden">
      {/* Filigrane topographique */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "url(/topography.svg)",
          backgroundSize: "640px",
          backgroundRepeat: "repeat",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, transparent 25%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, transparent 25%, #000 100%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-20">
        {/* Colonne gauche, accroche */}
        <div>
          <div className="mb-5 inline-flex flex-col gap-2">
            <span className="h-2 w-6 rounded-full bg-brand-blue" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {t.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-4xl font-medium leading-[1.04] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {t.titre}
            <br />
            <span className="text-muted-foreground">{t.titreMuted}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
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

        {/* Colonne droite, cartes statistiques */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {t.stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
