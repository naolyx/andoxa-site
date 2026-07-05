// Configuration i18n. FR = locale par défaut (servie à la racine, sans préfixe),
// EN = servie sous /en (repositionnée pour le marché US).
export const locales = ["fr", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

/** Garde de type : true si la chaîne est une locale supportée. */
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
