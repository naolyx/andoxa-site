"use client";

import { useLocale } from "./locale-link";

type Benefit = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[02] Bénéfices clés",
    heading: "Tous les types de numéros.",
    headingMuted: "Tous les types d'entreprises.",
    items: [
      {
        title: "90 %+ de couverture",
        desc: "Neuf fournisseurs, c'est plus de couverture que n'importe quel outil seul. Si l'un manque un numéro, le suivant prend le relais.",
      },
      {
        title: "Distinction mobile / fixe",
        desc: "Sache avant d'appeler si tu tombes sur un mobile (meilleur taux de décroché) ou sur une ligne fixe.",
      },
      {
        title: "Aucun frais à la recherche",
        desc: "Enrichissement illimité dans ton forfait. Pas de facture surprise en atteignant des limites d'API.",
      },
      {
        title: "Fonctionne sur n'importe quelle liste",
        desc: "Leads Google Maps, imports CSV, imports sociaux ou prospects trouvés par l'IA : tout est enrichi de la même façon.",
      },
      {
        title: "Formatage E.164",
        desc: "Préfixé par indicatif pays et prêt à composer. Importe directement dans ton outil d'appel sans reformater.",
      },
      {
        title: "Sources publiques uniquement",
        desc: "Numéros issus de Google Maps, des sites d'entreprise et des registres officiels, jamais de listes d'appels scrapées ni de bases spam.",
      },
    ] as Benefit[],
  },
  en: {
    eyebrow: "[02] Key benefits",
    heading: "Every type of phone number.",
    headingMuted: "Every type of business.",
    items: [
      {
        title: "90%+ coverage",
        desc: "Nine providers means more coverage than any single tool. If one misses a number, the next picks it up.",
      },
      {
        title: "Mobile vs. landline flagging",
        desc: "Know before you dial whether you're getting a cell (higher pickup rates) or an office line.",
      },
      {
        title: "No per-lookup fees",
        desc: "Unlimited enrichment within your plan. No surprise bills from hitting API limits.",
      },
      {
        title: "Works on any list",
        desc: "Google Maps leads, CSV uploads, social imports or AI-found prospects: all enriched the same way.",
      },
      {
        title: "E.164 formatting",
        desc: "Country-code prefixed and dialer-ready. Import straight into your calling tool without reformatting.",
      },
      {
        title: "Public sources only",
        desc: "Numbers from Google Maps, company websites and public registries, never scraped call lists or spam databases.",
      },
    ] as Benefit[],
  },
};

export function PhoneBenefits() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 pb-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
          {t.heading}
          <br />
          <span className="text-muted-foreground">{t.headingMuted}</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-blue/40"
            >
              <h3 className="text-base font-semibold text-foreground">
                {b.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
