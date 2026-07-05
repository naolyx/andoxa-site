"use client";

import { useLocale } from "./locale-link";

type Feature = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Ce qui rend la prospection locale différente",
    heading: "Conçu pour l'économie réelle.",
    headingMuted: "Pas seulement le SaaS et les grands comptes.",
    features: [
      {
        title: "Google Maps comme source de données",
        desc: "Andoxa interroge Google Maps directement : nom, adresse, téléphone, dirigeant, note, nombre d'avis et horaires d'ouverture.",
      },
      {
        title: "Filtre par avis, note et récence",
        desc: "Un commerce avec 200+ avis 5★ est clairement florissant et investit dans sa croissance. Utilise la vélocité des avis comme filtre de qualification.",
      },
      {
        title: "Registres officiels (SIRENE, RCS, RM)",
        desc: "Pour les métiers réglementés (plomberie, électricité, bâtiment), on recoupe avec les registres officiels pour vérifier et enrichir les infos du dirigeant.",
      },
      {
        title: "Multi-établissement vs. point de vente unique",
        desc: "Distingue un indépendant d'une franchise. Les mono-établissements ont souvent un seul décideur, celui qui répond au téléphone.",
      },
      {
        title: "Filtrage par catégorie",
        desc: "Cherche par catégorie Google (plombier, dentiste, garage, restaurant) sans avoir à deviner le bon mot-clé.",
      },
      {
        title: "Estimation du CA et des effectifs",
        desc: "Fourchette de chiffre d'affaires et nombre d'employés estimés à partir du volume d'avis, de la complétude du profil Google et de l'ancienneté.",
      },
    ] as Feature[],
  },
  en: {
    eyebrow: "[01] What makes local prospecting different",
    heading: "Built for the real economy.",
    headingMuted: "Not just SaaS and enterprise.",
    features: [
      {
        title: "Google Maps as the data source",
        desc: "Andoxa queries Google Maps directly: name, address, phone, owner, rating, review count and opening hours.",
      },
      {
        title: "Filter by reviews, rating and recency",
        desc: "A business with 200+ 5★ reviews is clearly thriving and investing in growth. Use review velocity as a qualification filter.",
      },
      {
        title: "Public business registries",
        desc: "For licensed trades (plumbing, electrical, construction), we cross-reference public registries to verify and enrich owner info.",
      },
      {
        title: "Multi-location vs. single-unit detection",
        desc: "Tell an independent owner from a franchise. Single-location businesses often have one decision-maker, the person who answers the phone.",
      },
      {
        title: "Category-level filtering",
        desc: "Search by Google category (plumber, dentist, auto shop, restaurant) without guessing the right keyword.",
      },
      {
        title: "Revenue and headcount estimation",
        desc: "Estimated revenue range and employee count inferred from review volume, Google profile completeness and business age.",
      },
    ] as Feature[],
  },
};

export function LocalFeatures() {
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
          {t.features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-blue/40"
            >
              <h3 className="text-base font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
