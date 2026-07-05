"use client";

import { useLocale } from "./locale-link";

type Benefit = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[02] Pourquoi le temps réel gagne",
    heading: "Les enregistrements en base vieillissent. Le web, non.",
    benefits: [
      {
        title: "Des entreprises qui n'existent dans aucune base",
        desc: "4 M+ de commerces locaux sont absents des bases traditionnelles et n'ont aucun profil Crunchbase. Le seul moyen de les trouver, c'est de chercher sur Google Maps, exactement ce que fait Andoxa.",
      },
      {
        title: "Des signaux qui n'ont de valeur que récents",
        desc: "Une levée de 2022 n'est pas un signal d'achat. Une levée de la semaine dernière, si. Les signaux d'Andoxa sont frais parce qu'ils viennent de sources en direct.",
      },
      {
        title: "Aucune péremption sur tes résultats",
        desc: "Un enregistrement en base pour une entreprise de 200 personnes peut afficher 50 employés parce qu'il a été capturé il y a 3 ans. La recherche en direct renvoie la réalité d'aujourd'hui.",
      },
      {
        title: "Des coordonnées réellement à jour",
        desc: "Les gens changent de poste. Les adresses email cessent de fonctionner. Andoxa vérifie les coordonnées au moment de l'enrichissement, pas à la dernière mise à jour batch d'une base.",
      },
    ] as Benefit[],
  },
  en: {
    eyebrow: "[02] Why real time wins",
    heading: "Database records go stale. The web doesn't.",
    benefits: [
      {
        title: "Companies that exist in no database",
        desc: "30M+ local businesses are missing from traditional databases and have no Crunchbase profile. The only way to find them is to search Google Maps, exactly what Andoxa does.",
      },
      {
        title: "Signals that are only worth anything fresh",
        desc: "A 2022 raise isn't a buying signal. A raise from last week is. Andoxa's signals are fresh because they come from live sources.",
      },
      {
        title: "No expiration date on your results",
        desc: "A database record for a 200-person company might show 50 employees because it was captured 3 years ago. Live search returns today's reality.",
      },
      {
        title: "Contact info that's genuinely current",
        desc: "People change jobs. Email addresses stop working. Andoxa verifies contact info at enrichment time, not at some database's last batch update.",
      },
    ] as Benefit[],
  },
};

export function RealtimeBenefits() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 pb-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>
        <h2 className="max-w-2xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-4xl">
          {t.heading}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.benefits.map((b) => (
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
