"use client";

import { ChevronDown, Download, Plus, Search } from "lucide-react";
import { useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

type Row = {
  company: string;
  crm: string;
  support: string;
  payments: string;
  analytics: string;
  employees: number;
};

const ROWS: Row[] = [
  { company: "Typeform", crm: "HubSpot", support: "Intercom", payments: "Stripe", analytics: "Amplitude", employees: 180 },
  { company: "Loom", crm: "HubSpot", support: "Intercom", payments: "Stripe", analytics: "Mixpanel", employees: 300 },
  { company: "Fellow", crm: "HubSpot", support: "Intercom", payments: "Stripe", analytics: "Segment", employees: 75 },
  { company: "Maze", crm: "HubSpot", support: "Intercom", payments: "Stripe", analytics: "Amplitude", employees: 110 },
  { company: "Canny", crm: "HubSpot", support: "Intercom", payments: "Stripe", analytics: "Heap", employees: 55 },
  { company: "Dovetail", crm: "HubSpot", support: "Intercom", payments: "Stripe", analytics: "Mixpanel", employees: 140 },
];

const CONTENT = {
  fr: {
    query:
      "Trouve les SaaS B2B utilisant HubSpot CRM, Intercom et Stripe avec 50 à 300 employés",
    count: "421",
    cols: ["#", "Entreprise", "CRM", "Support", "Paiement", "Analytics", "Effectif"],
  },
  en: {
    query:
      "Find B2B SaaS companies using HubSpot CRM, Intercom and Stripe with 50 to 300 employees",
    count: "421",
    cols: ["#", "Company", "CRM", "Support", "Payments", "Analytics", "Headcount"],
  },
};

export function TechDemo() {
  const locale = useLocale();
  const t = CONTENT[locale];
  const ui = UI[locale];
  return (
    <section className="bg-background px-6 pb-20">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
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
          <p className="truncate text-sm italic text-foreground/80">
            « {t.query} »
          </p>
        </div>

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

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] border-t border-border text-left">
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
              {ROWS.map((r, i) => (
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
                  <td className="px-4 py-3 text-brand-blue">{r.crm}</td>
                  <td className="px-4 py-3 text-foreground/80">{r.support}</td>
                  <td className="px-4 py-3 text-foreground/80">{r.payments}</td>
                  <td className="px-4 py-3 text-foreground/80">{r.analytics}</td>
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {r.employees}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
