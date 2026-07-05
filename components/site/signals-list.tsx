"use client";

import { useLocale } from "./locale-link";

type Signal = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Les signaux qu'Andoxa détecte vraiment",
    heading: "Pas de l'« intention » abstraite. Des événements concrets.",
    headingMuted:
      "Chaque signal vient d'une source de données précise et visible.",
    items: [
      {
        title: "Offres d'emploi",
        desc: "Andoxa agrège 100+ job boards. Une entreprise qui recrute un « Head of Sales » a probablement besoin d'outils commerciaux ; une qui recrute 5 ingénieurs grandit vite. Les offres d'emploi sont l'un des signaux d'achat les plus fiables, et Andoxa les rend cherchables.",
      },
      {
        title: "Levées de fonds",
        desc: "Les entreprises fraîchement financées ont du budget à dépenser. Cherche par type de tour (Seed, série A, B, C), montant, date et investisseurs. Combine avec d'autres filtres pour trouver celles qui viennent de lever et recrutent dans ton département cible.",
      },
      {
        title: "Publications et engagement social",
        desc: "Cherche dans les publications sociales par mot-clé pour trouver les gens qui parlent activement des problèmes que ton produit résout. Quelqu'un qui vient de poster « on a dépassé notre CRM » est un meilleur lead qu'un profil qui colle juste au firmographique.",
      },
      {
        title: "Changements de stack technique",
        desc: "Détecte quels outils les entreprises utilisent, et quand elles en ajoutent ou en retirent. Tu vends une alternative à Salesforce ? Trouve celles qui y sont. Tu vends une intégration HubSpot ? Trouve les utilisateurs HubSpot.",
      },
      {
        title: "Signaux de croissance",
        desc: "Variations d'effectif, nouveaux bureaux, lancements de produits et expansion. Andoxa tire ces signaux des profils sociaux, de l'actualité et des sites d'entreprise pour cibler celles en mode croissance.",
      },
      {
        title: "Activité des créateurs",
        desc: "Pour les marques qui vendent aux créateurs ou influenceurs : cherche sur Instagram, YouTube, TikTok et X par niche, nombre d'abonnés et taux d'engagement. Trouve les créateurs qui matchent ton audience cible.",
      },
    ] as Signal[],
  },
  en: {
    eyebrow: "[01] Signals Andoxa actually detects",
    heading: "Not abstract “intent.” Concrete events.",
    headingMuted: "Every signal comes from a specific, visible data source.",
    items: [
      {
        title: "Job postings",
        desc: "Andoxa aggregates 100+ job boards. A company hiring a “Head of Sales” probably needs sales tools; one hiring 5 engineers is growing fast. Job postings are one of the most reliable buying signals, and Andoxa makes them searchable.",
      },
      {
        title: "Funding rounds",
        desc: "Freshly funded companies have budget to spend. Search by round type (Seed, Series A, B, C), amount, date and investors. Combine with other filters to find companies that just raised and are hiring in your target department.",
      },
      {
        title: "Social posts and engagement",
        desc: "Search social posts by keyword to find people actively discussing the problems your product solves. Someone who just posted “we've outgrown our CRM” is a better lead than a profile that merely fits the firmographics.",
      },
      {
        title: "Tech stack changes",
        desc: "Detect which tools companies use, and when they add or drop them. Selling a Salesforce alternative? Find the ones on it. Selling a HubSpot integration? Find HubSpot users.",
      },
      {
        title: "Growth signals",
        desc: "Headcount changes, new offices, product launches and expansion. Andoxa pulls these from social profiles, news and company sites to target companies in growth mode.",
      },
      {
        title: "Creator activity",
        desc: "For brands selling to creators or influencers: search Instagram, YouTube, TikTok and X by niche, follower count and engagement rate. Find creators that match your target audience.",
      },
    ] as Signal[],
  },
};

export function SignalsList() {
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
          {t.items.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-blue/40"
            >
              <h3 className="text-base font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
