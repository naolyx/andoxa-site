import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/site-header";
import { LocalHero } from "@/components/site/local-hero";
import { LocalDemo } from "@/components/site/local-demo";
import { LocalFeatures } from "@/components/site/local-features";
import { Closing } from "@/components/site/closing";

export const metadata: Metadata = {
  title: "Commerces locaux, Andoxa",
  description:
    "Des millions de commerces locaux, absents des bases B2B classiques. Andoxa interroge Google Maps directement pour trouver, qualifier et enrichir tes prospects de proximité.",
};

export default function CommerceLocauxPage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <LocalHero />
        <LocalDemo />
        <LocalFeatures />
      </main>
      <Closing />
    </div>
  );
}
