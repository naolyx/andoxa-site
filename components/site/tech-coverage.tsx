"use client";

import { useLocale } from "./locale-link";

type Layer = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Couverture de la détection technologique",
    heading: "10 000+ technologies détectées.",
    headingMuted: "À chaque couche de la stack.",
    items: [
      {
        title: "CRM et outils commerciaux",
        desc: "Salesforce, HubSpot, Pipedrive, Freshsales et 200+ autres. Sache quel CRM tourne avant de pitcher le tien ou ton intégration.",
      },
      {
        title: "Marketing automation",
        desc: "Marketo, Pardot, Klaviyo, Mailchimp, ActiveCampaign. S'ils sont sur Mailchimp et que tu vends à des boîtes de 200 personnes, c'est une conversation d'upgrade.",
      },
      {
        title: "Processeurs de paiement",
        desc: "Stripe, Braintree, Square, PayPal, Adyen. Pour les produits fintech, ça te dit exactement ce qu'ils traitent et où sont les manques.",
      },
      {
        title: "Analytics et outils BI",
        desc: "Mixpanel, Amplitude, Heap, Segment, Looker, Tableau. Tu vends un produit data ? Filtre les entreprises qui investissent déjà dans l'analytics.",
      },
      {
        title: "Infrastructure cloud",
        desc: "AWS, GCP, Azure, Cloudflare, Fastly. Essentiel pour les outils dev, les produits de sécurité et l'infra.",
      },
      {
        title: "Plateformes e-commerce",
        desc: "Shopify, WooCommerce, Magento, BigCommerce. Filtre les marques e-commerce par plateforme avant de pitcher ton app ou ton service.",
      },
    ] as Layer[],
  },
  en: {
    eyebrow: "[01] Tech detection coverage",
    heading: "10,000+ technologies detected.",
    headingMuted: "Across every layer of the stack.",
    items: [
      {
        title: "CRM and sales tools",
        desc: "Salesforce, HubSpot, Pipedrive, Freshsales and 200+ more. Know what CRM they're running before you pitch yours or your integration.",
      },
      {
        title: "Marketing automation",
        desc: "Marketo, Pardot, Klaviyo, Mailchimp, ActiveCampaign. If they're on Mailchimp and you sell to 200-person companies, that's an upgrade conversation.",
      },
      {
        title: "Payment processors",
        desc: "Stripe, Braintree, Square, PayPal, Adyen. For fintech products, this tells you exactly what they're processing and where the gaps are.",
      },
      {
        title: "Analytics and BI tools",
        desc: "Mixpanel, Amplitude, Heap, Segment, Looker, Tableau. Selling a data product? Filter companies already investing in analytics.",
      },
      {
        title: "Cloud infrastructure",
        desc: "AWS, GCP, Azure, Cloudflare, Fastly. Critical for dev tools, security products and infrastructure plays.",
      },
      {
        title: "E-commerce platforms",
        desc: "Shopify, WooCommerce, Magento, BigCommerce. Filter e-commerce brands by platform before pitching your app or service.",
      },
    ] as Layer[],
  },
};

export function TechCoverage() {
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
          {t.items.map((l) => (
            <div
              key={l.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-blue/40"
            >
              <h3 className="text-base font-semibold text-foreground">
                {l.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {l.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
