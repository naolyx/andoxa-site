"use client";

import { useLocale } from "./locale-link";

type Step = { title: string; desc: string; note: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Comment fonctionne le waterfall",
    heading: "Configure-le une fois.",
    headingMuted: "Chaque ligne est enrichie automatiquement.",
    steps: [
      {
        title: "Définis ta séquence de fournisseurs",
        desc: "Andoxa interroge jusqu'à 9 fournisseurs de données téléphoniques dans un waterfall priorisé. Chaque fournisseur est essayé dans l'ordre jusqu'à trouver une ligne directe valide.",
        note: "Ordre des fournisseurs : Bytemine → People Data Labs → LeadMagic → Wiza → Datagma → Enrow → FullEnrich → Icypeas → Nimbler",
      },
      {
        title: "Enrichissement automatique par ligne",
        desc: "Ajoute une colonne téléphone à n'importe quelle liste de leads et Andoxa enrichit chaque ligne automatiquement. Aucune recherche manuelle, aucun changement d'outil.",
        note: "Fonctionne avec n'importe quelle liste : leads Google Maps, imports CSV, imports sociaux ou prospects trouvés par l'IA",
      },
      {
        title: "Validé et formaté",
        desc: "Chaque numéro est vérifié contre les bases des opérateurs et formaté en E.164. Mobile ou fixe est signalé, pour que tu saches ce que tu composes avant de décrocher.",
        note: "Compatible avec Twilio, Aircall, Ringover, Outreach et tous les principaux dialers",
      },
    ] as Step[],
  },
  en: {
    eyebrow: "[01] How the waterfall works",
    heading: "Set it up once.",
    headingMuted: "Every row gets enriched automatically.",
    steps: [
      {
        title: "Define your provider sequence",
        desc: "Andoxa queries up to 9 phone-data providers in a prioritized waterfall. Each provider is tried in order until a valid direct line is found.",
        note: "Provider order: Bytemine → People Data Labs → LeadMagic → Wiza → Datagma → Enrow → FullEnrich → Icypeas → Nimbler",
      },
      {
        title: "Automatic enrichment per row",
        desc: "Add a phone column to any lead list and Andoxa enriches every row automatically. No manual lookups, no switching tools.",
        note: "Works with any list: Google Maps leads, CSV uploads, social imports or AI-found prospects",
      },
      {
        title: "Validated and formatted",
        desc: "Every number is verified against carrier databases and formatted in E.164. Mobile vs. landline is flagged, so you know what you're dialing before you pick up.",
        note: "Compatible with Twilio, Salesloft, Outreach, Aircall and every major dialer",
      },
    ] as Step[],
  },
};

export function PhoneWaterfall() {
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

        <div className="relative mt-12">
          <span
            aria-hidden
            className="absolute bottom-8 left-5 top-2 hidden w-px bg-border sm:block"
          />

          {t.steps.map((s, i) => (
            <div
              key={s.title}
              className="relative grid grid-cols-1 gap-x-10 gap-y-4 pb-10 last:pb-0 sm:pl-16 lg:grid-cols-[1fr_1.6fr]"
            >
              <div className="absolute left-0 top-0 hidden h-10 w-10 items-center justify-center rounded-md border border-brand-blue/30 bg-brand-blue-tint text-sm font-semibold tabular-nums text-brand-blue sm:flex">
                {String(i + 1).padStart(2, "0")}
              </div>

              <div>
                <span className="text-xs font-semibold tabular-nums text-muted-foreground sm:hidden">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-lg font-medium tracking-tight text-foreground sm:mt-0">
                  {s.title}
                </h3>
              </div>

              <div>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
                <div className="mt-4 rounded-lg border border-border bg-secondary/40 px-4 py-3 text-sm italic leading-relaxed text-muted-foreground">
                  {s.note}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
