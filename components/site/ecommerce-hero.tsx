"use client";

import { ArrowRight, Check, Download, Plus, Search } from "lucide-react";
import { localizedHref, useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

const BOOKING_URL = "https://cal.com/andoxa";
const WAITLIST_URL = "/waitlist";

type Brand = {
  brand: string;
  platform: string;
  category: string;
  gmv: string;
  stack: string;
  email: string;
};

const CONTENT = {
  fr: {
    eyebrow: "Produit / Données e-commerce",
    titre: "Trouve les marques Shopify.",
    titreMuted: "Avant tes concurrents.",
    subtitle:
      "Cherche les boutiques Shopify, WooCommerce et BigCommerce par catégorie de produit, chiffre d'affaires estimé, stack d'apps et signaux de croissance. Conçu pour les agences, les outils SaaS et les prestataires qui vendent aux marques e-commerce.",
    checklist: [
      "Cherche par catégorie de produit, fourchette de CA et plateforme en une seule requête",
      "Détecte quelles apps et quels outils Shopify chaque boutique utilise déjà",
      "Fais remonter les boutiques récemment lancées, migrées ou en forte croissance",
      "Trouve le fondateur ou le responsable e-commerce avec ses coordonnées vérifiées",
    ],
    query:
      "Trouve les marques beauté DTC sur Shopify avec un CA estimé > 1 M$ qui n'utilisent pas Klaviyo",
    count: "847",
    cols: ["#", "Marque", "Plateforme", "Catégorie", "CA estimé", "Stack d'apps", "Email fondateur"],
    brands: [
      { brand: "Glossier", platform: "Shopify Plus", category: "Soin", gmv: "$12M+", stack: "Yotpo, ReCharge", email: "contact@glossier.com" },
      { brand: "Topicals", platform: "Shopify", category: "Beauté", gmv: "$3M+", stack: "Okendo, LoyaltyLion", email: "hello@topicals.com" },
      { brand: "Starface", platform: "Shopify Plus", category: "Soin", gmv: "$8M+", stack: "Attentive, Yotpo", email: "team@starface.world" },
      { brand: "Youth To The People", platform: "Shopify Plus", category: "Clean Beauty", gmv: "$15M+", stack: "ReCharge, Postscript", email: "press@youthtothepeople.com" },
    ] as Brand[],
  },
  en: {
    eyebrow: "Product / E-commerce data",
    titre: "Find the Shopify brands.",
    titreMuted: "Before your competitors do.",
    subtitle:
      "Search Shopify, WooCommerce and BigCommerce stores by product category, estimated revenue, app stack and growth signals. Built for agencies, SaaS tools and service providers that sell to e-commerce brands.",
    checklist: [
      "Search by product category, revenue range and platform in a single query",
      "Detect which Shopify apps and tools each store already uses",
      "Surface stores that recently launched, migrated or are growing fast",
      "Find the founder or e-commerce lead with verified contact info",
    ],
    query:
      "Find DTC beauty brands on Shopify with estimated revenue > $1M that don't use Klaviyo",
    count: "847",
    cols: ["#", "Brand", "Platform", "Category", "Est. revenue", "App stack", "Founder email"],
    brands: [
      { brand: "Glossier", platform: "Shopify Plus", category: "Skincare", gmv: "$12M+", stack: "Yotpo, ReCharge", email: "contact@glossier.com" },
      { brand: "Topicals", platform: "Shopify", category: "Beauty", gmv: "$3M+", stack: "Okendo, LoyaltyLion", email: "hello@topicals.com" },
      { brand: "Starface", platform: "Shopify Plus", category: "Skincare", gmv: "$8M+", stack: "Attentive, Yotpo", email: "team@starface.world" },
      { brand: "Youth To The People", platform: "Shopify Plus", category: "Clean Beauty", gmv: "$15M+", stack: "ReCharge, Postscript", email: "press@youthtothepeople.com" },
    ] as Brand[],
  },
};

function EcommerceTable({ locale }: { locale: "fr" | "en" }) {
  const t = CONTENT[locale];
  const ui = UI[locale];
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
      {/* Barre de fenêtre */}
      <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-brand-orange/70" />
            <span className="h-3 w-3 rounded-full bg-warning/70" />
            <span className="h-3 w-3 rounded-full bg-success/70" />
          </div>
          <span className="text-sm font-semibold text-foreground">Andoxa</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-success" />
          {ui.live}
        </span>
      </div>

      {/* Requête */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-blue-tint text-brand-blue">
          <Search className="h-3.5 w-3.5" />
        </span>
        <p className="text-sm italic leading-snug text-foreground/80">
          « {t.query} »
        </p>
      </div>

      {/* Barre d'outils */}
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <span className="text-sm font-semibold text-foreground tabular-nums">
          {t.count} {ui.results}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
          >
            <Download className="h-3.5 w-3.5" />
            {ui.exportBtn}
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-brand-blue/30 bg-brand-blue-tint px-3 py-1.5 text-xs font-medium text-brand-blue transition-colors hover:bg-brand-blue/10"
          >
            <Plus className="h-3.5 w-3.5" />
            {ui.getMore}
          </button>
        </div>
      </div>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] border-t border-border text-left">
          <thead>
            <tr className="bg-secondary/40 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {t.cols.map((c, i) => (
                <th
                  key={c}
                  className={`${i === 0 ? "w-8 " : ""}px-3 py-2.5 font-semibold${
                    i === 4 ? " text-brand-blue" : ""
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.brands.map((b, i) => (
              <tr
                key={b.brand}
                className="border-t border-border text-[13px] last:border-b-0"
              >
                <td className="px-3 py-2.5 text-muted-foreground tabular-nums">
                  {i + 1}
                </td>
                <td className="px-3 py-2.5 font-medium text-foreground">
                  {b.brand}
                </td>
                <td className="px-3 py-2.5 text-foreground/80">{b.platform}</td>
                <td className="px-3 py-2.5 text-foreground/80">{b.category}</td>
                <td className="px-3 py-2.5 font-medium text-brand-blue tabular-nums">
                  {b.gmv}
                </td>
                <td className="px-3 py-2.5 text-muted-foreground">{b.stack}</td>
                <td className="px-3 py-2.5 text-muted-foreground">{b.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function EcommerceHero() {
  const locale = useLocale();
  const t = CONTENT[locale];
  return (
    <section className="relative overflow-hidden">
      {/* Filigrane topographique */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "url(/topography.svg)",
          backgroundSize: "640px",
          backgroundRepeat: "repeat",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 25%, transparent 25%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 25%, transparent 25%, #000 100%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2 lg:gap-14 lg:pb-24 lg:pt-20">
        {/* Colonne gauche, accroche + checklist + CTA */}
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {t.eyebrow}
          </p>

          <h1 className="font-display text-4xl font-medium leading-[1.04] tracking-tight text-foreground sm:text-5xl">
            {t.titre}
            <br />
            <span className="text-muted-foreground">{t.titreMuted}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t.subtitle}
          </p>

          <ul className="mt-6 space-y-3">
            {t.checklist.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue-tint text-brand-blue">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="text-sm leading-relaxed text-foreground/80">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={localizedHref(WAITLIST_URL, locale)}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-brand-blue/25 transition-all hover:-translate-y-0.5 hover:bg-brand-blue-light hover:shadow-xl hover:shadow-brand-blue/30"
            >
              {UI[locale].waitlist}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-border bg-card px-7 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-accent"
            >
              {UI[locale].demo}
            </a>
          </div>
        </div>

        {/* Colonne droite, tableau démo */}
        <div className="lg:pl-2">
          <EcommerceTable locale={locale} />
        </div>
      </div>
    </section>
  );
}
