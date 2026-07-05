"use client";

import { useLocale } from "./locale-link";

type DataPoint = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Données entreprise",
    heading: "Plus qu'un nom d'entreprise.",
    headingMuted: "Chaque donnée qui compte.",
    items: [
      {
        title: "Effectif + croissance",
        desc: "Nombre d'employés actuel et croissance d'une année sur l'autre. La croissance est souvent le meilleur indicateur de budget et d'urgence.",
      },
      {
        title: "Classification sectorielle",
        desc: "Une taxonomie standard, complétée par une classification secondaire Andoxa pour un ciblage plus fin (secteur et sous-secteur).",
      },
      {
        title: "Siège et implantations",
        desc: "Localisation à la ville près. Filtre par métropole, pays ou région, pas seulement par continent.",
      },
      {
        title: "Année de création et ancienneté",
        desc: "Sache à quel point une entreprise est établie avant de la contacter. Early-stage ou scale-up : ça change toute la conversation.",
      },
      {
        title: "Stack technique",
        desc: "Recoupée avec la détection technologique pour voir quels outils chaque entreprise utilise déjà, tu connais ton angle avant l'appel.",
      },
      {
        title: "Levée de fonds et investisseurs",
        desc: "Données de financement superposées à chaque résultat. Repère d'un coup d'œil les entreprises qui viennent de lever.",
      },
    ] as DataPoint[],
  },
  en: {
    eyebrow: "[01] Company data",
    heading: "More than a company name.",
    headingMuted: "Every data point that matters.",
    items: [
      {
        title: "Headcount + growth",
        desc: "Current employee count and year-over-year growth. Growth is often the best proxy for budget and urgency.",
      },
      {
        title: "Industry classification",
        desc: "A standard taxonomy, plus Andoxa's secondary classification for finer targeting (industry and sub-industry).",
      },
      {
        title: "HQ and locations",
        desc: "City-level location. Filter by metro, country or region, not just continent.",
      },
      {
        title: "Founding year and company age",
        desc: "Know how established a company is before you reach out. Early-stage vs. scale-up changes the whole conversation.",
      },
      {
        title: "Tech stack",
        desc: "Cross-referenced with tech detection to see which tools each company already uses, so you know your angle before the call.",
      },
      {
        title: "Funding and investors",
        desc: "Funding data overlaid on every result. Spot at a glance the companies that just raised.",
      },
    ] as DataPoint[],
  },
};

export function CompanyData() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
          {t.heading}
          <br />
          <span className="text-muted-foreground">{t.headingMuted}</span>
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
