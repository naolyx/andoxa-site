"use client";

import { useLocale } from "./locale-link";

type DataPoint = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[02] Données d'enrichissement",
    heading: "Chaque donnée dont ton équipe a besoin.",
    items: [
      {
        title: "Email + téléphone des décideurs",
        desc: "Andoxa identifie les bons contacts dans chaque entreprise et les enrichit avec des adresses email et des numéros vérifiés.",
      },
      {
        title: "Détection de stack technique",
        desc: "Données de détection technologique superposées à chaque entreprise. Sache quels outils elles utilisent déjà avant de pitcher le tien.",
      },
      {
        title: "Données sociales d'entreprise",
        desc: "Effectif, année de création, taux de croissance, spécialités et publications récentes, le tout depuis le profil social de l'entreprise.",
      },
      {
        title: "Financement et valorisation",
        desc: "Dernier tour de table, investisseurs et fourchette d'ARR estimée à partir de sources publiques de financement.",
      },
      {
        title: "Détection de signaux d'achat",
        desc: "Andoxa signale les entreprises qui recrutent sur des postes pertinents, qui ont levé récemment ou qui ont fait des changements de stack récents.",
      },
      {
        title: "Indice de confiance sur chaque champ",
        desc: "Chaque champ enrichi est livré avec un indice de confiance. Sache quels emails sont vérifiés et lesquels sont inférés.",
      },
    ] as DataPoint[],
  },
  en: {
    eyebrow: "[02] Enrichment data",
    heading: "Every data point your team needs.",
    items: [
      {
        title: "Email + phone for decision-makers",
        desc: "Andoxa identifies the right contacts at each company and enriches them with verified email addresses and phone numbers.",
      },
      {
        title: "Tech stack detection",
        desc: "Tech-detection data overlaid on every company. Know which tools they already use before you pitch yours.",
      },
      {
        title: "Social company data",
        desc: "Headcount, founding year, growth rate, specialties and recent posts, all from the company's social profile.",
      },
      {
        title: "Funding and valuation",
        desc: "Latest round, investors and an estimated ARR range from public funding sources.",
      },
      {
        title: "Buying-signal detection",
        desc: "Andoxa flags companies hiring for relevant roles, that raised recently, or that made recent stack changes.",
      },
      {
        title: "Confidence score on every field",
        desc: "Every enriched field ships with a confidence score. Know which emails are verified and which are inferred.",
      },
    ] as DataPoint[],
  },
};

export function CsvDataPoints() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 pb-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
          {t.heading}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.items.map((d) => (
            <div
              key={d.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-blue/40"
            >
              <h3 className="text-base font-semibold text-foreground">
                {d.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {d.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
