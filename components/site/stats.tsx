import { STATS } from "./data";

export function Stats() {
  return (
    <section className="px-6 py-14">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 rounded-xl border border-border bg-card px-6 py-8 shadow-sm md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-2xl font-extrabold tracking-tight text-brand-blue sm:text-3xl">
              {s.val}
            </div>
            <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
