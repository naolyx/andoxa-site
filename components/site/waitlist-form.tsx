"use client";

import { WhatsappIcon } from "./icons";
import { useLocale } from "./locale-link";

/* ============================================================================
 * Formulaire de la liste d'attente (présentationnel). Bilingue (fr/en).
 * La carte « groupe WhatsApp » n'est affichée qu'en français.
 * ========================================================================== */

const INPUT_CLASS =
  "w-full min-w-0 rounded-lg border border-[#DDE0E5] bg-white px-3 py-[9px] text-[13.5px] text-[#1A1D23] outline-none transition-[border-color,box-shadow] duration-100 placeholder:text-[#9BA1AB] focus:border-[#1A66E0] focus:ring-[3px] focus:ring-[#D6E4FF]";

const LABEL_CLASS = "text-[13px] font-medium text-[#1A1D23]";

const CONTENT = {
  fr: {
    title: "Rejoignez la liste d'attente.",
    subtitle:
      "Andoxa arrive bientôt. Inscrivez-vous pour être parmi les premiers à prospecter avec votre agent.",
    first: "Prénom",
    last: "Nom",
    email: "Email",
    phone: "Numéro de téléphone",
    firstPh: "Camille",
    lastPh: "Deschamps",
    emailPh: "camille@agence.fr",
    phonePh: "06 12 34 56 78",
    submit: "S'inscrire sur la liste d'attente",
    waTitle: "Rejoindre le groupe WhatsApp",
    waDesc:
      "C'est là que toutes les annonces arrivent en premier, accès exclusifs et offres de pré-lancement réservés aux membres.",
  },
  en: {
    title: "Join the waitlist.",
    subtitle:
      "Andoxa is launching soon. Sign up to be among the first to prospect with your agent.",
    first: "First name",
    last: "Last name",
    email: "Email",
    phone: "Phone number",
    firstPh: "John",
    lastPh: "Carter",
    emailPh: "john@agency.com",
    phonePh: "(415) 555-0123",
    submit: "Join the waitlist",
    waTitle: "",
    waDesc: "",
  },
};

export type WaitlistFields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export function WaitlistForm({
  fields,
  onChange,
  onSubmit,
  error,
  whatsappUrl,
  compact = false,
}: {
  fields: WaitlistFields;
  onChange: (key: keyof WaitlistFields, value: string) => void;
  onSubmit: () => void;
  error: string;
  whatsappUrl: string;
  compact?: boolean;
}) {
  const locale = useLocale();
  const t = CONTENT[locale];
  const showWhatsapp = locale === "fr";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="flex flex-col gap-6 text-[#1A1D23]"
      noValidate
    >
      <div className="flex flex-col gap-3">
        <h1
          className="m-0 font-display font-normal leading-[1.05] tracking-[-0.02em]"
          style={{ fontSize: compact ? "32px" : "42px" }}
        >
          {t.title}
        </h1>
        <p className="m-0 text-[15px] leading-[1.6] text-[#6C727C]">
          {t.subtitle}
        </p>
      </div>

      <div className="flex flex-col gap-[14px]">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wl-first" className={LABEL_CLASS}>
              {t.first}
            </label>
            <input
              id="wl-first"
              value={fields.firstName}
              onChange={(e) => onChange("firstName", e.target.value)}
              placeholder={t.firstPh}
              autoComplete="given-name"
              className={INPUT_CLASS}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="wl-last" className={LABEL_CLASS}>
              {t.last}
            </label>
            <input
              id="wl-last"
              value={fields.lastName}
              onChange={(e) => onChange("lastName", e.target.value)}
              placeholder={t.lastPh}
              autoComplete="family-name"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="wl-email" className={LABEL_CLASS}>
            {t.email}
          </label>
          <input
            id="wl-email"
            type="email"
            value={fields.email}
            onChange={(e) => onChange("email", e.target.value)}
            placeholder={t.emailPh}
            autoComplete="email"
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="wl-phone" className={LABEL_CLASS}>
            {t.phone}
          </label>
          <input
            id="wl-phone"
            type="tel"
            value={fields.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder={t.phonePh}
            autoComplete="tel"
            className={`${INPUT_CLASS} [font-variant-numeric:tabular-nums]`}
          />
        </div>

        <button
          type="submit"
          className="mt-1 rounded-lg border border-[#0052D9] bg-[#0052D9] px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-100 hover:border-[#0047BD] hover:bg-[#0047BD]"
        >
          {t.submit}
        </button>

        {error ? (
          <div className="text-[12.5px] text-[#C0453F]">{error}</div>
        ) : null}
      </div>

      {showWhatsapp ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-3.5 rounded-xl border border-[#EAE8E2] bg-[#FBFAF7] px-[18px] py-4 text-inherit no-underline transition-[border-color,background] duration-100 hover:border-[#DDE0E5] hover:bg-white"
        >
          <div className="flex h-[38px] w-[38px] flex-shrink-0 items-center justify-center rounded-[9px] bg-[#E6F4EA]">
            <WhatsappIcon className="h-5 w-5 fill-[#1B7A43]" />
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold tracking-[-0.01em]">
                {t.waTitle}
              </span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#9BA1AB"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </div>
            <p className="m-0 text-[12.5px] leading-[1.5] text-[#6C727C]">
              {t.waDesc}
            </p>
          </div>
        </a>
      ) : null}
    </form>
  );
}
