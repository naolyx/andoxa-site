import type { Locale } from "./config";
import { defaultLocale } from "./config";
import { fr, type Messages } from "./messages/fr";
import { en } from "./messages/en";

const dictionaries: Record<Locale, Messages> = { fr, en };

/** Récupère le dictionnaire de la locale demandée (FR par défaut). */
export function getMessages(locale: Locale = defaultLocale): Messages {
  return dictionaries[locale];
}

export type { Messages } from "./messages/fr";
export { defaultLocale, locales } from "./config";
export type { Locale } from "./config";
