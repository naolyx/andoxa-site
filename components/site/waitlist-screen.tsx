"use client";

import { useState } from "react";
import Image from "next/image";
import { WaitlistForm, type WaitlistFields } from "./waitlist-form";
import { LocaleLink, useLocale } from "./locale-link";

/* ============================================================================
 * Écran « Liste d'attente » — variante « plein écran » : photo pleine page,
 * carte blanche (formulaire) à gauche, accroche à droite. Bilingue (fr/en) ;
 * le groupe WhatsApp n'est proposé qu'en français (géré dans WaitlistForm).
 * Le handler `submit` valide côté client puis bascule sur l'état de succès.
 * ========================================================================== */

// Groupe WhatsApp des inscrits (FR uniquement), à remplacer par le vrai lien.
const WHATSAPP_URL = "https://chat.whatsapp.com/";

const CONTENT = {
  fr: {
    back: "Retour à l'accueil",
    eyebrow: "Agent au travail",
    headline: "Vos prochains clients sont déjà dans la foule.",
    subtitle:
      "Andoxa les trouve, les qualifie et les vérifie, pendant que vous vendez.",
    successTitle: "Vous êtes sur la liste.",
    successBefore: "Merci ",
    successMid: ", on vous écrit à ",
    successAfter: " dès que votre accès est prêt.",
    errName: "Merci d'indiquer votre prénom et votre nom.",
    errEmail: "Adresse email invalide.",
    errPhone: "Numéro de téléphone invalide.",
  },
  en: {
    back: "Back to home",
    eyebrow: "Agent at work",
    headline: "Your next customers are already in the crowd.",
    subtitle:
      "Andoxa finds them, qualifies them and verifies them — while you sell.",
    successTitle: "You're on the list.",
    successBefore: "Thanks ",
    successMid: " — we'll email you at ",
    successAfter: " as soon as your access is ready.",
    errName: "Please enter your first and last name.",
    errEmail: "Invalid email address.",
    errPhone: "Invalid phone number.",
  },
};

const EMPTY: WaitlistFields = { firstName: "", lastName: "", email: "", phone: "" };

export function WaitlistScreen() {
  const locale = useLocale();
  const t = CONTENT[locale];
  const [fields, setFields] = useState<WaitlistFields>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const onChange = (key: keyof WaitlistFields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (error) setError("");
  };

  const submit = () => {
    if (!fields.firstName.trim() || !fields.lastName.trim()) {
      return setError(t.errName);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      return setError(t.errEmail);
    }
    if (fields.phone.replace(/\D/g, "").length < 9) {
      return setError(t.errPhone);
    }
    // TODO(backend) : POST des coordonnées vers l'API waitlist avant succès.
    setSubmitted(true);
  };

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden font-sans text-[#1A1D23]">
      {/* Fond photo + voile bleu nuit (dégradé du design) */}
      <Image
        src="/hero-crowd.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(10,20,45,0.72) 0%, rgba(10,20,45,0.45) 55%, rgba(10,20,45,0.30) 100%)",
        }}
      />

      {/* En-tête : logo blanc + retour accueil */}
      <div className="relative flex items-center justify-between px-6 py-7 sm:px-12">
        <LocaleLink href="/#top" className="flex items-center gap-2.5">
          <Image
            src="/andoxa-mark-tight.png"
            alt="Andoxa"
            width={22}
            height={22}
            className="h-[22px] w-[22px] object-contain brightness-0 invert"
          />
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-white">
            Andoxa
          </span>
        </LocaleLink>
        <LocaleLink
          href="/#top"
          className="text-[13px] font-medium text-white/70 transition-colors hover:text-white"
        >
          ← {t.back}
        </LocaleLink>
      </div>

      {/* Corps : carte (formulaire/succès) + accroche */}
      <div className="relative grid flex-1 items-center gap-10 px-6 pb-12 pt-6 sm:px-12 lg:grid-cols-2 lg:justify-items-center lg:gap-12">
        {/* Carte blanche, à gauche en desktop */}
        <div className="order-2 w-full max-w-[440px] justify-self-center rounded-[14px] border border-[#EAECEF] bg-white p-8 shadow-[0_24px_60px_rgba(10,20,45,0.35)] lg:order-1">
          {submitted ? (
            <div className="flex flex-col gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F4EA]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B7A43"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h1 className="m-0 font-display text-[34px] font-normal leading-[1.05] tracking-[-0.02em]">
                {t.successTitle}
              </h1>
              <p className="m-0 text-[15px] leading-[1.6] text-[#6C727C]">
                {t.successBefore}
                {fields.firstName}
                {t.successMid}
                <span className="font-medium text-[#1A66E0]">
                  {fields.email}
                </span>
                {t.successAfter}
              </p>
            </div>
          ) : (
            <WaitlistForm
              fields={fields}
              onChange={onChange}
              onSubmit={submit}
              error={error}
              whatsappUrl={WHATSAPP_URL}
              compact
            />
          )}
        </div>

        {/* Accroche, à droite en desktop, au-dessus en mobile */}
        <div className="order-1 flex max-w-[560px] flex-col gap-3.5 lg:order-2 lg:justify-self-start">
          <div className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22A55A] shadow-[0_0_0_3px_rgba(34,165,90,0.28)]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.07em] text-white/75">
              {t.eyebrow}
            </span>
          </div>
          <h2 className="m-0 font-display text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-white [text-wrap:pretty] sm:text-[52px]">
            {t.headline}
          </h2>
          <p className="m-0 max-w-[460px] text-[16px] leading-[1.6] text-white/80">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* Pied de page */}
      <div className="relative px-6 pb-6 text-[12px] text-white/60 sm:px-12">
        © 2026 Andoxa
      </div>
    </main>
  );
}
