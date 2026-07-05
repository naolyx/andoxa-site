"use client";

import { useLocale } from "./locale-link";

type UseCase = { title: string; desc: string; example: string };

const CONTENT = {
  fr: {
    eyebrow: "[02] Recherches basées sur les signaux",
    heading: "Combine les signaux avec ton ciblage.",
    headingMuted:
      "L'objectif : atteindre les gens quand ils ont vraiment besoin de ce que tu vends.",
    exampleLabel: "Exemple",
    items: [
      {
        title: "Fraîchement financée + recrute activement",
        desc: "Les entreprises qui viennent de lever et recrutent agressivement ont budget et urgence. Cette combinaison est l'un des meilleurs prédicteurs qu'une entreprise achètera de nouveaux outils dans les 90 jours.",
        example:
          "« Entreprises série A+ ayant levé ces 6 derniers mois et qui recrutent des SDR »",
      },
      {
        title: "Poste à propos d'un problème précis",
        desc: "La recherche de publications sociales te permet de trouver des gens selon ce dont ils parlent, pas juste leur poste. Trouve les prospects activement frustrés par un problème que ton produit résout.",
        example:
          "« VP Marketing ayant posté sur des problèmes de qualité de leads ces 30 derniers jours »",
      },
      {
        title: "Utilise le produit d'un concurrent",
        desc: "La détection de stack technique te montre exactement quelles entreprises utilisent ton concurrent. Combine avec des signaux de croissance ou des changements de direction récents pour trouver les comptes prêts à changer.",
        example:
          "« Entreprises sous Outreach.io, 100 à 500 employés, ayant recruté un nouveau CRO »",
      },
      {
        title: "S'étend sur un nouveau marché",
        desc: "Des offres d'emploi dans de nouvelles villes, des postes nécessitant de nouvelles langues et des enregistrements de domaines internationaux signalent une expansion géographique. Trouve les entreprises qui entrent sur ton marché avant tes concurrents.",
        example:
          "« SaaS US ayant publié des offres au Royaume-Uni pour la première fois ce trimestre »",
      },
    ] as UseCase[],
  },
  en: {
    eyebrow: "[02] Signal-based searches",
    heading: "Combine signals with targeting.",
    headingMuted:
      "The goal: reach people when they actually need what you sell.",
    exampleLabel: "Example",
    items: [
      {
        title: "Recently funded + actively hiring",
        desc: "Companies that just raised and are hiring aggressively have budget and urgency. This combo is one of the strongest predictors a company will buy new tools within 90 days.",
        example:
          "“Series A+ companies that raised in the last 6 months and are hiring SDRs”",
      },
      {
        title: "Posting about a specific problem",
        desc: "Social post search lets you find people by what they talk about, not just their title. Find prospects actively frustrated by a problem your product solves.",
        example:
          "“VPs of Marketing who posted about lead-quality issues in the last 30 days”",
      },
      {
        title: "Using a competitor's product",
        desc: "Tech-stack detection shows exactly which companies use your competitor. Combine with growth signals or recent leadership changes to find accounts ready to switch.",
        example:
          "“Companies on Outreach.io, 100 to 500 employees, that hired a new CRO”",
      },
      {
        title: "Expanding into a new market",
        desc: "Job postings in new cities, roles requiring new languages and international domain registrations all signal geographic expansion. Find companies entering your market before your competitors do.",
        example:
          "“US SaaS companies that posted jobs in the UK for the first time this quarter”",
      },
    ] as UseCase[],
  },
};

export function SignalsUseCases() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 pb-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>
        <h2 className="mb-12 max-w-2xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
          {t.heading}
          <br />
          <span className="text-muted-foreground">{t.headingMuted}</span>
        </h2>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          {t.items.map((uc, i) => (
            <div
              key={uc.title}
              className={`grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_1.4fr] lg:gap-10 ${
                i > 0 ? "border-t border-border" : ""
              }`}
            >
              <div>
                <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-foreground">
                  {uc.title}
                </h3>
              </div>

              <div>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {uc.desc}
                </p>
                <div className="mt-4 flex flex-wrap items-baseline gap-2 rounded-lg border border-border bg-secondary/50 px-4 py-2.5">
                  <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {t.exampleLabel}
                  </span>
                  <span className="text-sm italic text-foreground/80">
                    {uc.example}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
