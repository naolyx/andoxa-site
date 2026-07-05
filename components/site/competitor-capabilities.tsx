"use client";

import { useLocale } from "./locale-link";

type Capability = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Capacités de déplacement concurrentiel",
    heading: "Chaque angle d'attaque concurrentielle.",
    headingMuted: "Alimenté par des données en direct.",
    capabilities: [
      {
        title: "Détection du stack concurrent",
        desc: "La détection technologique repère quels outils tournent dans chaque entreprise. Obtiens une liste vérifiée des clients de tes concurrents, triée par taille et affinité.",
      },
      {
        title: "Surveillance des avis G2 et Trustpilot",
        desc: "Une entreprise qui laisse un avis négatif sur un concurrent évalue activement des alternatives. Andoxa identifie et fait remonter ces signaux d'intention.",
      },
      {
        title: "Estimation de la fenêtre de renouvellement",
        desc: "Les contrats SaaS durent généralement 1 à 3 ans. Andoxa estime les fenêtres de renouvellement à partir des signaux de début de contrat, pour que tu contactes 60 à 90 jours avant la décision.",
      },
      {
        title: "Signaux de déplacement via les offres d'emploi",
        desc: "Une entreprise qui recrute un « Outreach Admin » ou un « déploiement Salesloft » double la mise. Une qui publie largement des postes « Sales Operations » évalue peut-être des alternatives.",
      },
      {
        title: "Fenêtres d'évaluation des nouveaux dirigeants",
        desc: "Les nouveaux VP Sales et RevOps évaluent presque toujours la stack existante dans leurs 90 premiers jours. Andoxa signale ces transitions la semaine où elles arrivent.",
      },
      {
        title: "Décideurs vérifiés",
        desc: "Pour chaque client concurrent, Andoxa fait remonter la personne qui détient la relation fournisseur, VP RevOps, Head of Sales Ops, CRO, avec ses coordonnées vérifiées.",
      },
    ] as Capability[],
  },
  en: {
    eyebrow: "[01] Competitive switch capabilities",
    heading: "Every angle of competitive attack.",
    headingMuted: "Powered by live data.",
    capabilities: [
      {
        title: "Competitor stack detection",
        desc: "Tech detection spots which tools run inside each company. Get a verified list of your competitors' customers, sorted by size and fit.",
      },
      {
        title: "G2 and Trustpilot review monitoring",
        desc: "A company leaving a negative review on a competitor is actively evaluating alternatives. Andoxa identifies and surfaces these intent signals.",
      },
      {
        title: "Renewal-window estimation",
        desc: "SaaS contracts typically run 1 to 3 years. Andoxa estimates renewal windows from contract-start signals, so you reach out 60 to 90 days before the decision.",
      },
      {
        title: "Switch signals from job postings",
        desc: "A company hiring an \"Outreach Admin\" or a \"Salesloft rollout\" is doubling down. One broadly posting \"Sales Operations\" roles may be evaluating alternatives.",
      },
      {
        title: "New-leadership evaluation windows",
        desc: "New VPs of Sales and RevOps almost always evaluate the existing stack in their first 90 days. Andoxa flags these transitions the week they happen.",
      },
      {
        title: "Verified decision-makers",
        desc: "For each competitor customer, Andoxa surfaces the person who owns the vendor relationship, VP RevOps, Head of Sales Ops, CRO, with verified contact info.",
      },
    ] as Capability[],
  },
};

export function CompetitorCapabilities() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 pb-24">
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
          {t.capabilities.map((c) => (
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
