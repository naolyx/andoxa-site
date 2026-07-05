"use client";

import { useLocale } from "./locale-link";

type UseCase = { title: string; desc: string; example: string };

const CONTENT = {
  fr: {
    eyebrow: "[02] Cas d'usage",
    exampleLabel: "Exemple",
    items: [
      {
        title: "Construction de listes de comptes ICP",
        desc: "Décris ton profil de client idéal en français. Andoxa renvoie une liste priorisée d'entreprises qui cochent tous les critères.",
        example: "« Entreprises SaaS série A, 50 à 200 employés, avec un VP Sales »",
      },
      {
        title: "Analyse du TAM d'un nouveau marché",
        desc: "Mesure combien d'entreprises existent dans un segment avant d'y affecter un quota. Andoxa te donne un compte réel, pas une estimation d'étude de marché.",
        example: "« Toutes les fintechs en Europe du Sud avec 10+ employés »",
      },
      {
        title: "Déplacement concurrentiel",
        desc: "Trouve les entreprises qui utilisent le produit d'un concurrent et cible-les avec un angle comparatif, au bon moment.",
        example: "« Entreprises sous Salesforce, 50 à 200 employés, segment PME »",
      },
    ] as UseCase[],
  },
  en: {
    eyebrow: "[02] Use cases",
    exampleLabel: "Example",
    items: [
      {
        title: "ICP account list building",
        desc: "Describe your ideal customer profile in plain English. Andoxa returns a prioritized list of companies that check every box.",
        example: "“Series A SaaS companies, 50 to 200 employees, with a VP of Sales”",
      },
      {
        title: "TAM analysis for a new market",
        desc: "Measure how many companies exist in a segment before assigning a quota. Andoxa gives you a real count, not a market-research estimate.",
        example: "“All fintech companies in the US with 10+ employees”",
      },
      {
        title: "Competitive displacement",
        desc: "Find companies using a competitor's product and target them with a comparison angle, at the right time.",
        example: "“Companies on Salesforce, 50 to 200 employees, SMB segment”",
      },
    ] as UseCase[],
  },
};

export function CompanyUseCases() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 pb-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>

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
