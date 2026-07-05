import { Check } from "lucide-react";
import { SOLUTIONS } from "./data";
import { SectionHeading } from "./section-heading";

export function Solutions() {
  return (
    <section id="solutions" className="scroll-mt-16 bg-accent px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Nos Solutions"
          sub="Des outils puissants conçus pour simplifier et optimiser votre prospection B2B"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {SOLUTIONS.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.title}
                className="rounded-lg border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex rounded-md bg-brand-blue-tint p-2 text-brand-blue">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {sol.title}
                  </h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {sol.desc}
                </p>
                <ul className="flex flex-col gap-1.5">
                  {sol.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-3.5 w-3.5 shrink-0 text-success" strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
