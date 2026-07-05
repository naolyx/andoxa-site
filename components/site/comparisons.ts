// Comparatifs Andoxa vs autres outils, source unique (header + pages).
// Les taglines/pages sont des placeholders à compléter.

export type Comparison = {
  /** Segment d'URL : /comparatif/<slug> */
  slug: string;
  /** Nom complet affiché (titre de page, tableau). */
  competitor: string;
  /** Libellé court (carte du dropdown). */
  short: string;
  /** Accroche d'une ligne, à affiner. */
  tagline: string;
};

export const COMPARISONS: Comparison[] = [
  {
    slug: "apollo",
    competitor: "Apollo",
    short: "Apollo",
    tagline:
      "La database B2B généraliste, Andoxa cherche le web en direct, là où vivent vraiment tes prospects.",
  },
  {
    slug: "clay",
    competitor: "Clay",
    short: "Clay",
    tagline:
      "L'enrichissement no-code, Andoxa réunit recherche et enrichissement en une seule plateforme.",
  },
  {
    slug: "linkedin-sales-navigator",
    competitor: "LinkedIn Sales Navigator",
    short: "Sales Navigator",
    tagline:
      "Le réseau professionnel, Andoxa trouve des prospects bien au-delà de LinkedIn.",
  },
  {
    slug: "scrap-io",
    competitor: "Scrap.io",
    short: "Scrap.io",
    tagline:
      "Le scraping Google Maps, Andoxa qualifie et enrichit en plus de l'extraction.",
  },
];
