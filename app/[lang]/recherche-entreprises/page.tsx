import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { CompanyHero } from "@/components/site/company-hero";
import { CompanyDemo } from "@/components/site/company-demo";
import { CompanyData } from "@/components/site/company-data";
import { CompanyUseCases } from "@/components/site/company-usecases";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Recherche d'entreprises, Andoxa",
  description:
    "Des millions d'entreprises, une seule requête en langage naturel. Andoxa renvoie une liste priorisée avec effectif, secteur, localisation, croissance et levées de fonds.",
};

export default function RechercheEntreprisesPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <CompanyHero />
        <CompanyDemo />
        <CompanyData />
        <CompanyUseCases />
      </main>
      <Closing />
    </div>
  );
}
