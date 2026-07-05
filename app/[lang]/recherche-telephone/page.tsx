import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { PhoneHero } from "@/components/site/phone-hero";
import { PhoneDemo } from "@/components/site/phone-demo";
import { PhoneWaterfall } from "@/components/site/phone-waterfall";
import { PhoneBenefits } from "@/components/site/phone-benefits";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Recherche de téléphone, Andoxa",
  description:
    "Numéros mobiles validés avec 90 %+ de couverture. Andoxa combine 9 fournisseurs dans un waterfall jusqu'à trouver une ligne directe, vérifiée et formatée.",
};

export default function RechercheTelephonePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PhoneHero />
        <PhoneDemo />
        <PhoneWaterfall />
        <PhoneBenefits />
      </main>
      <Closing />
    </div>
  );
}
