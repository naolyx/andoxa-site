"use client";

import { useLocale } from "./locale-link";

type UseCase = { title: string; desc: string; example: string };

const CONTENT = {
  fr: {
    eyebrow: "[02] Cas d'usage",
    exampleLabel: "Exemple",
    items: [
      {
        title: "Cibler les nouvelles recrues sur tes comptes clés",
        desc: "Un nouveau VP arrive souvent avec ses préférences de prestataires et un budget à dépenser dès le premier mois. Repère les nouveaux dirigeants dans tes comptes cibles.",
        example:
          "« Nouveau VP Engineering dans des entreprises sous AWS ayant levé une série B en 2024 »",
      },
      {
        title: "Trouver des relais chez tes clients actuels",
        desc: "Cartographie l'organigramme complet de tes meilleurs clients. Trouve d'autres décideurs susceptibles d'étendre le compte.",
        example: "« Tous les Directeurs et plus chez Acme Corp »",
      },
      {
        title: "Prospection d'événements",
        desc: "Constitue une liste de participants à un événement à venir selon l'entreprise et le poste, et démarre ton outreach avant même d'y être.",
        example: "« VP Product de SaaS B2B présents à SaaStr 2025 »",
      },
    ] as UseCase[],
  },
  en: {
    eyebrow: "[02] Use cases",
    exampleLabel: "Example",
    items: [
      {
        title: "Target new hires at key accounts",
        desc: "A new VP often brings vendor preferences and a budget to spend in month one. Spot new leaders in your target accounts.",
        example:
          "“New VP of Engineering at companies on AWS that raised a Series B in 2024”",
      },
      {
        title: "Find champions at your current customers",
        desc: "Map the full org chart of your best customers. Find other decision-makers who could expand the account.",
        example: "“All Directors and above at Acme Corp”",
      },
      {
        title: "Event prospecting",
        desc: "Build a list of attendees at an upcoming event by company and title, and start outreach before you arrive.",
        example: "“VPs of Product at B2B SaaS companies attending SaaStr 2025”",
      },
    ] as UseCase[],
  },
};

export function PeopleUseCases() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 pb-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>

        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          {t.items.map((uc, i) => (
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
