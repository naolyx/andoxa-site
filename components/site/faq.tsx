"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useLocale } from "./locale-link";

type Item = { q: string; a: ReactNode };

const ITEMS_FR: Item[] = [
  {
    q: "Qu'est-ce qu'Andoxa ?",
    a: "Une plateforme de prospection propulsée par l'IA. Décris ton client idéal en langage naturel et Andoxa cherche à travers nos sources de données pour te livrer des leads vérifiés et enrichis. Fonctionne pour le B2B, les commerces locaux et les marchés de niche qu'Apollo et ZoomInfo ne couvrent pas.",
  },
  {
    q: "Pourquoi je ne trouve pas les commerces locaux dans Apollo ou ZoomInfo ?",
    a: "Apollo et ZoomInfo sont construits avant tout autour des profils sociaux et de la firmographie des grandes entreprises : ils passent à côté de millions de petites entreprises, artisans et prestataires de services locaux absents des bases traditionnelles. Andoxa est conçu spécifiquement pour combler ces manques, en s'appuyant sur Google Maps, les registres officiels, les annuaires locaux et les données web en temps réel pour trouver des entreprises que les bases B2B classiques n'indexent tout simplement pas.",
  },
  {
    q: "En quoi Andoxa est différent d'Apollo, ZoomInfo ou Clay ?",
    a: (
      <ul className="space-y-2">
        <li>
          <span className="font-medium text-foreground">Moins cher :</span>{" "}
          forfaits payants à partir de 29 €/mois.
        </li>
        <li>
          <span className="font-medium text-foreground">Plus simple :</span> tu
          démarres avec une seule requête, sans filtres, opérateurs booléens ni
          nouvel outil à apprendre.
        </li>
        <li>
          <span className="font-medium text-foreground">Même profondeur :</span>{" "}
          on intègre les mêmes types de sources que Clay, sans sacrifier la
          simplicité.
        </li>
      </ul>
    ),
  },
  {
    q: "Quelles sources de données Andoxa utilise ?",
    a: "Andoxa agrège plus de 15 sources : données de commerces locaux Google Maps, plus de 69 M de profils d'entreprises sociaux, offres d'emploi, données de stack technique, boutiques Shopify et WooCommerce, registres officiels, bases de levées de fonds, et vérification email et téléphone en temps réel. Cette combinaison donne à Andoxa une forte couverture des entreprises tech comme des activités non-tech : artisans, restaurants, cabinets dentaires, concessions auto…",
  },
  {
    q: "Quelle est la fiabilité des coordonnées ?",
    a: "Les emails sont fiables à plus de 95 %. Andoxa enrichit en waterfall sur plusieurs fournisseurs et vérifie en temps réel. Les numéros de téléphone sont validés de la même façon.",
  },
  {
    q: "Quels types d'entreprises je peux prospecter ?",
    a: "Andoxa fonctionne sur tous les secteurs. Cas d'usage courants : artisans et services à domicile (CVC, plomberie, couverture, dératisation, paysagisme), restaurateurs, dentistes, concessionnaires auto, marques e-commerce, gérants de salles de sport… Tu peux chercher par secteur, localisation, taille, recrutement, levée de fonds, ou n'importe quelle combinaison, décris simplement ce que tu cherches.",
  },
  {
    q: "Puis-je importer mes propres données pour trouver des prospects similaires ?",
    a: "Oui. Importe un CSV de tes clients actuels et Andoxa analyse les schémas, secteur, taille, localisation, modèle économique, pour construire un profil de client idéal. Il trouve ensuite des milliers d'entreprises similaires, note chacune selon son adéquation, et te renvoie une liste enrichie avec des contacts vérifiés.",
  },
  {
    q: "Comment fonctionne le système de crédits ?",
    a: "Andoxa facture à l'étape, pas au forfait fixe par ligne, les récupérations, vérifications par IA, recherches web et enrichissements consomment chacun des crédits différents. Les forfaits démarrent à 29 €/mois pour 2 000 crédits, et le coût effectif par crédit baisse sur les forfaits plus importants. Consulte la page « comment fonctionnent les crédits » pour le détail complet.",
  },
  {
    q: "Andoxa peut-il trouver des dirigeants de commerces locaux type CVC, plomberie ou couverture ?",
    a: "Oui, c'est l'un des points forts d'Andoxa. Les outils de prospection classiques couvrent mal les services à domicile, artisans et commerces locaux. Andoxa combine les données Google Maps, les registres officiels, les offres d'emploi et le web scraping pour trouver des entreprises de CVC, plombiers, couvreurs, sociétés de dératisation, paysagistes… avec les coordonnées vérifiées du dirigeant.",
  },
];

const ITEMS_EN: Item[] = [
  {
    q: "What is Andoxa?",
    a: "An AI-powered prospecting platform. Describe your ideal customer in plain English and Andoxa searches across our data sources to deliver verified, enriched leads. Works for B2B, local businesses and niche markets that Apollo and ZoomInfo don't cover.",
  },
  {
    q: "Why can't I find local businesses in Apollo or ZoomInfo?",
    a: "Apollo and ZoomInfo are built around social profiles and enterprise firmographics: they miss millions of small businesses, contractors and local service providers absent from traditional databases. Andoxa is built specifically to fill those gaps, using Google Maps, public business registries, local directories and real-time web data to find companies the classic B2B databases simply don't index.",
  },
  {
    q: "How is Andoxa different from Apollo, ZoomInfo or Clay?",
    a: (
      <ul className="space-y-2">
        <li>
          <span className="font-medium text-foreground">Cheaper:</span> paid
          plans from $29/mo.
        </li>
        <li>
          <span className="font-medium text-foreground">Simpler:</span> you start
          with a single search — no filters, boolean operators or new tool to
          learn.
        </li>
        <li>
          <span className="font-medium text-foreground">Same depth:</span> we tap
          the same kinds of sources as Clay, without sacrificing simplicity.
        </li>
      </ul>
    ),
  },
  {
    q: "What data sources does Andoxa use?",
    a: "Andoxa aggregates 15+ sources: Google Maps local business data, 69M+ social company profiles, job postings, tech-stack data, Shopify and WooCommerce stores, public registries, funding databases, and real-time email and phone verification. This mix gives Andoxa strong coverage of tech companies and non-tech businesses alike: contractors, restaurants, dental practices, auto shops…",
  },
  {
    q: "How reliable is the contact data?",
    a: "Emails are 95%+ accurate. Andoxa enriches through a multi-provider waterfall and verifies in real time. Phone numbers are validated the same way.",
  },
  {
    q: "What kinds of businesses can I prospect?",
    a: "Andoxa works across every industry. Common use cases: home services and trades (HVAC, plumbing, roofing, pest control, landscaping), restaurants, dentists, auto dealers, e-commerce brands, gym owners… You can search by industry, location, size, hiring, funding, or any combination — just describe what you're looking for.",
  },
  {
    q: "Can I import my own data to find lookalike prospects?",
    a: "Yes. Upload a CSV of your current customers and Andoxa analyzes the patterns — industry, size, location, business model — to build an ideal-customer profile. It then finds thousands of similar companies, scores each on fit, and returns an enriched list with verified contacts.",
  },
  {
    q: "How does the credit system work?",
    a: "Andoxa bills by step, not a flat per-row fee: lookups, AI checks, web searches and enrichments each consume different credits. Plans start at $29/mo for 2,000 credits, and the effective cost per credit drops on larger plans. See the “how credits work” page for the full breakdown.",
  },
  {
    q: "Can Andoxa find owners of local businesses like HVAC, plumbing or roofing?",
    a: "Yes, it's one of Andoxa's strengths. Classic prospecting tools cover home services, contractors and local businesses poorly. Andoxa combines Google Maps data, public registries, job postings and web scraping to find HVAC companies, plumbers, roofers, pest-control firms, landscapers… with the owner's verified contact details.",
  },
];

const HEADING = {
  fr: "Questions fréquentes.",
  en: "Frequently asked questions.",
};

function FaqRow({ q, a }: Item) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-border">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-[15px] font-medium text-foreground">{q}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const locale = useLocale();
  const items = locale === "en" ? ITEMS_EN : ITEMS_FR;
  return (
    <section id="faq" className="scroll-mt-16 bg-background px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {HEADING[locale]}
        </h2>
        <div className="mt-10 border-b border-border">
          {items.map((item) => (
            <FaqRow key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
