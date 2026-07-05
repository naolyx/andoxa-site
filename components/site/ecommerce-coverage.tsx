"use client";

import { useLocale } from "./locale-link";

type Dimension = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Couverture des données e-commerce",
    heading: "Toutes les dimensions d'une marque DTC.",
    headingMuted: "Pas juste l'URL d'une boutique.",
    dimensions: [
      {
        title: "Détection de la plateforme",
        desc: "Shopify, Shopify Plus, WooCommerce, BigCommerce, Magento : détectées depuis le stack technique de la boutique. Filtre par plateforme pour cibler un écosystème précis.",
      },
      {
        title: "Stack d'apps et d'intégrations",
        desc: "Quelles apps Shopify la marque utilise-t-elle ? Klaviyo, Yotpo, ReCharge, Postscript : connaître leur stack te dit exactement ce qu'elles ont déjà vs. ce qu'il leur manque.",
      },
      {
        title: "Catégorie et type de produit",
        desc: "Cherche par catégorie de produit Google ou décris le type de produit en français. « Marques DTC de nourriture pour animaux » est une requête Andoxa valide.",
      },
      {
        title: "Estimation du CA et du trafic",
        desc: "Fourchettes de chiffre d'affaires estimées à partir du nombre de produits, des prix, de la vélocité des avis et des signaux de trafic.",
      },
      {
        title: "Détection des boutiques récemment lancées",
        desc: "Les nouvelles boutiques sont en pleine évaluation de prestataires. Andoxa signale celles lancées ces 6 à 12 derniers mois, elles construisent encore leur stack.",
      },
      {
        title: "Signaux de migration de plateforme",
        desc: "Trouve les marques qui viennent de passer de WooCommerce à Shopify ou de monter en Shopify Plus. Une migration, ce sont de nouveaux outils et de nouveaux partenaires.",
      },
    ] as Dimension[],
  },
  en: {
    eyebrow: "[01] E-commerce data coverage",
    heading: "Every dimension of a DTC brand.",
    headingMuted: "Not just a store URL.",
    dimensions: [
      {
        title: "Platform detection",
        desc: "Shopify, Shopify Plus, WooCommerce, BigCommerce, Magento: detected from the store's tech stack. Filter by platform to target a specific ecosystem.",
      },
      {
        title: "App stack and integrations",
        desc: "Which Shopify apps does the brand use? Klaviyo, Yotpo, ReCharge, Postscript: knowing their stack tells you exactly what they already have vs. what they're missing.",
      },
      {
        title: "Category and product type",
        desc: "Search by Google product category or describe the product type in plain English. \"DTC pet food brands\" is a valid Andoxa query.",
      },
      {
        title: "Revenue and traffic estimation",
        desc: "Estimated revenue ranges from product count, pricing, review velocity and traffic signals.",
      },
      {
        title: "Recently-launched store detection",
        desc: "New stores are actively evaluating vendors. Andoxa flags the ones launched in the last 6 to 12 months, they're still building their stack.",
      },
      {
        title: "Platform migration signals",
        desc: "Find brands that just moved from WooCommerce to Shopify or leveled up to Shopify Plus. A migration means new tools and new partners.",
      },
    ] as Dimension[],
  },
};

export function EcommerceCoverage() {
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
          {t.dimensions.map((d) => (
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
