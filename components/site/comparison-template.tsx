"use client";

import Image from "next/image";
import { AlertTriangle, ArrowRight, Check, X } from "lucide-react";
import { SiteHeader } from "./site-header";
import { Closing } from "./closing";
import { useLocale } from "./locale-link";
import type {
  CellStatus,
  ComparisonCell,
  LocalizedComparison,
} from "./comparison-content";

const BOOKING_URL = "https://cal.com/andoxa";
const WAITLIST_URL = "/waitlist";

// Libellés fixes du template (le reste vient des données).
const CHROME = {
  fr: {
    heading: "Le comparatif, critère par critère.",
    force: "Force",
    partial: "Capacité partielle ou limite selon l'usage",
    none: "Non couvert",
    demo: "Réserver une démo",
  },
  en: {
    heading: "The comparison, criterion by criterion.",
    force: "Strength",
    partial: "Partial capability or limitation depending on use",
    none: "Not covered",
    demo: "Book a demo",
  },
};

function StatusIcon({ status }: { status: CellStatus }) {
  if (status === "yes")
    return <Check className="h-4 w-4 shrink-0 text-success" strokeWidth={2.5} />;
  if (status === "no")
    return <X className="h-4 w-4 shrink-0 text-destructive" strokeWidth={2.5} />;
  if (status === "warning")
    return <AlertTriangle className="h-4 w-4 shrink-0 text-warning" />;
  return null; // info : pas d'icône
}

function Cell({ cell }: { cell: ComparisonCell }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5">
        <StatusIcon status={cell.status} />
      </span>
      {cell.text ? (
        <span className="text-sm leading-snug text-foreground/80">
          {cell.text}
        </span>
      ) : null}
    </div>
  );
}

export function ComparisonTemplate({ data }: { data: LocalizedComparison }) {
  const locale = useLocale();
  const ui = CHROME[locale];
  const c = data[locale];
  const { competitor, hero, essentiel, comparisonTable } = c;
  const { whenCompetitor, whenAndoxa, leFond, ctaFinal } = c;

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* ── Hero ───────────────────────────────────────────────────────── */}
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
          <div className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-14 pt-14 text-center lg:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              {hero.surtitre}
            </p>

            {/* Badge versus avec le vrai logo Andoxa */}
            <div className="mt-5 flex items-center gap-3 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
              <Image
                src="/logo_1.png"
                alt="Andoxa"
                width={2639}
                height={665}
                className="h-5 w-auto"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                vs
              </span>
              <span className="font-display text-base font-medium text-foreground">
                {competitor.name}
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              {hero.titre}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {hero.sousTitre}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={WAITLIST_URL}
                className="group inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-brand-blue/25 transition-all hover:-translate-y-0.5 hover:bg-brand-blue-light hover:shadow-xl hover:shadow-brand-blue/30"
              >
                {hero.cta}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-border bg-card px-7 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-accent"
              >
                {ui.demo}
              </a>
            </div>
          </div>
        </section>

        {/* ── L'essentiel en une phrase ──────────────────────────────────── */}
        <section className="bg-background px-6 pb-10">
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card px-6 py-8 text-center shadow-sm sm:px-10">
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-foreground/90">
              {essentiel}
            </p>
          </div>
        </section>

        {/* ── Tableau comparatif (élément central) ───────────────────────── */}
        <section className="bg-background px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              {ui.heading}
            </h2>

            <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-5 py-4 text-sm font-semibold text-muted-foreground">
                      {comparisonTable.columns[0]}
                    </th>
                    <th className="border-x border-brand-blue/15 bg-brand-blue-tint/50 px-5 py-4">
                      <span className="inline-flex items-center gap-2">
                        <Image
                          src="/logo_1.png"
                          alt="Andoxa"
                          width={2639}
                          height={665}
                          className="h-4 w-auto"
                        />
                      </span>
                    </th>
                    <th className="px-5 py-4 text-sm font-semibold text-foreground">
                      {comparisonTable.columns[2]}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonTable.rows.map((row) => (
                    <tr
                      key={row.critere}
                      className="border-b border-border last:border-b-0"
                    >
                      <td className="px-5 py-4 align-top text-sm font-medium text-foreground">
                        {row.critere}
                      </td>
                      <td className="border-x border-brand-blue/15 bg-brand-blue-tint/20 px-5 py-4 align-top">
                        <Cell cell={row.andoxa} />
                      </td>
                      <td className="px-5 py-4 align-top">
                        <Cell cell={row.competitor} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Légende */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-success" strokeWidth={2.5} />
                {ui.force}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5 text-warning" />
                {ui.partial}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <X className="h-3.5 w-3.5 text-destructive" strokeWidth={2.5} />
                {ui.none}
              </span>
            </div>
          </div>
        </section>

        {/* ── Quand choisir X / Andoxa ───────────────────────────────────── */}
        <section className="border-y border-border bg-secondary/30 px-6 py-20">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                {whenCompetitor.titre}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {whenCompetitor.texte}
              </p>
            </div>
            <div className="rounded-2xl border border-brand-blue/30 bg-brand-blue-tint/25 p-6 sm:p-8">
              <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                {whenAndoxa.titre}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-foreground/80">
                {whenAndoxa.texte}
              </p>
            </div>
          </div>
        </section>

        {/* ── Le fond du sujet ───────────────────────────────────────────── */}
        <section className="bg-background px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
              {leFond.titre}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {leFond.texte}
            </p>
          </div>
        </section>
      </main>

      {/* ── CTA final + footer ───────────────────────────────────────────── */}
      <Closing ctaTitle={ctaFinal.titre} ctaSubtitle={ctaFinal.sousTitre} />
    </div>
  );
}
