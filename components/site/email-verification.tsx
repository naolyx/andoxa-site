"use client";

import { useLocale } from "./locale-link";

type Step = { title: string; desc: string };

const CONTENT = {
  fr: {
    eyebrow: "[01] Comment fonctionne la vérification email",
    heading: "Triple-vérifié avant d'arriver chez toi.",
    headingMuted: "Pas juste une correspondance de motif.",
    items: [
      {
        title: "Validation de l'enregistrement MX",
        desc: "On vérifie que le domaine dispose d'un enregistrement mail (MX) valide avant même de tenter la moindre livraison.",
      },
      {
        title: "Test de handshake SMTP",
        desc: "Andoxa interroge le serveur de mail et confirme que la boîte existe, sans jamais envoyer de vrai email.",
      },
      {
        title: "Détection des catch-all",
        desc: "On signale séparément les domaines catch-all, pour que tu saches quelles adresses ne peuvent pas être vérifiées individuellement.",
      },
      {
        title: "Filtrage des emails jetables et génériques",
        desc: "Suppression automatique des adresses info@, support@ et temporaires de tes résultats.",
      },
      {
        title: "Inférence du motif d'email",
        desc: "Quand aucune correspondance directe n'est trouvée, on déduit le motif d'email probable à partir des adresses vérifiées de la même entreprise.",
      },
      {
        title: "Indice de confiance",
        desc: "Chaque email est livré avec un indice de confiance pour hiérarchiser ton outreach : haute confiance d'abord, inférés ensuite.",
      },
    ] as Step[],
  },
  en: {
    eyebrow: "[01] How email verification works",
    heading: "Triple-verified before it reaches you.",
    headingMuted: "Not just a pattern match.",
    items: [
      {
        title: "MX record validation",
        desc: "We check the domain has a valid mail exchange (MX) record before even attempting delivery.",
      },
      {
        title: "SMTP handshake check",
        desc: "Andoxa pings the mail server and confirms the mailbox exists, without ever sending a real email.",
      },
      {
        title: "Catch-all detection",
        desc: "We flag catch-all domains separately, so you know which addresses can't be verified individually.",
      },
      {
        title: "Disposable and role email filtering",
        desc: "Automatically removes info@, support@ and temporary addresses from your results.",
      },
      {
        title: "Email pattern inference",
        desc: "When no direct match is found, we infer the likely email pattern from verified addresses at the same company.",
      },
      {
        title: "Confidence scoring",
        desc: "Every email comes with a confidence score to tier your outreach: high-confidence first, inferred second.",
      },
    ] as Step[],
  },
};

export function EmailVerification() {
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
