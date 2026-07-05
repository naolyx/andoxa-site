import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { ProductDemo } from "@/components/site/product-demo";
import { Sources } from "@/components/site/sources";
import { Enrichment } from "@/components/site/enrichment";
import { Faq } from "@/components/site/faq";
import { Closing } from "@/components/site/closing";

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <ProductDemo />
        <Sources />
        <Enrichment />
        <Faq />
      </main>
      <Closing />
    </div>
  );
}
