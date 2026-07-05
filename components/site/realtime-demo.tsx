"use client";

import { ChevronDown, Download, Plus, Search, Star } from "lucide-react";
import { useLocale } from "./locale-link";
import { UI } from "./i18n-ui";

type Row = {
  practice: string;
  owner: string;
  phone: string;
  rating: string;
  reviews: number;
};

const CONTENT = {
  fr: {
    query:
      "Trouve les cabinets dentaires à Paris avec 4,5★ minimum sur Google et au moins 50 avis",
    count: "394",
    cols: ["#", "Cabinet", "Dirigeant", "Téléphone", "Note", "Avis", "Source"],
    source: "Google Maps, en direct",
    rows: [
      { practice: "Cabinet Dentaire Opéra", owner: "Dr. Marie Santini", phone: "+33 1 42 65 01 82", rating: "4,9", reviews: 312 },
      { practice: "Dentaire Bastille", owner: "Dr. Julien Roy", phone: "+33 1 43 55 07 34", rating: "4,7", reviews: 189 },
      { practice: "Clinique Dentaire Marais", owner: "Dr. Chloé Lin", phone: "+33 1 44 61 02 91", rating: "4,8", reviews: 241 },
      { practice: "Cabinet Dentaire Neuilly", owner: "Dr. Ana Fernandes", phone: "+33 1 46 24 04 15", rating: "4,6", reviews: 98 },
      { practice: "Dentaire Montparnasse", owner: "Dr. Michel Tordjman", phone: "+33 1 43 20 08 67", rating: "4,9", reviews: 167 },
    ] as Row[],
  },
  en: {
    query:
      "Find dental practices in Dallas with 4.5★ minimum on Google and at least 50 reviews",
    count: "394",
    cols: ["#", "Practice", "Owner", "Phone", "Rating", "Reviews", "Source"],
    source: "Google Maps, live",
    rows: [
      { practice: "Uptown Dental Studio", owner: "Dr. Sarah Mitchell", phone: "+1 (214) 265-0182", rating: "4.9", reviews: 312 },
      { practice: "Bishop Arts Dental", owner: "Dr. James Reed", phone: "+1 (214) 355-0734", rating: "4.7", reviews: 189 },
      { practice: "Deep Ellum Dental Care", owner: "Dr. Chloe Lin", phone: "+1 (214) 461-0291", rating: "4.8", reviews: 241 },
      { practice: "Preston Hollow Dental", owner: "Dr. Ana Fernandez", phone: "+1 (214) 624-0415", rating: "4.6", reviews: 98 },
      { practice: "Lakewood Family Dental", owner: "Dr. Michael Turner", phone: "+1 (214) 320-0867", rating: "4.9", reviews: 167 },
    ] as Row[],
  },
};

export function RealtimeDemo() {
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
          <table className="w-full min-w-[760px] border-t border-border text-left">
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
                  key={r.practice}
                  className="border-t border-border text-sm last:border-b-0"
                >
                  <td className="px-4 py-3 text-muted-foreground tabular-nums">
                    {i + 1}
                  </td>
                  <td className="px-4 py-3 font-medium text-foreground">
                    {r.practice}
                  </td>
                  <td className="px-4 py-3 text-foreground/80">{r.owner}</td>
                  <td className="px-4 py-3 text-brand-blue tabular-nums">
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
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-success" />
                      {t.source}
                    </span>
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
