import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { CompetitorHero } from "@/components/site/competitor-hero";
import { CompetitorDemo } from "@/components/site/competitor-demo";
import { CompetitorCapabilities } from "@/components/site/competitor-capabilities";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Veille concurrentielle, Andoxa",
  description:
    "Trouve les clients de tes concurrents et convertis-les. Andoxa détecte leur stack, surveille les avis et les signaux de renouvellement pour bâtir des listes de déplacement ciblées.",
};

export default function VeilleConcurrentiellePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <CompetitorHero />
        <CompetitorDemo />
        <CompetitorCapabilities />
      </main>
      <Closing />
    </div>
  );
}
