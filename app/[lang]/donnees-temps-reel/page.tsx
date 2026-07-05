import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { RealtimeHero } from "@/components/site/realtime-hero";
import { RealtimeSteps } from "@/components/site/realtime-steps";
import { RealtimeDemo } from "@/components/site/realtime-demo";
import { RealtimeBenefits } from "@/components/site/realtime-benefits";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Données en temps réel, Andoxa",
  description:
    "Recherche en direct, pas une base vieille de 6 mois. Andoxa interroge le web réel en temps réel à chaque recherche, la donnée reflète la réalité d'aujourd'hui.",
};

export default function DonneesTempsReelPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <RealtimeHero />
        <RealtimeSteps />
        <RealtimeDemo />
        <RealtimeBenefits />
      </main>
      <Closing />
    </div>
  );
}
