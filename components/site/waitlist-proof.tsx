"use client";

import { AvatarStack } from "./avatar-stack";
import { WAITLIST_COUNT } from "./data";
import { useLocale } from "./locale-link";

const LABEL = {
  fr: "inscrits sur la liste d'attente",
  en: "already on the waitlist",
};

/**
 * Preuve sociale waitlist : pile d'avatars + compteur.
 * Avatars et compteur configurables dans data.ts (WAITLIST_AVATARS, WAITLIST_COUNT).
 */
export function WaitlistProof() {
  const locale = useLocale();
  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
      <AvatarStack />
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold tabular-nums text-foreground">
          +{WAITLIST_COUNT}
        </span>{" "}
        {LABEL[locale]}
      </p>
    </div>
  );
}
