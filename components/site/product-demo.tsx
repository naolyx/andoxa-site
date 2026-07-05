"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useLocale } from "./locale-link";

// Animations réelles (Design Components Andoxa) hébergées dans /public/demos.
// Chaque .dc.html est une page autonome rendue par son runtime (support.js) ;
// on l'embarque en iframe et on la met à l'échelle depuis 1280×720.
const DEMO_W = 1280;
const DEMO_H = 720;

// `endMs` = moment où l'animation a fini de « jouer » (résultat affiché, plus
// aucune action), calé sur la timeline interne du .dc.html, juste avant sa
// boucle. On enchaîne alors sur la démo suivante avec une transition en flou.
// Les animations existent en FR et en EN (versions US du .dc.html).
const TABS = {
  fr: [
    {
      id: "trouver",
      src: "/demos/Demo 1 - Trouver et qualifier.dc.html",
      endMs: 9500,
    },
    {
      id: "enrichir",
      src: "/demos/Demo 2 - Enrichir et exporter.dc.html",
      endMs: 13000,
    },
  ],
  en: [
    {
      id: "trouver",
      src: "/demos/Demo 1 EN - Find and qualify.dc.html",
      endMs: 9500,
    },
    {
      id: "enrichir",
      src: "/demos/Demo 2 EN - Enrich and export.dc.html",
      endMs: 13000,
    },
  ],
};

// Libellés des onglets par locale.
const LABELS = {
  fr: ["Trouver des leads", "Enrichir les données"],
  en: ["Find leads", "Enrich data"],
};

export function ProductDemo() {
  const locale = useLocale();
  const tabs = TABS[locale];
  const labels = LABELS[locale];
  const sectionRef = useRef<HTMLElement>(null);
  // Ne charge/joue les animations qu'à l'entrée dans le viewport.
  const started = useInView(sectionRef, { once: true, amount: 0.25 });

  const [active, setActive] = useState(0);
  // Incrémenté à chaque (re)lancement → force le remontage de l'iframe,
  // donc l'animation repart de 0 (clic sur un onglet, même déjà actif, ou fin auto).
  const [runId, setRunId] = useState(0);

  // Mise à l'échelle de l'iframe (1280 → largeur réelle du cadre).
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.75);
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () => setScale((el.clientWidth / DEMO_W) * 1.004);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Enchaînement : à la fin de l'animation active, on passe à la suivante.
  useEffect(() => {
    if (!started) return;
    const timer = setTimeout(() => {
      setActive((a) => (a + 1) % tabs.length);
      setRunId((r) => r + 1);
    }, tabs[active].endMs);
    return () => clearTimeout(timer);
  }, [active, runId, started, tabs]);

  const selectTab = (index: number) => {
    setActive(index);
    setRunId((r) => r + 1); // relance depuis le début, même si déjà actif
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-background py-20"
    >
      {/* Topographie très pâle en fond */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage: "url(/topography.svg)",
          backgroundSize: "640px",
          backgroundRepeat: "repeat",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 45%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 45%, #000 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        {/* Onglets, segmented control (pilule coulissante) */}
        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Démonstration produit"
            className="inline-flex rounded-full border border-border bg-secondary/50 p-1"
          >
            {tabs.map((tab, i) => {
              const isActive = i === active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTab(i)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-6 sm:text-base"
                >
                  {isActive && (
                    <motion.span
                      layoutId="demo-tab-pill"
                      className="absolute inset-0 rounded-full bg-card shadow-sm"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {labels[i]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cadre animation (grand), transition en flou entre les démos */}
        <div
          ref={frameRef}
          className="relative w-full overflow-hidden rounded-2xl border border-border bg-[#FAFAF8] shadow-xl"
          style={{ aspectRatio: `${DEMO_W} / ${DEMO_H}` }}
        >
          <AnimatePresence mode="popLayout">
            {started && (
              <motion.iframe
                key={runId}
                src={encodeURI(tabs[active].src)}
                title={labels[active]}
                scrolling="no"
                className="absolute left-0 top-0 border-0"
                style={{
                  width: DEMO_W,
                  height: DEMO_H,
                  scale,
                  transformOrigin: "top left",
                  pointerEvents: "none",
                }}
                initial={{ opacity: 0, filter: "blur(16px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(16px)" }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
