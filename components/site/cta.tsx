import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="waitlist" className="scroll-mt-16 px-6 py-20 text-center">
      <div className="mx-auto max-w-xl">
        <h2 className="mb-3.5 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Prêt à transformer votre prospection ?
        </h2>
        <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
          Rejoignez les Junior-Entreprises qui ont déjà choisi Andoxa pour
          automatiser leur croissance.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md bg-brand-blue px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-blue-light"
          >
            Essai gratuit de 14 jours
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-md border border-border px-7 py-3 text-base font-medium transition-colors hover:bg-accent"
          >
            Planifier une démo
          </a>
        </div>
      </div>
    </section>
  );
}
