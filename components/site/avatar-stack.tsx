import Image from "next/image";
import { WAITLIST_AVATARS } from "./data";

/**
 * Pile d'avatars superposés, au survol, l'avatar se soulève au-dessus des autres.
 * Aucune donnée nominative, aucun tooltip. Liste dans data.ts (WAITLIST_AVATARS).
 */
export function AvatarStack() {
  return (
    <div className="flex items-center -space-x-2.5">
      {WAITLIST_AVATARS.map((src, i) => (
        <div
          key={i}
          className="relative h-12 w-12 overflow-hidden rounded-full bg-muted ring-2 ring-background transition duration-200 hover:z-10 hover:-translate-y-1 hover:scale-105"
        >
          <Image src={src} alt="" fill sizes="48px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}
