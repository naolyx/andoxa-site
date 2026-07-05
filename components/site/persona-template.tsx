"use client";

import { ArrowRight, Search } from "lucide-react";
import { SiteHeader } from "./site-header";
import { Closing } from "./closing";
import { localizedHref, useLocale } from "./locale-link";
import { PERSONAS } from "./persona-content";

const BOOKING_URL = "https://cal.com/andoxa";
const WAITLIST_URL = "/waitlist";

const CHROME = {
  fr: {
    waitlist: "Rejoindre la waitlist",
    demo: "Réserver une démo",
    problem: "Le problème",
    solution: "La solution",
    usecases: "Cas d'usage",
    why: "Pourquoi Andoxa",
  },
  en: {
    waitlist: "Join the waitlist",
    demo: "Book a demo",
    problem: "The problem",
    solution: "The solution",
    usecases: "Use cases",
    why: "Why Andoxa",
  },
};

export function PersonaTemplate({ slug }: { slug: string }) {
  const data = PERSONAS[slug];
  const locale = useLocale();
  const t = data[locale];
  const ui = CHROME[locale];
  const icons = data.icons;

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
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
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2 lg:gap-16 lg:pb-20 lg:pt-20">
            <div className="text-center lg:text-left">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                {t.hero.surtitre}
              </p>
              <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl">
                {t.hero.titre}
                {t.hero.titreMuted ? (
                  <span className="mt-1 block text-muted-foreground">
                    {t.hero.titreMuted}
                  </span>
                ) : null}
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground lg:mx-0">
                {t.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a
                  href={localizedHref(WAITLIST_URL, locale)}
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-brand-blue/25 transition-all hover:-translate-y-0.5 hover:bg-brand-blue-light hover:shadow-xl hover:shadow-brand-blue/30"
                >
                  {ui.waitlist}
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

            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border shadow-xl">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source src={data.video} type="video/mp4" />
              </video>
            </div>
          </div>
        </section>

        {/* ── Le problème ──────────────────────────────────────────────── */}
        <section className="bg-background px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              {ui.problem}
            </p>
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
              {t.problemTitle}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {t.problemParas.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* ── La solution ──────────────────────────────────────────────── */}
        <section className="border-y border-border bg-secondary/30 px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              {ui.solution}
            </p>
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
              {t.solutionTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t.solutionIntro}
            </p>
            <div className="mt-8 space-y-3">
              {t.queries.map((q) => (
                <div
                  key={q}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-blue-tint text-brand-blue">
                    <Search className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-sm italic text-foreground/80">« {q} »</p>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t.solutionOutro}
            </p>
          </div>
        </section>

        {/* ── Cas d'usage ──────────────────────────────────────────────── */}
        <section className="bg-background px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              {ui.usecases}
            </p>
            <h2 className="max-w-2xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
              {t.usecasesHeading}
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              {t.usecases.map((uc, i) => {
                const Icon = icons[i];
                return (
                  <div
                    key={uc.title}
                    className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-blue/40"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue-tint text-brand-blue">
                      {Icon ? <Icon className="h-5 w-5" /> : null}
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-foreground">
                      {uc.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {uc.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Pourquoi Andoxa ──────────────────────────────────────────── */}
        <section className="border-t border-border bg-secondary/30 px-6 py-20">
          <div className="mx-auto max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              {ui.why}
            </p>
            <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
              {t.whyTitle}
              {t.whyTitleMuted ? (
                <span className="block text-muted-foreground">
                  {t.whyTitleMuted}
                </span>
              ) : null}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t.whyPara}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {t.sources.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Closing ctaTitle={t.ctaTitle} ctaSubtitle={t.ctaSubtitle} />
    </div>
  );
}
