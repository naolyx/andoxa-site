"use client";

import { Download, Plus, Search } from "lucide-react";
import { useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

type Row = {
  company: string;
  domain: string;
  email: string;
  stack: string;
  funding: string;
  employees: number;
};

const CONTENT = {
  fr: {
    query:
      "Enrichissement de 847 lignes d'entreprises : ajout emails, stack technique et données de financement",
    count: "847",
    cols: ["#", "Entreprise", "Domaine", "Email", "Stack technique", "Financement", "Effectif"],
    rows: [
      { company: "Notion", domain: "notion.so", email: "ops@notion.so", stack: "AWS, Stripe, Segment", funding: "Série C", employees: 450 },
      { company: "Linear", domain: "linear.app", email: "team@linear.app", stack: "GCP, Figma, Slack", funding: "Série B", employees: 90 },
      { company: "Loom", domain: "loom.com", email: "hello@loom.com", stack: "AWS, Intercom, HubSpot", funding: "Racheté", employees: 300 },
      { company: "Figma", domain: "figma.com", email: "press@figma.com", stack: "AWS, Salesforce", funding: "Racheté", employees: 800 },
      { company: "Coda", domain: "coda.io", email: "team@coda.io", stack: "GCP, Stripe, Salesforce", funding: "Série D", employees: 200 },
      { company: "Craft", domain: "craft.do", email: "hi@craft.do", stack: "AWS, Intercom", funding: "Série A", employees: 45 },
    ] as Row[],
  },
  en: {
    query:
      "Enriching 847 company rows: adding emails, tech stack and funding data",
    count: "847",
    cols: ["#", "Company", "Domain", "Email", "Tech stack", "Funding", "Headcount"],
    rows: [
      { company: "Notion", domain: "notion.so", email: "ops@notion.so", stack: "AWS, Stripe, Segment", funding: "Series C", employees: 450 },
      { company: "Linear", domain: "linear.app", email: "team@linear.app", stack: "GCP, Figma, Slack", funding: "Series B", employees: 90 },
      { company: "Loom", domain: "loom.com", email: "hello@loom.com", stack: "AWS, Intercom, HubSpot", funding: "Acquired", employees: 300 },
      { company: "Figma", domain: "figma.com", email: "press@figma.com", stack: "AWS, Salesforce", funding: "Acquired", employees: 800 },
      { company: "Coda", domain: "coda.io", email: "team@coda.io", stack: "GCP, Stripe, Salesforce", funding: "Series D", employees: 200 },
      { company: "Craft", domain: "craft.do", email: "hi@craft.do", stack: "AWS, Intercom", funding: "Series A", employees: 45 },
    ] as Row[],
  },
};

export function CsvDemo() {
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
          <table className="w-full min-w-[860px] border-t border-border text-left">
            <thead>
              <tr className="bg-secondary/40 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t.cols.map((c, i) => (
                  <th
                    key={c}
                    className={`${i === 0 ? "w-10 " : ""}px-4 py-2.5 font-semibold${
                      i === 3 ? " text-brand-blue" : ""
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
                  <td className="px-4 py-3 text-muted-foreground">{r.domain}</td>
                  <td className="px-4 py-3 text-brand-blue">{r.email}</td>
                  <td className="px-4 py-3 text-foreground/80">{r.stack}</td>
                  <td className="px-4 py-3 text-foreground/80">{r.funding}</td>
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
