import Image from "next/image";
import { LocaleLink } from "./locale-link";

type LogoProps = {
  /** Texte alternatif (via i18n). */
  alt?: string;
  /** Cible du lien (page d'accueil par défaut). */
  href?: string;
  className?: string;
};

/**
 * Logo Andoxa, image complète fournie (« A » bleu + wordmark « Andoxa »),
 * PNG à fond transparent, utilisée telle quelle. Ramène à l'accueil au clic.
 */
export function Logo({ alt = "Andoxa", href = "/", className = "" }: LogoProps) {
  return (
    <LocaleLink
      href={href}
      aria-label={alt}
      className={`flex items-center ${className}`}
    >
      <Image
        src="/logo_1.png"
        alt={alt}
        width={2639}
        height={665}
        priority
        className="h-7 w-auto"
      />
    </LocaleLink>
  );
}
