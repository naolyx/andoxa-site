"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";

// Petits drapeaux SVG autonomes (rendu identique sur toutes les plateformes,
// contrairement aux emojis drapeaux qui s'affichent en lettres sur Windows).
function FlagFR({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 3 2"
      aria-hidden
      className={`h-3.5 w-5 shrink-0 rounded-[3px] ${className}`}
    >
      <rect width="3" height="2" fill="#fff" />
      <rect width="1" height="2" fill="#0055A4" />
      <rect x="2" width="1" height="2" fill="#EF4135" />
    </svg>
  );
}

function FlagUS({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 19 10"
      aria-hidden
      className={`h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px] ${className}`}
    >
      <rect width="19" height="10" fill="#B22234" />
      <g fill="#fff">
        <rect y="0.77" width="19" height="0.77" />
        <rect y="2.31" width="19" height="0.77" />
        <rect y="3.85" width="19" height="0.77" />
        <rect y="5.38" width="19" height="0.77" />
        <rect y="6.92" width="19" height="0.77" />
        <rect y="8.46" width="19" height="0.77" />
      </g>
      <rect width="8" height="5.38" fill="#3C3B6E" />
    </svg>
  );
}

type LangCode = "fr" | "en";

/** URL de la page courante dans chaque locale + locale active. */
function useLocalePaths() {
  const pathname = usePathname();
  const isEn = pathname === "/en" || pathname.startsWith("/en/");
  const bare = isEn ? pathname.slice(3) || "/" : pathname || "/";
  return {
    current: (isEn ? "en" : "fr") as LangCode,
    fr: bare,
    en: bare === "/" ? "/en" : `/en${bare}`,
  };
}

function langItems(paths: ReturnType<typeof useLocalePaths>) {
  return [
    { code: "fr" as LangCode, label: "Français", href: paths.fr, Flag: FlagFR },
    { code: "en" as LangCode, label: "English", href: paths.en, Flag: FlagUS },
  ];
}

/** Switcher desktop — pastille + menu déroulant au survol (comme le header). */
export function LocaleSwitcher() {
  const paths = useLocalePaths();
  const items = langItems(paths);
  const Current = paths.current === "en" ? FlagUS : FlagFR;

  return (
    <div className="group relative hidden h-16 items-center md:flex">
      <button
        type="button"
        className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-xs font-semibold uppercase text-foreground/80 transition-colors hover:text-foreground"
      >
        <Current />
        {paths.current}
        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 group-hover:rotate-180" />
      </button>
      <div className="invisible absolute right-0 top-full z-40 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="w-40 rounded-xl border border-border bg-card p-1.5 shadow-xl">
          {items.map((l) => (
            <Link
              key={l.code}
              href={l.href}
              aria-current={paths.current === l.code ? "true" : undefined}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted/60 ${
                paths.current === l.code
                  ? "font-semibold text-foreground"
                  : "text-foreground/80"
              }`}
            >
              <l.Flag />
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Switcher mobile — deux pastilles côte à côte dans le menu. */
export function LocaleSwitcherMobile({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const paths = useLocalePaths();
  const items = langItems(paths);

  return (
    <div className="mt-2 border-t border-border pt-3">
      <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {paths.current === "en" ? "Language" : "Langue"}
      </p>
      <div className="flex gap-2 px-2">
        {items.map((l) => (
          <Link
            key={l.code}
            href={l.href}
            onClick={onNavigate}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
              paths.current === l.code
                ? "border-brand-blue/40 bg-brand-blue-tint font-semibold text-brand-blue"
                : "border-border text-foreground/80 hover:bg-accent"
            }`}
          >
            <l.Flag />
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
