import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { EcommerceHero } from "@/components/site/ecommerce-hero";
import { EcommerceCoverage } from "@/components/site/ecommerce-coverage";
import { EcommerceUseCases } from "@/components/site/ecommerce-usecases";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Données e-commerce, Andoxa",
  description:
    "Trouve les marques Shopify avant tes concurrents. Andoxa cherche les boutiques par catégorie, CA estimé, stack d'apps et signaux de croissance, avec le contact du fondateur.",
};

export default function DonneesEcommercePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <EcommerceHero />
        <EcommerceCoverage />
        <EcommerceUseCases />
      </main>
      <Closing />
    </div>
  );
}
