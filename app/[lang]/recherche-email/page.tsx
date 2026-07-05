import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { EmailHero } from "@/components/site/email-hero";
import { EmailDemo } from "@/components/site/email-demo";
import { EmailVerification } from "@/components/site/email-verification";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Recherche d'email, Andoxa",
  description:
    "Trouve des emails vérifiés, zéro angoisse de bounce. Andoxa teste chaque adresse contre le serveur de mail avant de te la livrer.",
};

export default function RechercheEmailPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <EmailHero />
        <EmailDemo />
        <EmailVerification />
      </main>
      <Closing />
    </div>
  );
}
