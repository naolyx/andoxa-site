"use client";

import Image from "next/image";
import { Check, Mail, Phone } from "lucide-react";
import { useLocale } from "./locale-link";

type Provider = { name: string; src?: string };

type Waterfall = {
  icon: typeof Mail;
  title: string;
  count: string;
  providers: Provider[];
  note: string;
  badge: string;
};

const EMAIL_PROVIDERS: Provider[] = [
  { name: "Findymail" },
  { name: "LeadMagic" },
  { name: "Wiza" },
  { name: "People Data Labs" },
  { name: "Prospeo" },
];

const PHONE_PROVIDERS: Provider[] = [
  { name: "Bytemine" },
  { name: "People Data Labs" },
  { name: "LeadMagic" },
  { name: "Wiza" },
  { name: "Datagma" },
  { name: "Enrow" },
  { name: "FullEnrich" },
  { name: "Icypeas" },
  { name: "Nimbler" },
];

const CONTENT: Record<
  "fr" | "en",
  { title: string; subtitle: string; email: Waterfall; phone: Waterfall }
> = {
  fr: {
    title: "Pour les coordonnées, on va plus loin.",
    subtitle:
      "Emails et numéros passent par des waterfalls sur mesure de 10+ fournisseurs. Chaque résultat est vérifié avant d'arriver dans ton tableau.",
    email: {
      icon: Mail,
      title: "Waterfall email",
      count: "5 fournisseurs",
      providers: EMAIL_PROVIDERS,
      note: "Le premier résultat vérifié gagne. On ne livre jamais d'adresse non validée.",
      badge: "Validé zéro-bounce",
    },
    phone: {
      icon: Phone,
      title: "Waterfall téléphone",
      count: "9 fournisseurs",
      providers: PHONE_PROVIDERS,
      note: "Numéros mobiles et professionnels, validés en temps réel avant livraison.",
      badge: "Validé en temps réel",
    },
  },
  en: {
    title: "For contact data, we go further.",
    subtitle:
      "Emails and phone numbers run through custom waterfalls of 10+ providers. Every result is verified before it reaches your table.",
    email: {
      icon: Mail,
      title: "Email waterfall",
      count: "5 providers",
      providers: EMAIL_PROVIDERS,
      note: "The first verified result wins. We never deliver an unvalidated address.",
      badge: "Zero-bounce verified",
    },
    phone: {
      icon: Phone,
      title: "Phone waterfall",
      count: "9 providers",
      providers: PHONE_PROVIDERS,
      note: "Mobile and direct numbers, validated in real time before delivery.",
      badge: "Real-time verified",
    },
  },
};

function WaterfallCard({ data }: { data: Waterfall }) {
  const Icon = data.icon;
  return (
    <div className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-blue-tint text-brand-blue">
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-base font-semibold text-foreground">
            {data.title}
          </span>
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {data.count}
        </span>
      </div>

      {/* Liste numérotée des fournisseurs (scrollable) */}
      <ol className="mt-4 max-h-[184px] space-y-1 overflow-y-auto pr-1">
        {data.providers.map((p, i) => (
          <li key={p.name} className="flex items-center gap-3 py-1.5">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-xs font-medium text-muted-foreground">
              {i + 1}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-card text-xs font-semibold text-muted-foreground">
              {p.src ? (
                <Image
                  src={p.src}
                  alt={p.name}
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              ) : (
                p.name.slice(0, 1)
              )}
            </span>
            <span className="text-sm font-medium text-foreground">
              {p.name}
            </span>
          </li>
        ))}
      </ol>

      {/* Note + pilule de validation */}
      <div className="mt-4 border-t border-border pt-4">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {data.note}
        </p>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-brand-blue/25 bg-brand-blue-tint px-3 py-1 text-xs font-medium text-brand-blue">
          <Check className="h-3.5 w-3.5" />
          {data.badge}
        </span>
      </div>
    </div>
  );
}

export function Enrichment() {
  const t = CONTENT[useLocale()];
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Titre + sous-titre */}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {t.subtitle}
        </p>

        {/* Conteneur des deux cartes */}
        <div className="mt-10 rounded-3xl border border-border bg-secondary/40 p-3 sm:p-4">
          <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
            <WaterfallCard data={t.email} />
            <WaterfallCard data={t.phone} />
          </div>
        </div>
      </div>
    </section>
  );
}
