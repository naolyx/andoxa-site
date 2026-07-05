import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { TechHero } from "@/components/site/tech-hero";
import { TechDemo } from "@/components/site/tech-demo";
import { TechCoverage } from "@/components/site/tech-coverage";
import { TechUseCases } from "@/components/site/tech-usecases";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Détection de stack technique, Andoxa",
  description:
    "Trouve les entreprises selon ce qu'elles utilisent déjà. Andoxa détecte 10 000+ technologies, des CRM aux processeurs de paiement, le filtre ICP ultime.",
};

export default function DetectionStackTechniquePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <TechHero />
        <TechDemo />
        <TechCoverage />
        <TechUseCases />
      </main>
      <Closing />
    </div>
  );
}
