import { Check } from "lucide-react";
import { PRICING } from "./data";
import { SectionHeading } from "./section-heading";

export function Pricing() {
  return (
    <section id="tarification" className="scroll-mt-16 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          title="Tarification Simple"
          sub="Choisissez le plan qui correspond à vos besoins. Pas de frais cachés, annulation possible à tout moment."
        />
        <div className="grid items-start gap-5 md:grid-cols-3">
          {PRICING.map((plan) => (
            <div
              key={plan.name}
              className={
                "relative rounded-lg border bg-card p-6 " +
                (plan.popular
                  ? "border-brand-blue shadow-xl md:scale-[1.04]"
                  : "border-border")
              }
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-blue px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                  Plus populaire
                </div>
              )}
              <div className="mb-5 text-center">
                <div className="mb-2 text-base font-semibold">{plan.name}</div>
                <div>
                  <span className="text-3xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {plan.period}
                  </span>
                </div>
                <div className="mt-1.5 text-sm text-muted-foreground">
                  {plan.desc}
                </div>
              </div>
              <ul className="mb-5 flex flex-col gap-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-3.5 w-3.5 shrink-0 text-success" strokeWidth={3} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={
                  "block rounded-md px-4 py-2.5 text-center text-sm font-semibold transition-colors " +
                  (plan.popular
                    ? "bg-brand-blue text-white hover:bg-brand-blue-light"
                    : "border border-border hover:bg-accent")
                }
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
