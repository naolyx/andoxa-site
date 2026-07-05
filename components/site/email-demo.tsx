"use client";

import { Check, ChevronDown, Download, Plus, Search } from "lucide-react";
import { useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

type Row = {
  company: string;
  name: string;
  title: string;
  email: string;
  source: string;
};

const CONTENT = {
  fr: {
    query:
      "Trouve l'email du VP Sales dans chaque fintech parisienne de 100 à 500 employés",
    count: "94",
    cols: ["#", "Entreprise", "Nom", "Poste", "Email", "Vérifié", "Source"],
    valid: "Valide",
    rows: [
      { company: "Qonto", name: "Julie Moreau", title: "VP Sales", email: "j.moreau@qonto.com", source: "MX lookup" },
      { company: "Spendesk", name: "Antoine Rey", title: "VP Sales", email: "a.rey@spendesk.com", source: "Motif domaine" },
      { company: "Swan", name: "Nadia Haddad", title: "Head of Sales", email: "n.haddad@swan.io", source: "MX lookup" },
      { company: "Pennylane", name: "Thomas Blanc", title: "VP Sales", email: "t.blanc@pennylane.com", source: "Catch-all" },
      { company: "Alma", name: "Léa Girard", title: "VP Sales", email: "l.girard@getalma.eu", source: "MX lookup" },
      { company: "Defacto", name: "Marco Bianchi", title: "VP Sales", email: "m.bianchi@defacto.com", source: "Motif domaine" },
    ] as Row[],
  },
  en: {
    query:
      "Find the VP of Sales email at every fintech company in NYC with 100 to 500 employees",
    count: "94",
    cols: ["#", "Company", "Name", "Title", "Email", "Verified", "Source"],
    valid: "Valid",
    rows: [
      { company: "Brex", name: "Sarah Chen", title: "VP Sales", email: "s.chen@brex.com", source: "MX lookup" },
      { company: "Ramp", name: "James Park", title: "VP Sales", email: "jpark@ramp.com", source: "Domain pattern" },
      { company: "Mercury", name: "Ana Rodriguez", title: "Head of Sales", email: "ana@mercury.com", source: "MX lookup" },
      { company: "Pipe", name: "Tom Wilson", title: "VP Sales", email: "twilson@pipe.com", source: "Catch-all" },
      { company: "Plaid", name: "Lena Fischer", title: "VP Sales", email: "l.fischer@plaid.com", source: "MX lookup" },
      { company: "Marqeta", name: "Marco Bianchi", title: "VP Sales", email: "marco@marqeta.com", source: "Domain pattern" },
    ] as Row[],
  },
};

export function EmailDemo() {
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
          <table className="w-full min-w-[820px] border-t border-border text-left">
            <thead>
              <tr className="bg-secondary/40 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t.cols.map((c, i) => (
                  <th
                    key={c}
                    className={`${i === 0 ? "w-10 " : ""}px-4 py-2.5 font-semibold${
                      i === 4 ? " text-brand-blue" : ""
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
                  key={r.email}
                  className="border-t border-border text-sm last:border-b-0"
                >
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {r.company}
                  </td>
                  <td className="px-4 py-3 text-foreground/80">{r.name}</td>
                  <td className="px-4 py-3 text-foreground/80">{r.title}</td>
                  <td className="px-4 py-3 text-brand-blue">{r.email}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 font-medium text-success">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      {t.valid}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{r.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
