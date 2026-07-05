import type { Metadata } from "next";
import { PersonaTemplate } from "@/components/site/persona-template";

export const metadata: Metadata = {
  title: "Agences marketing local — Andoxa",
  description:
    "Les commerces qui ont besoin de visibilité, trouvés pour toi. Andoxa te sort les commerces locaux mal notés ou peu visibles, avec le contact du gérant, prêts à démarcher.",
};

export default function Page() {
  return <PersonaTemplate slug="agences-marketing-local" />;
}
