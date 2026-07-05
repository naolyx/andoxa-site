"use client";

import { useLocale } from "./locale-link";

type Step = { title: string; desc: string; note: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Comment ça marche",
    steps: [
      {
        title: "Importe ton CSV",
        desc: "Glisse-dépose n'importe quel CSV ou tableur. Andoxa détecte automatiquement les colonnes : noms d'entreprises, domaines, profils sociaux ou un mélange. Aucun modèle requis.",
        note: "Formats acceptés : CSV, XLSX, lien Google Sheets. Jusqu'à 10 000 lignes par import sur le plan Pro.",
      },
      {
        title: "Choisis ce que tu enrichis",
        desc: "Sélectionne les données à ajouter : emails, numéros de téléphone, stack technique, profils sociaux, levées de fonds, effectif, ou tout à la fois.",
        note: "Chaque type d'enrichissement utilise ses propres sources. Tu choisis ce dont tu as besoin, et seuls les matchs réussis consomment des crédits.",
      },
      {
        title: "Andoxa lance l'enrichissement",
        desc: "Nos agents IA interrogent 15+ sources de données en temps réel, en parallèle, pour chaque ligne. Comptez 30 à 60 secondes pour 100 lignes, plus rapide que n'importe quelle recherche manuelle.",
        note: "Sources : profils sociaux, Google Maps, registres officiels (SIRENE, RCS), détection technologique, et plus encore.",
      },
      {
        title: "Exporte la liste enrichie",
        desc: "Télécharge le CSV enrichi, envoie-le directement dans HubSpot ou Salesforce, ou ouvre-le dans la vue tableau d'Andoxa pour filtrer et trier avant l'export.",
        note: "Chaque export inclut une colonne d'indice de confiance pour chaque champ enrichi. Tu sais exactement à quoi te fier.",
      },
    ] as Step[],
  },
  en: {
    eyebrow: "[01] How it works",
    steps: [
      {
        title: "Upload your CSV",
        desc: "Drag and drop any CSV or spreadsheet. Andoxa auto-detects columns: company names, domains, social profiles or a mix. No template required.",
        note: "Supported: CSV, XLSX, Google Sheets link. Up to 10,000 rows per upload on Pro.",
      },
      {
        title: "Choose what to enrich",
        desc: "Select the data to add: emails, phone numbers, tech stack, social profiles, funding rounds, headcount, or all of it.",
        note: "Each enrichment type uses its own sources. You pick what you need, and only successful matches use credits.",
      },
      {
        title: "Andoxa runs the enrichment",
        desc: "Our AI agents query 15+ live data sources in parallel for each row. Expect 30 to 60 seconds per 100 rows, faster than any manual research.",
        note: "Sources: social profiles, Google Maps, public business registries, tech detection, and more.",
      },
      {
        title: "Export the enriched list",
        desc: "Download the enriched CSV, push it straight into HubSpot or Salesforce, or open it in Andoxa's table view to filter and sort before export.",
        note: "Every export includes a confidence-score column for each enriched field. You know exactly what to trust.",
      },
    ] as Step[],
  },
};

export function CsvSteps() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>

        <div className="relative mt-6">
          <span
            aria-hidden
            className="absolute bottom-8 left-5 top-2 hidden w-px bg-border sm:block"
          />

          {t.steps.map((s, i) => (
            <div
              key={s.title}
              className="relative grid grid-cols-1 gap-x-10 gap-y-4 pb-10 last:pb-0 sm:pl-16 lg:grid-cols-[1fr_1.6fr]"
            >
              <div className="absolute left-0 top-0 hidden h-10 w-10 items-center justify-center rounded-md border border-brand-blue/30 bg-brand-blue-tint text-sm font-semibold tabular-nums text-brand-blue sm:flex">
                {String(i + 1).padStart(2, "0")}
              </div>

              <div>
                <span className="text-xs font-semibold tabular-nums text-muted-foreground sm:hidden">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-lg font-medium tracking-tight text-foreground sm:mt-0">
                  {s.title}
                </h3>
              </div>

              <div>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
                <div className="mt-4 rounded-lg border border-border bg-secondary/40 px-4 py-3 text-sm italic leading-relaxed text-muted-foreground">
                  {s.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
