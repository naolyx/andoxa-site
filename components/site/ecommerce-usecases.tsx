"use client";

import { useLocale } from "./locale-link";

type UseCase = { title: string; desc: string; example: string };

const CONTENT = {
  fr: {
    eyebrow: "[02] Cas d'usage",
    exampleLabel: "Exemple",
    useCases: [
      {
        title: "Croissance sur le marketplace d'apps Shopify",
        desc: "Trouve toutes les marques Shopify de ta catégorie qui n'utilisent pas ton app. Construis une liste d'outreach de précision plutôt que de la pub à large spectre.",
        example:
          "« Marques mode sur Shopify avec 1K+ commandes/mois sans app de fidélité installée »",
      },
      {
        title: "Développement commercial d'agence",
        desc: "Trouve les marques de la spécialité de ton agence qui atteignent des points d'inflexion de croissance et ont besoin d'une agence pour scaler leur marketing.",
        example:
          "« Marques santé & bien-être DTC avec 2 à 10 M$ de CA et sans agence créative détectée »",
      },
      {
        title: "Vente en gros et outreach B2B aux marques",
        desc: "Trouve les marques qui pourraient distribuer tes produits, co-marketer avec toi ou à qui fournir des matières premières, le tout via une recherche en langage naturel.",
        example:
          "« Marques de vêtements durables sur Shopify avec 5 M$+ de CA et distribution aux US »",
      },
    ] as UseCase[],
  },
  en: {
    eyebrow: "[02] Use cases",
    exampleLabel: "Example",
    useCases: [
      {
        title: "Shopify app marketplace growth",
        desc: "Find every Shopify brand in your category that doesn't use your app. Build a precision outreach list instead of broad-spectrum ads.",
        example:
          "\"Fashion brands on Shopify with 1K+ orders/month with no loyalty app installed\"",
      },
      {
        title: "Agency business development",
        desc: "Find brands in your agency's specialty that are hitting growth inflection points and need an agency to scale their marketing.",
        example:
          "\"DTC health & wellness brands with $2M to $10M revenue and no creative agency detected\"",
      },
      {
        title: "Wholesale and B2B brand outreach",
        desc: "Find brands that could distribute your products, co-market with you or that you can supply raw materials to, all through natural-language search.",
        example:
          "\"Sustainable apparel brands on Shopify with $5M+ revenue and US distribution\"",
      },
    ] as UseCase[],
  },
};

export function EcommerceUseCases() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 pb-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          {t.useCases.map((uc, i) => (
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
