"use client";

import { ChevronDown, Download, Plus, Search } from "lucide-react";
import { useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

type Row = {
  company: string;
  tool: string;
  signal: string;
  employees: number;
  role: string;
  email: string;
};

const CONTENT = {
  fr: {
    query:
      "Trouve les entreprises sous Salesloft ou Outreach, 100 à 500 employés, avec des signaux de renouvellement de contrat",
    count: "567",
    cols: ["#", "Entreprise", "Outil actuel", "Signal de renouvellement", "Effectif", "Décideur", "Email"],
    rows: [
      { company: "Drift", tool: "Salesloft", signal: "Contrat probable T2", employees: 350, role: "VP Sales Ops", email: "salesops@drift.com" },
      { company: "Sendbird", tool: "Outreach", signal: "Recrute une équipe SDR", employees: 240, role: "Head of Sales", email: "sales@sendbird.com" },
      { company: "Amplitude", tool: "Salesloft", signal: "Pic d'avis", employees: 600, role: "Resp. Sales Ops", email: "ops@amplitude.com" },
      { company: "Mixpanel", tool: "Outreach", signal: "Renouvellement T3", employees: 300, role: "VP Revenue Ops", email: "revops@mixpanel.com" },
      { company: "Hotjar", tool: "Salesloft", signal: "Changement d'effectif", employees: 180, role: "Head of SDR", email: "sdr@hotjar.com" },
      { company: "FullStory", tool: "Outreach", signal: "Nouveau VP Sales", employees: 400, role: "CRO", email: "cro@fullstory.com" },
    ] as Row[],
  },
  en: {
    query:
      "Find companies on Salesloft or Outreach, 100 to 500 employees, with contract renewal signals",
    count: "567",
    cols: ["#", "Company", "Current tool", "Renewal signal", "Headcount", "Decision-maker", "Email"],
    rows: [
      { company: "Drift", tool: "Salesloft", signal: "Likely Q2 contract", employees: 350, role: "VP Sales Ops", email: "salesops@drift.com" },
      { company: "Sendbird", tool: "Outreach", signal: "Hiring an SDR team", employees: 240, role: "Head of Sales", email: "sales@sendbird.com" },
      { company: "Amplitude", tool: "Salesloft", signal: "Review spike", employees: 600, role: "Sales Ops Lead", email: "ops@amplitude.com" },
      { company: "Mixpanel", tool: "Outreach", signal: "Q3 renewal", employees: 300, role: "VP Revenue Ops", email: "revops@mixpanel.com" },
      { company: "Hotjar", tool: "Salesloft", signal: "Headcount change", employees: 180, role: "Head of SDR", email: "sdr@hotjar.com" },
      { company: "FullStory", tool: "Outreach", signal: "New VP of Sales", employees: 400, role: "CRO", email: "cro@fullstory.com" },
    ] as Row[],
  },
};

export function CompetitorDemo() {
  const locale = useLocale();
  const t = CONTENT[locale];
  const ui = UI[locale];
  return (
    <section className="bg-background px-6 pb-20">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
        {/* Barre de fenêtre */}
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

        {/* Requête */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-blue-tint text-brand-blue">
            <Search className="h-3.5 w-3.5" />
          </span>
          <p className="truncate text-sm italic text-foreground/80">
            « {t.query} »
          </p>
        </div>

        {/* Barre d'outils */}
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-foreground tabular-nums">
              {t.count} {ui.results}
            </span>
            <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
              {ui.sort} <ChevronDown className="h-3.5 w-3.5" />
            </span>
          </div>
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

        {/* Tableau */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-t border-border text-left">
            <thead>
              <tr className="bg-secondary/40 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t.cols.map((c, i) => (
                  <th
                    key={c}
                    className={`${i === 0 ? "w-10 " : ""}px-4 py-2.5 font-semibold${
                      i === 2 ? " text-brand-blue" : ""
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r, i) => (
                <tr
                  key={r.company}
                  className="border-t border-border text-sm last:border-b-0"
                >
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {r.company}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center rounded-full bg-brand-blue-tint px-2.5 py-0.5 text-xs font-medium text-brand-blue">
                      {r.tool}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground/80">{r.signal}</td>
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {r.employees}
                  </td>
                  <td className="px-4 py-3 text-foreground/80">{r.role}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
