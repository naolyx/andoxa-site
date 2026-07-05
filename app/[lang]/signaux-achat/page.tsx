import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { SignalsHero } from "@/components/site/signals-hero";
import { SignalsList } from "@/components/site/signals-list";
import { SignalsUseCases } from "@/components/site/signals-usecases";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Signaux d'achat, Andoxa",
  description:
    "Trouve les entreprises selon ce qu'elles font maintenant : recrutements, levées de fonds, changements de stack et activité sociale. Andoxa repère tes prospects au bon moment.",
};

export default function SignauxAchatPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <SignalsHero />
        <SignalsList />
        <SignalsUseCases />
      </main>
      <Closing />
    </div>
  );
}
