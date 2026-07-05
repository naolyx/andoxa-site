"use client";

import { ChevronDown, Download, Plus, Search, Star } from "lucide-react";
import { useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

type Row = {
  business: string;
  owner: string;
  phone: string;
  rating: string;
  reviews: number;
  city: string;
};

const CONTENT = {
  fr: {
    query:
      "Trouve les plombiers à Lyon avec 4★ minimum sur Google et au moins 20 avis",
    count: "847",
    cols: ["#", "Commerce", "Dirigeant", "Téléphone", "Note", "Avis", "Ville"],
    rows: [
      { business: "Plomberie du Rhône", owner: "Marc Girard", phone: "+33 4 72 10 88 04", rating: "4,8", reviews: 312, city: "Lyon" },
      { business: "AquaLyon Services", owner: "Sophie Bernard", phone: "+33 4 78 55 21 09", rating: "4,6", reviews: 89, city: "Villeurbanne" },
      { business: "Dépann'Eau Express", owner: "Karim Haddad", phone: "+33 6 12 44 87 33", rating: "4,9", reviews: 201, city: "Lyon" },
      { business: "SanitAir Confort", owner: "Julien Faure", phone: "+33 4 72 33 09 76", rating: "4,5", reviews: 67, city: "Vénissieux" },
      { business: "Plombier Croix-Rousse", owner: "Léa Moreau", phone: "+33 6 88 21 45 10", rating: "4,7", reviews: 143, city: "Lyon" },
    ] as Row[],
  },
  en: {
    query:
      "Find plumbing companies in Houston with 4★ minimum on Google and at least 20 reviews",
    count: "847",
    cols: ["#", "Business", "Owner", "Phone", "Rating", "Reviews", "City"],
    rows: [
      { business: "Houston Plumbing Pros", owner: "Carlos Rivera", phone: "+1 (713) 555-0182", rating: "4.8", reviews: 312, city: "Houston" },
      { business: "Bayou City Plumbers", owner: "David Lee", phone: "+1 (281) 555-0734", rating: "4.6", reviews: 89, city: "Katy" },
      { business: "Texas Drain Experts", owner: "Mark Thompson", phone: "+1 (713) 555-0415", rating: "4.9", reviews: 201, city: "Houston" },
      { business: "Greenway Plumbing", owner: "Tony Garcia", phone: "+1 (832) 555-0867", rating: "4.5", reviews: 67, city: "Sugar Land" },
      { business: "Gulf Coast Plumbing", owner: "Steve Walsh", phone: "+1 (713) 555-0109", rating: "4.7", reviews: 143, city: "Pearland" },
    ] as Row[],
  },
};

export function LocalDemo() {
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
          <table className="w-full min-w-[720px] border-t border-border text-left">
            <thead>
              <tr className="bg-secondary/40 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {t.cols.map((c, i) => (
                  <th
                    key={c}
                    className={`${i === 0 ? "w-10 " : ""}px-4 py-2.5 font-semibold`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r, i) => (
                <tr
                  key={r.business}
                  className="border-t border-border text-sm last:border-b-0"
                >
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {r.business}
                  </td>
                  <td className="px-4 py-3 text-foreground/80">{r.owner}</td>
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {r.phone}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 font-medium text-foreground tabular-nums">
                      {r.rating}
                      <Star className="h-3.5 w-3.5 fill-brand-orange text-brand-orange" />
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {r.reviews}
                  </td>
                  <td className="px-4 py-3 text-foreground/80">{r.city}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
