"use client";

import { useLocale } from "./locale-link";

type Step = { title: string; desc: string; note: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Comment ça marche",
    steps: [
      {
        title: "Tu décris qui tu cherches",
        desc: "En français, tout simplement. Pas de logique booléenne, pas de menus de filtres, pas de mapping de champs. Décris ta cible comme tu la décrirais à un chercheur.",
        note: "« Cabinets dentaires en Île-de-France avec 2 à 5 établissements, ouverts depuis au moins 3 ans »",
      },
      {
        title: "Andoxa identifie les bonnes sources",
        desc: "Notre IA sélectionne les meilleures sources pour ta requête. Commerces locaux → Google Maps. Profils d'entreprises → API sociales. Signaux d'emploi → job boards. Chaque requête est routée là où vit vraiment la donnée.",
        note: "Sources choisies selon le type de requête. Tu n'as jamais à choisir : Andoxa sait où chercher.",
      },
      {
        title: "Des agents IA cherchent en direct, en temps réel",
        desc: "Pas une requête en base. De vrais agents de recherche qui interrogent des sources en direct, les mêmes qu'utiliserait un chercheur humain, juste 100× plus vite. Les résultats reflètent la réalité d'aujourd'hui, pas d'il y a 6 mois.",
        note: "Temps de recherche typique : 45 à 90 secondes. Plus lent qu'une requête en base, mais la donnée est réellement à jour.",
      },
      {
        title: "Les résultats sont enrichis et vérifiés",
        desc: "Les résultats bruts sont enrichis avec coordonnées, stack technique, infos de financement et signaux d'achat, puis vérifiés avant de t'être renvoyés. Pas d'emails fantômes, pas d'entreprises fermées.",
        note: "Vérification email : handshake SMTP. Vérification entreprise : recoupée sur 3+ sources.",
      },
    ] as Step[],
  },
  en: {
    eyebrow: "[01] How it works",
    steps: [
      {
        title: "You describe who you're looking for",
        desc: "In plain English. No boolean logic, no filter menus, no field mapping. Describe your target the way you'd describe it to a researcher.",
        note: "\"Dental practices in the Dallas metro with 2 to 5 locations, open for at least 3 years\"",
      },
      {
        title: "Andoxa picks the right sources",
        desc: "Our AI selects the best sources for your query. Local businesses → Google Maps. Company profiles → social APIs. Hiring signals → job boards. Every query is routed to where the data actually lives.",
        note: "Sources chosen by query type. You never have to pick: Andoxa knows where to look.",
      },
      {
        title: "AI agents search live, in real time",
        desc: "Not a database lookup. Real research agents querying live sources, the same ones a human researcher would use, just 100× faster. Results reflect today's reality, not 6 months ago.",
        note: "Typical search time: 45 to 90 seconds. Slower than a database lookup, but the data is genuinely current.",
      },
      {
        title: "Results are enriched and verified",
        desc: "Raw results are enriched with contact info, tech stack, funding data and buying signals, then verified before they reach you. No phantom emails, no closed businesses.",
        note: "Email verification: SMTP handshake. Company verification: cross-checked against 3+ sources.",
      },
    ] as Step[],
  },
};

export function RealtimeSteps() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
          {t.eyebrow}
        </p>

        <div className="relative mt-6">
          {/* Ligne verticale de la timeline (desktop) */}
          <span
            aria-hidden
            className="absolute bottom-8 left-5 top-2 hidden w-px bg-border sm:block"
          />

          {t.steps.map((s, i) => (
            <div
              key={s.title}
              className="relative grid grid-cols-1 gap-x-10 gap-y-4 pb-10 last:pb-0 sm:pl-16 lg:grid-cols-[1fr_1.6fr]"
            >
              {/* Pastille numérotée (desktop) */}
              <div className="absolute left-0 top-0 hidden h-10 w-10 items-center justify-center rounded-md border border-brand-blue/30 bg-brand-blue-tint text-sm font-semibold tabular-nums text-brand-blue sm:flex">
                {String(i + 1).padStart(2, "0")}
              </div>

              {/* Gauche, titre (numéro inline en mobile) */}
              <div>
                <span className="text-xs font-semibold tabular-nums text-muted-foreground sm:hidden">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-lg font-medium tracking-tight text-foreground sm:mt-0">
                  {s.title}
                </h3>
              </div>

              {/* Droite, description + note */}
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
