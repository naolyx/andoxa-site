"use client";

import { useLocale } from "./locale-link";

type Capability = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Capacités de recherche de personnes",
    heading: "Toutes les dimensions d'un décideur.",
    headingMuted: "Pas juste un nom et un email.",
    items: [
      {
        title: "Ciblage par intitulé de poste",
        desc: "Correspondance exacte d'intitulé, niveau de séniorité (VP, Directeur, Manager) ou filtrage par département. Trouve les DAF, pas juste « quelqu'un de la finance ».",
      },
      {
        title: "Signaux d'ancienneté",
        desc: "Sache depuis combien de temps une personne occupe son poste. Les nouveaux arrivants (< 6 mois) évaluent activement des prestataires : cible-les en premier.",
      },
      {
        title: "Recherche multi-critères",
        desc: "Combine intitulé + taille d'entreprise + secteur + localisation + stade de financement dans une seule requête en langage naturel. Pas de syntaxe booléenne.",
      },
      {
        title: "Coordonnées vérifiées",
        desc: "Email et téléphone enrichis pour chaque profil, avec un indice de confiance pour savoir ce à quoi te fier.",
      },
      {
        title: "Signaux d'activité sociale",
        desc: "Repère les contacts qui publient ou interagissent activement en ligne, bien plus chauds qu'une personne inactive depuis 6 mois.",
      },
      {
        title: "Déduplication CRM",
        desc: "Avant l'export, Andoxa peut vérifier ton CRM existant pour éviter les contacts que tu as déjà.",
      },
    ] as Capability[],
  },
  en: {
    eyebrow: "[01] People search capabilities",
    heading: "Every dimension of a decision-maker.",
    headingMuted: "Not just a name and email.",
    items: [
      {
        title: "Title-level targeting",
        desc: "Exact title match, seniority level (VP, Director, Manager) or department filtering. Find CFOs, not just “someone in finance.”",
      },
      {
        title: "Tenure signals",
        desc: "Know how long someone has been in their role. New arrivals (< 6 months) are actively evaluating vendors: target them first.",
      },
      {
        title: "Multi-field search",
        desc: "Combine title + company size + industry + location + funding stage in a single natural-language prompt. No boolean syntax.",
      },
      {
        title: "Verified contact data",
        desc: "Email and phone enriched for every profile, with a confidence score so you know what to trust.",
      },
      {
        title: "Social activity signals",
        desc: "Spot contacts actively posting or engaging online, far warmer than someone inactive for 6 months.",
      },
      {
        title: "CRM deduplication",
        desc: "Before export, Andoxa can check your existing CRM to skip contacts you already have.",
      },
    ] as Capability[],
  },
};

export function PeopleCapabilities() {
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
          {t.items.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-blue/40"
            >
              <h3 className="text-base font-semibold text-foreground">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
