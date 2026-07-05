"use client";

/* ============================================================================
 * ⚠️  PLACEHOLDER TEMPORAIRE, À REMPLACER PAR LE VRAI COMPOSANT CLAUDE DESIGN
 * ----------------------------------------------------------------------------
 * Le vrai champ « Champ Hero Andoxa.dc.html »
 * (projet 00ef7ba7-1476-48ab-b216-5c903a0d4fe5) N'A PAS pu être importé :
 * le MCP claude_design n'est pas authentifiable dans cet environnement et le
 * fichier est absent du disque. Ce composant reproduit les specs décrites
 * (grand champ, animation machine à écrire, bouton flèche bleue, icône +,
 * dropdown de suggestions au focus) MAIS n'est PAS le composant officiel.
 *
 * POUR INTÉGRER LE VRAI COMPOSANT :
 *   1. Remplacer le rendu ci-dessous par le composant importé, tel quel.
 *   2. Lui passer `onSubmit={handleSubmit}` (déjà câblé → section waitlist).
 * L'interface publique (prop `onSubmit`) reste identique : <Hero /> ne change pas.
 * ========================================================================== */

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { localizedHref, useLocale } from "./locale-link";

// Puces colorées de l'aperçu (style des tableaux in-app Andoxa).
const TONE = {
  green: "bg-green-100 text-green-700",
  amber: "bg-amber-100 text-amber-700",
  blue: "bg-brand-blue-tint text-brand-blue",
} as const;

type Suggestion = {
  query: string;
  label: string;
  rows: { chip: string; tone: keyof typeof TONE; name: string }[];
};

// Contenu par locale : animation machine à écrire + suggestions + aria-label.
// EN = repositionnement US (villes/secteurs américains, notes en « . »).
const CONTENT: Record<
  "fr" | "en",
  { aria: string; examples: string[]; suggestions: Suggestion[] }
> = {
  fr: {
    aria: "Décris ton client idéal",
    examples: [
      "Agences web de 2 à 10 salariés qui recrutent un commercial en Île-de-France",
      "Restaurants avec une note Google inférieure à 4 étoiles et sans site web à Lyon",
      "Salons de coiffure ouverts il y a moins de 6 mois dans le Grand Paris",
      "Artisans du bâtiment en croissance d'effectif et bien notés à Bordeaux",
      "Cabinets comptables sans avis clients récents et moins de 20 salariés",
      "E-commerces qui ont récemment levé des fonds et recrutent en marketing",
    ],
    suggestions: [
      {
        query:
          "Restaurants de Lyon avec une note Google sous 4 étoiles et sans site web",
        label: "Commerces locaux à fort potentiel",
        rows: [
          { chip: "★ 3,4", tone: "amber", name: "Le Central · sans site" },
          { chip: "★ 3,7", tone: "amber", name: "Chez Marco · sans site" },
          { chip: "★ 3,2", tone: "amber", name: "La Bonne Table" },
        ],
      },
      {
        query: "Agences web d'Île-de-France qui recrutent un commercial",
        label: "Entreprises en croissance",
        rows: [
          { chip: "92", tone: "green", name: "Studio Lumen · Commercial B2B" },
          { chip: "88", tone: "green", name: "Pixel & Co · Business Dev" },
          { chip: "85", tone: "green", name: "Atelier Nord · Sales" },
        ],
      },
      {
        query: "Entreprises de restauration créées ce mois-ci à Bordeaux",
        label: "Jeunes entreprises à contacter tôt",
        rows: [
          { chip: "Nouv.", tone: "blue", name: "Table du Sud · juil." },
          { chip: "Nouv.", tone: "blue", name: "Le Comptoir 33 · juil." },
          { chip: "Nouv.", tone: "blue", name: "Bistro Garonne" },
        ],
      },
    ],
  },
  en: {
    aria: "Describe your ideal customer",
    examples: [
      "Web agencies with 2 to 10 employees hiring a salesperson in Texas",
      "Restaurants with a Google rating under 4 stars and no website in Chicago",
      "Hair salons opened less than 6 months ago in the Miami area",
      "HVAC contractors growing headcount and well-rated in Phoenix",
      "Accounting firms with no recent reviews and under 20 employees",
      "E-commerce brands that recently raised funding and are hiring in marketing",
    ],
    suggestions: [
      {
        query:
          "Restaurants in Chicago with a Google rating under 4 stars and no website",
        label: "High-potential local businesses",
        rows: [
          { chip: "★ 3.4", tone: "amber", name: "The Corner · no website" },
          { chip: "★ 3.7", tone: "amber", name: "Marco's Grill · no website" },
          { chip: "★ 3.2", tone: "amber", name: "Lakeside Diner" },
        ],
      },
      {
        query: "Web agencies in Texas hiring a salesperson",
        label: "Companies on the rise",
        rows: [
          { chip: "92", tone: "green", name: "Lumen Studio · B2B Sales" },
          { chip: "88", tone: "green", name: "Pixel & Co · Business Dev" },
          { chip: "85", tone: "green", name: "North Works · Sales" },
        ],
      },
      {
        query: "Restaurants that opened this month in Austin",
        label: "New businesses to reach early",
        rows: [
          { chip: "New", tone: "blue", name: "Southern Table · Jul." },
          { chip: "New", tone: "blue", name: "Congress Ave Co · Jul." },
          { chip: "New", tone: "blue", name: "Barton Bistro" },
        ],
      },
    ],
  },
};

// Destination de l'envoi : l'écran « liste d'attente », avec la requête saisie.
const WAITLIST_URL = "/waitlist";

type HeroFieldProps = {
  /** Action au submit. Par défaut : redirige vers l'écran waitlist (avec ?q=). */
  onSubmit?: (query: string) => void;
};

export function HeroField({ onSubmit }: HeroFieldProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = CONTENT[locale];
  const [value, setValue] = useState("");
  const [typed, setTyped] = useState("");
  const [open, setOpen] = useState(false);

  const rootRef = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Animation « machine à écrire » du placeholder.
  useEffect(() => {
    let ex = 0;
    let char = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const examples = t.examples;
    const tick = () => {
      const current = examples[ex];
      if (!deleting) {
        char += 1;
        setTyped(current.slice(0, char));
        if (char === current.length) {
          deleting = true;
          timer = setTimeout(tick, 2200);
          return;
        }
        timer = setTimeout(tick, 40);
      } else {
        char -= 1;
        setTyped(current.slice(0, char));
        if (char === 0) {
          deleting = false;
          ex = (ex + 1) % examples.length;
          // enchaîne tout de suite sur l'alternative suivante (pas de temps mort)
          timer = setTimeout(tick, 180);
          return;
        }
        timer = setTimeout(tick, 18);
      }
    };

    // démarre presque immédiatement pour ne jamais afficher le texte statique
    timer = setTimeout(tick, 120);
    return () => clearTimeout(timer);
  }, [t.examples]);

  // Fermer le dropdown au clic en dehors.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const submit = () => {
    if (onSubmit) {
      onSubmit(value);
      return;
    }
    const q = value.trim();
    const base = localizedHref(WAITLIST_URL, locale);
    router.push(q ? `${base}?q=${encodeURIComponent(q)}` : base);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submit();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const choose = (query: string) => {
    setValue(query);
    setOpen(false);
    textareaRef.current?.focus();
  };

  return (
    <form ref={rootRef} onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="flex min-h-[172px] flex-col rounded-3xl border border-border bg-card p-5 text-left shadow-lg transition-shadow focus-within:border-brand-blue focus-within:shadow-xl focus-within:ring-2 focus-within:ring-brand-blue/20">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={`${typed}▌`}
          rows={2}
          aria-label={t.aria}
          className="w-full flex-1 resize-none bg-transparent text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"
        />
        <div className="mt-4 flex items-center justify-between">
          <span
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground"
          >
            <Plus className="h-5 w-5" />
          </span>
          <button
            type="submit"
            aria-label="Envoyer"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue text-white transition-colors hover:bg-brand-blue-light"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Dropdown de suggestions */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="mt-2 overflow-hidden rounded-2xl border border-border bg-card p-1.5 text-left shadow-lg"
            role="listbox"
          >
            {t.suggestions.map((s) => (
              <button
                key={s.query}
                type="button"
                role="option"
                aria-selected={false}
                onClick={() => choose(s.query)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-muted/60 sm:gap-4 sm:py-2.5"
              >
                <span className="min-w-0 flex-1 truncate text-sm text-foreground sm:whitespace-normal sm:line-clamp-2 sm:leading-snug">
                  {s.query}
                </span>

                {/* Aperçu : mini-UI Andoxa + badge par-dessus (sm+) */}
                <span className="relative hidden h-14 w-64 shrink-0 overflow-hidden rounded-lg border border-border bg-card sm:block">
                  <span className="flex h-full flex-col justify-center gap-1 px-2 py-1.5">
                    {s.rows.map((r, i) => (
                      <span key={i} className="flex items-center gap-1.5">
                        <span
                          className={`shrink-0 rounded px-1 py-px text-[8px] font-semibold leading-none ${TONE[r.tone]}`}
                        >
                          {r.chip}
                        </span>
                        <span className="truncate text-[9px] leading-none text-foreground/70">
                          {r.name}
                        </span>
                      </span>
                    ))}
                  </span>
                  {/* fondu vers le badge */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 w-2/3 bg-gradient-to-l from-card via-card/80 to-transparent"
                  />
                  {/* badge catégorie par-dessus */}
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-neutral-200 px-2.5 py-1 text-[10px] font-medium text-neutral-700 shadow-sm">
                    {s.label}
                  </span>
                </span>

                {/* Badge seul (mobile) */}
                <span className="max-w-[45%] shrink-0 truncate rounded-full bg-neutral-200 px-2 py-1 text-[10px] font-medium text-neutral-700 sm:hidden">
                  {s.label}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
