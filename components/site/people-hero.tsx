"use client";

import { ArrowRight, Check, Download, Plus, Search } from "lucide-react";
import { localizedHref, useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

const BOOKING_URL = "https://cal.com/andoxa";
const WAITLIST_URL = "/waitlist";

type Person = {
  name: string;
  title: string;
  company: string;
  location: string;
  email: string;
};

type Content = {
  eyebrow: string;
  titre: string;
  titreMuted: string;
  subtitle: string;
  checklist: string[];
  query: string;
  count: string;
  cols: string[];
  people: Person[];
};

const CONTENT: Record<"fr" | "en", Content> = {
  fr: {
    eyebrow: "Produit / Recherche de personnes",
    titre: "Trouve la bonne personne,",
    titreMuted: "pas seulement l'entreprise.",
    subtitle:
      "Andoxa parcourt le web pour identifier les décideurs par intitulé de poste, taille d'entreprise, secteur et localisation, et renvoie des coordonnées prêtes pour l'outbound. Sans abonnement data hors de prix, sans recherche manuelle.",
    checklist: [
      "Recherche par intitulé de poste, séniorité, département et mots-clés de la bio",
      "Filtre par taille d'entreprise, secteur et localisation simultanément",
      "Emails et téléphones vérifiés livrés avec les données de profil",
      "Export direct vers ton CRM ou ton outil de séquences",
    ],
    query:
      "Head of Growth ou VP Marketing dans des SaaS B2B français de 50 à 200 employés ayant levé en 2024",
    count: "218",
    cols: ["#", "Nom", "Poste", "Entreprise", "Ville", "Email"],
    people: [
      { name: "Camille Laurent", title: "VP Marketing", company: "PayFit", location: "Paris", email: "c.laurent@payfit.com" },
      { name: "Thomas Girard", title: "Head of Growth", company: "Spendesk", location: "Paris", email: "t.girard@spendesk.com" },
      { name: "Sofia Benali", title: "VP Marketing", company: "Qonto", location: "Paris", email: "s.benali@qonto.com" },
      { name: "Julien Faure", title: "Head of Growth", company: "Swile", location: "Lyon", email: "j.faure@swile.co" },
    ],
  },
  en: {
    eyebrow: "Product / People search",
    titre: "Find the right person,",
    titreMuted: "not just the company.",
    subtitle:
      "Andoxa searches the web to identify decision-makers by job title, company size, industry and location, and returns contact details ready for outbound. No expensive data subscription, no manual searching.",
    checklist: [
      "Search by job title, seniority, department and bio keywords",
      "Filter by company size, industry and location at once",
      "Verified emails and phones delivered with profile data",
      "Export straight to your CRM or sequencer",
    ],
    query:
      "Head of Growth or VP Marketing at US B2B SaaS companies with 50 to 200 employees that raised in 2024",
    count: "218",
    cols: ["#", "Name", "Title", "Company", "Location", "Email"],
    people: [
      { name: "Sarah Chen", title: "VP Marketing", company: "Ramp", location: "San Francisco", email: "s.chen@ramp.com" },
      { name: "Chris Matteo", title: "Head of Growth", company: "Deel", location: "New York", email: "chris@deel.com" },
      { name: "Anna Rodriguez", title: "VP Marketing", company: "Rippling", location: "San Francisco", email: "anna@rippling.com" },
      { name: "Darius Elliot", title: "Head of Growth", company: "Brex", location: "Austin", email: "d.elliot@brex.com" },
    ],
  },
};

function Table({ t, locale }: { t: Content; locale: "fr" | "en" }) {
  const ui = UI[locale];
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
      <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-brand-orange/70" />
            <span className="h-3 w-3 rounded-full bg-warning/70" />
            <span className="h-3 w-3 rounded-full bg-success/70" />
          </div>
          <span className="text-sm font-semibold text-foreground">Andoxa</span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-success" />
          {ui.live}
        </span>
      </div>

      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-blue-tint text-brand-blue">
          <Search className="h-3.5 w-3.5" />
        </span>
        <p className="text-sm italic leading-snug text-foreground/80">
          « {t.query} »
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <span className="text-sm font-semibold text-foreground tabular-nums">
          {t.count} {ui.results}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
          >
            <Download className="h-3.5 w-3.5" />
            {ui.exportBtn}
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md border border-brand-blue/30 bg-brand-blue-tint px-3 py-1.5 text-xs font-medium text-brand-blue transition-colors hover:bg-brand-blue/10"
          >
            <Plus className="h-3.5 w-3.5" />
            {ui.getMore}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-t border-border text-left">
          <thead>
            <tr className="bg-secondary/40 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {t.cols.map((c, i) => (
                <th
                  key={c}
                  className={`${i === 0 ? "w-8 " : ""}px-3 py-2.5 font-semibold${
                    i === t.cols.length - 1 ? " text-brand-blue" : ""
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.people.map((p, i) => (
              <tr
                key={p.email}
                className="border-t border-border text-[13px] last:border-b-0"
              >
                <td className="px-3 py-2.5 text-muted-foreground tabular-nums">
                  {i + 1}
                </td>
                <td className="px-3 py-2.5 font-medium text-foreground">
                  {p.name}
                </td>
                <td className="px-3 py-2.5 text-foreground/80">{p.title}</td>
                <td className="px-3 py-2.5 text-foreground/80">{p.company}</td>
                <td className="px-3 py-2.5 text-muted-foreground">
                  {p.location}
                </td>
                <td className="px-3 py-2.5 text-brand-blue">{p.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function PeopleHero() {
  const locale = useLocale();
  const t = CONTENT[locale];
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage: "url(/topography.svg)",
          backgroundSize: "640px",
          backgroundRepeat: "repeat",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 25%, transparent 25%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 50% 25%, transparent 25%, #000 100%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2 lg:gap-14 lg:pb-24 lg:pt-20">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            {t.eyebrow}
          </p>

          <h1 className="font-display text-4xl font-medium leading-[1.04] tracking-tight text-foreground sm:text-5xl">
            {t.titre}
            <br />
            <span className="text-muted-foreground">{t.titreMuted}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            {t.subtitle}
          </p>

          <ul className="mt-6 space-y-3">
            {t.checklist.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue-tint text-brand-blue">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <span className="text-sm leading-relaxed text-foreground/80">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={localizedHref(WAITLIST_URL, locale)}
              className="group inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-brand-blue/25 transition-all hover:-translate-y-0.5 hover:bg-brand-blue-light hover:shadow-xl hover:shadow-brand-blue/30"
            >
              {UI[locale].waitlist}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-border bg-card px-7 py-3.5 text-base font-medium text-foreground transition-colors hover:bg-accent"
            >
              {UI[locale].demo}
            </a>
          </div>
        </div>

        <div className="lg:pl-2">
          <Table t={t} locale={locale} />
        </div>
      </div>
    </section>
  );
}
