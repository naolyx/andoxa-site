"use client";

import { ArrowRight } from "lucide-react";
import { localizedHref, useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

const BOOKING_URL = "https://cal.com/andoxa";
const WAITLIST_URL = "/waitlist";

type Stat = { val: string; label: string };

const CONTENT = {
  fr: {
    eyebrow: "Produit / Commerces locaux",
    titre: "4 millions de commerces locaux.",
    titreMuted: "Zéro résultat dans Apollo.",
    subtitle:
      "Les bases B2B classiques indexent les grands comptes et leurs organigrammes. Aucune ne connaît le plombier, le restaurateur ou le garagiste du coin. Andoxa interroge Google Maps directement, là où vivent vraiment les commerces locaux.",
    stats: [
      { val: "4 M+", label: "Commerces locaux en France" },
      { val: "70 %", label: "Absents des bases B2B traditionnelles" },
      { val: "0", label: "Résultat dans Apollo" },
      { val: "< 2 min", label: "Pour construire ta liste" },
    ] as Stat[],
  },
  en: {
    eyebrow: "Product / Local businesses",
    titre: "32 million local businesses.",
    titreMuted: "Zero results in Apollo.",
    subtitle:
      "Classic B2B databases index big accounts and their org charts. None of them knows the plumber, the restaurant owner or the local auto shop. Andoxa queries Google Maps directly, where local businesses actually live.",
    stats: [
      { val: "32M+", label: "Local businesses in the US" },
      { val: "70%", label: "Missing from traditional B2B databases" },
      { val: "0", label: "Results in Apollo" },
      { val: "< 2 min", label: "To build your list" },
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
      <div className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {val}
      </div>
      <div className="mt-2 text-sm leading-snug text-muted-foreground">
        {label}
      </div>
    </div>
  );
}

export function LocalHero() {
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
            "radial-gradient(ellipse 80% 60% at 50% 30%, transparent 25%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 30%, transparent 25%, #000 100%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2 lg:gap-16 lg:pb-24 lg:pt-20">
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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {t.stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
