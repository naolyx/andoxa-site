import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { CsvHero } from "@/components/site/csv-hero";
import { CsvSteps } from "@/components/site/csv-steps";
import { CsvDemo } from "@/components/site/csv-demo";
import { CsvDataPoints } from "@/components/site/csv-datapoints";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Enrichissement CSV, Andoxa",
  description:
    "Importe ta liste, récupère-la complète. Andoxa enrichit chaque ligne, emails, téléphones, stack technique, effectif, financement et signaux d'achat, en moins de 60 secondes pour 100 lignes.",
};

export default function EnrichissementCsvPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <CsvHero />
        <CsvSteps />
        <CsvDemo />
        <CsvDataPoints />
      </main>
      <Closing />
    </div>
  );
}
