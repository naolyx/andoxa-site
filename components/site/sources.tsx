"use client";

import Image from "next/image";
import { useLocale } from "./locale-link";

// Sources interrogées à chaque requête. Les logos seront fournis et déposés
// dans /public/sources : renseigne alors `src` (sinon on affiche l'initiale).
type Source = { name: string; src?: string };

const SOURCES: Source[] = [
  { name: "Google Maps", src: "/sources/google-maps.png" },
  { name: "X", src: "/sources/x.jpg" },
  { name: "LinkedIn", src: "/sources/linkedin.avif" },
  { name: "Indeed", src: "/sources/indeed.jpg" },
  { name: "Reddit", src: "/sources/reddit.png" },
  { name: "Instagram", src: "/sources/instagram.jpg" },
  { name: "Facebook", src: "/sources/facebook.webp" },
  { name: "Apollo", src: "/sources/apollo.png" },
];

type Metric = { value: string; unit: string; title: string; desc: string };

const CONTENT: Record<
  "fr" | "en",
  {
    title: string;
    subtitle: string;
    more: string;
    metrics: Metric[];
  }
> = {
  fr: {
    title: "On cherche sur tout le web. Pas dans une base figée.",
    subtitle:
      "Chaque requête interroge plus de 50 sources en temps réel, Google Maps, réseaux sociaux, offres d'emploi, sites d'entreprises et le web ouvert. Chaque résultat est vérifié avant d'arriver dans ton tableau.",
    more: "+40 sources",
    metrics: [
      {
        value: "100M+",
        unit: "Entreprises",
        title: "Firmographie",
        desc: "Stack technique, effectif, chiffre d'affaires et localisation, depuis Google Maps, les réseaux sociaux et le web.",
      },
      {
        value: "350M+",
        unit: "Profils",
        title: "Personnes",
        desc: "Poste, séniorité, compétences et coordonnées vérifiées, depuis les réseaux sociaux et les offres d'emploi.",
      },
      {
        value: "Temps réel",
        unit: "100 %",
        title: "Toujours à jour",
        desc: "Chaque résultat est collecté en direct, aucune fiche périmée, aucun contact obsolète.",
      },
      {
        value: "Élevée",
        unit: "Précision",
        title: "Qualité avant tout",
        desc: "Chaque donnée est recoupée sur plusieurs sources. Les mauvaises données n'atteignent jamais ton tableau.",
      },
    ],
  },
  en: {
    title: "We search the entire web. Not a stale database.",
    subtitle:
      "Every search queries 50+ sources in real time — Google Maps, social networks, job boards, company websites and the open web. Every result is verified before it lands in your table.",
    more: "+40 sources",
    metrics: [
      {
        value: "100M+",
        unit: "Companies",
        title: "Firmographics",
        desc: "Tech stack, headcount, revenue and location — from Google Maps, social networks and the web.",
      },
      {
        value: "350M+",
        unit: "Profiles",
        title: "People",
        desc: "Title, seniority, skills and verified contact details — from social networks and job boards.",
      },
      {
        value: "Real-time",
        unit: "100%",
        title: "Always current",
        desc: "Every result is collected live — no stale records, no outdated contacts.",
      },
      {
        value: "High",
        unit: "Accuracy",
        title: "Quality first",
        desc: "Every data point is cross-checked across multiple sources. Bad data never reaches your table.",
      },
    ],
  },
};

export function Sources() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Titre + sous-titre */}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {t.subtitle}
        </p>

        {/* Rangée de logos de sources */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {SOURCES.map((s) => (
            <span
              key={s.name}
              title={s.name}
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-border bg-card text-xs font-semibold text-muted-foreground"
            >
              {s.src ? (
                <Image
                  src={s.src}
                  alt={s.name}
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              ) : (
                s.name.slice(0, 1)
              )}
            </span>
          ))}
          <span className="flex h-9 items-center rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground">
            {t.more}
          </span>
        </div>

        {/* Carte 4 colonnes (séparateurs fins via gap-px sur fond border) */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-border">
          <div className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {t.metrics.map((m) => (
              <div key={m.title} className="bg-card p-6 sm:p-8">
                <div className="font-display text-3xl font-semibold tracking-tight text-foreground">
                  {m.value}
                </div>
                <div className="mt-1 text-sm text-muted-foreground">
                  {m.unit}
                </div>
                <div className="mt-5 text-sm font-semibold text-foreground">
                  {m.title}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
