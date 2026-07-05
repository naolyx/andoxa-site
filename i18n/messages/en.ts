// English UI strings — same keys as fr.ts (US repositioning, not literal FR).
import type { Messages } from "./fr";

export const en: Messages = {
  nav: {
    logoAlt: "Andoxa",
    brand: "Andoxa",
    links: {
      product: "Product",
      pricing: "Pricing",
      bookDemo: "Book a demo",
    },
    cta: "Join the waitlist",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
} as const;
