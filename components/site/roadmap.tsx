import { PROJECTS } from "./data";
import { SectionHeading } from "./section-heading";

export function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-16 bg-accent px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          title="Projets en Cours"
          sub="Découvrez les nouvelles fonctionnalités sur lesquelles nous travaillons pour améliorer votre expérience"
        />
        <div className="flex flex-col gap-4">
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              className="rounded-lg border border-border bg-card p-5 transition-shadow duration-300 hover:shadow-lg"
            >
              <div className="mb-2 flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-semibold">{p.title}</h3>
                    <span
                      className={
                        "whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold " +
                        (p.status === "En développement"
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground")
                      }
                    >
                      {p.status}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                </div>
                <span className="whitespace-nowrap text-xs text-muted-foreground">
                  ETA : {p.eta}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-brand-blue"
                  style={{ width: `${p.progress}%` }}
                />
              </div>
              <span className="mt-1 block text-xs text-muted-foreground">
                {p.progress}% complété
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
