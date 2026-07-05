import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { PeopleHero } from "@/components/site/people-hero";
import { PeopleCapabilities } from "@/components/site/people-capabilities";
import { PeopleUseCases } from "@/components/site/people-usecases";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Recherche de personnes, Andoxa",
  description:
    "Trouve la bonne personne, pas seulement l'entreprise. Andoxa identifie les décideurs par poste, secteur et localisation, avec emails et téléphones vérifiés prêts pour l'outbound.",
};

export default function RecherchePersonnesPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PeopleHero />
        <PeopleCapabilities />
        <PeopleUseCases />
      </main>
      <Closing />
    </div>
  );
}
