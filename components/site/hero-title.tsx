"use client";

import { motion } from "motion/react";
import { GradientText } from "@/components/ui/gradient-text";
import { useLocale } from "./locale-link";

// Dégradé de bleus Andoxa (boucle sans couture : mêmes couleurs à 0% et 100%).
const BLUE_GRADIENT =
  "linear-gradient(90deg, #0052D9 0%, #1A6AFF 25%, #5C93FF 50%, #1A6AFF 75%, #0052D9 100%)";

const TITLE_CLASSES =
  "font-display text-3xl font-medium leading-[1.05] tracking-tight text-foreground justify-center sm:flex-nowrap sm:whitespace-nowrap sm:text-[clamp(1.75rem,4.4vw,3.75rem)]";

// Contenu par locale : mots animés + dernier mot en gradient + titre SEO.
const CONTENT = {
  fr: {
    words: ["Trouve", "tes", "clients"],
    gradient: "parfaits.",
    sr: "Trouve tes clients parfaits.",
  },
  en: {
    words: ["Find", "your", "perfect"],
    gradient: "customers.",
    sr: "Find your perfect customers.",
  },
} as const;

const STEP_DELAY = 120; // ms entre chaque mot

// Animation d'entrée (blur-in).
const ENTER_INITIAL = { filter: "blur(10px)", opacity: 0, y: -50 };
const ENTER_ANIMATE = {
  filter: ["blur(10px)", "blur(5px)", "blur(0px)"],
  opacity: [0, 0.5, 1],
  y: [-50, 5, 0],
};
const enterTransition = (index: number) => ({
  duration: 0.7,
  times: [0, 0.5, 1],
  delay: (index * STEP_DELAY) / 1000,
});

const WORD_STYLE = {
  display: "inline-block",
  willChange: "transform, filter, opacity",
} as const;

export function HeroTitle() {
  const t = CONTENT[useLocale()];

  return (
    <>
      {/* Titre réel pour le SEO / accessibilité */}
      <h1 className="sr-only">{t.sr}</h1>

      {/* Version animée (décorative) — le gradient est présent dès le départ,
          l'animation d'entrée (blur-in) se joue par-dessus. */}
      <p aria-hidden="true" className={`flex flex-wrap ${TITLE_CLASSES}`}>
        {t.words.map((word, i) => (
          <motion.span
            key={word}
            className="mr-[0.28em]"
            initial={ENTER_INITIAL}
            animate={ENTER_ANIMATE}
            transition={enterTransition(i)}
            style={WORD_STYLE}
          >
            {word}
          </motion.span>
        ))}
        <motion.span
          initial={ENTER_INITIAL}
          animate={ENTER_ANIMATE}
          transition={enterTransition(t.words.length)}
          style={WORD_STYLE}
        >
          <GradientText text={t.gradient} gradient={BLUE_GRADIENT} />
        </motion.span>
      </p>
    </>
  );
}
