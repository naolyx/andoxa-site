"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

/** Locale courante déduite de l'URL visible (fr à la racine, en sous /en). */
export function useLocale(): Locale {
  const pathname = usePathname();
  const seg = pathname.split("/")[1];
  return (locales as readonly string[]).includes(seg)
    ? (seg as Locale)
    : defaultLocale;
}

/**
 * Préfixe un chemin interne selon la locale.
 * fr (défaut) → inchangé ; en → /en/… ; externes/ancres → inchangés.
 */
export function localizedHref(href: string, locale: Locale): string {
  if (!href.startsWith("/")) return href; // externe ou ancre
  if (locale === defaultLocale) return href;
  if (href === `/${locale}` || href.startsWith(`/${locale}/`)) return href;
  return href === "/" ? `/${locale}` : `/${locale}${href}`;
}

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

/** <Link> locale-aware : préfixe automatiquement le href selon la locale. */
export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const locale = useLocale();
  return <Link href={localizedHref(href, locale)} {...props} />;
}
