"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HeroField } from "./hero-field";
import { HeroTitle } from "./hero-title";
import { WaitlistProof } from "./waitlist-proof";
import { localizedHref, useLocale } from "./locale-link";

const CTA = { fr: "Rejoindre la waitlist", en: "Join the waitlist" };

export function Hero() {
  const locale = useLocale();
  return (
    <section className="relative overflow-hidden">
      {/* Fond topographique, filigrane bleu Andoxa à peine perceptible, visible sur les bords */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.13]"
        style={{
          backgroundImage: "url(/topography.svg)",
          backgroundSize: "640px",
          backgroundRepeat: "repeat",
          maskImage:
            "radial-gradient(ellipse 72% 55% at 50% 30%, transparent 25%, #000 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 55% at 50% 30%, transparent 25%, #000 100%)",
        }}
      />

      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-10 text-center sm:pt-14">
        <HeroTitle />

        {/* Rectangle photo, une bonne partie de la largeur, champ interactif centré dedans */}
        <div className="relative mt-8 w-full max-w-5xl overflow-hidden rounded-3xl border border-border shadow-xl">
          <Image
            src="/hero-crowd.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
          {/* Voile pour la lisibilité + profondeur */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/15 to-black/45"
          />
          <div className="relative flex min-h-[440px] items-center justify-center p-6 sm:min-h-[520px]">
            <HeroField />
          </div>
        </div>

        {/* Preuve sociale (avatars + compteur), centrée */}
        <div className="mt-8 flex justify-center">
          <WaitlistProof />
        </div>

        {/* CTA waitlist */}
        <div className="mt-7 flex justify-center">
          <a
            href={localizedHref("/waitlist", locale)}
            className="group inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-brand-blue/25 transition-all hover:-translate-y-0.5 hover:bg-brand-blue-light hover:shadow-xl hover:shadow-brand-blue/30"
          >
            {CTA[locale]}
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
