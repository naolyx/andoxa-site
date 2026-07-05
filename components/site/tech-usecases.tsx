"use client";

import { useLocale } from "./locale-link";

type UseCase = { title: string; desc: string; example: string };

const CONTENT = {
  fr: {
    eyebrow: "[02] Cas d'usage",
    exampleLabel: "Exemple",
    items: [
      {
        title: "Déplacement concurrentiel",
        desc: "Trouve toutes les entreprises qui utilisent un concurrent direct et cible-les avec un comparatif tête-à-tête, au moment où elles sont ouvertes au changement.",
        example:
          "« Entreprises sous Salesloft, 100 à 500 employés, sans levée depuis 2 ans »",
      },
      {
        title: "Ciblage des outils complémentaires",
        desc: "Si tu construis un add-on ou une intégration, trouve toutes les entreprises qui utilisent déjà l'outil auquel tu te connectes. Elles sont déjà dans le workflow.",
        example:
          "« Clients HubSpot de 50 à 200 employés sans outil de conversation intelligence »",
      },
      {
        title: "Signaux de migration de plateforme",
        desc: "Les entreprises qui viennent de changer de plateforme sont en mode transformation. Trouve les migrations récentes Magento → Shopify pour des services d'agence ou de la vente d'app.",
        example:
          "« Marques e-commerce sous Shopify avec un changement de stack ces 12 derniers mois »",
      },
    ] as UseCase[],
  },
  en: {
    eyebrow: "[02] Use cases",
    exampleLabel: "Example",
    items: [
      {
        title: "Competitive displacement",
        desc: "Find every company using a direct competitor and target them with a head-to-head comparison, at the moment they're open to switching.",
        example:
          "“Companies on Salesloft, 100 to 500 employees, that haven't raised in 2 years”",
      },
      {
        title: "Complementary tool targeting",
        desc: "If you build an add-on or integration, find every company already using the tool you connect to. They're already in the workflow.",
        example:
          "“HubSpot customers with 50 to 200 employees without a conversation-intelligence tool”",
      },
      {
        title: "Platform migration signals",
        desc: "Companies that just switched platforms are in change mode. Find recent Magento → Shopify migrations for agency services or app sales.",
        example:
          "“E-commerce brands on Shopify with a stack change in the last 12 months”",
      },
    ] as UseCase[],
  },
};

export function TechUseCases() {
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
