import type { Metadata } from "next";
import { PersonaTemplate } from "@/components/site/persona-template";

export const metadata: Metadata = {
  title: "Agences web & SEO — Andoxa",
  description:
    "Les commerces mal notés, sans site web ou invisibles sur Google sont tes meilleurs prospects. Andoxa les trouve pour toi, avec le contact du dirigeant, prêts à démarcher.",
};

export default function Page() {
  return <PersonaTemplate slug="agences-web-seo" />;
}
