import type { Metadata } from "next";
import { PersonaTemplate } from "@/components/site/persona-template";

export const metadata: Metadata = {
  title: "Fondateurs de TPE & PME — Andoxa",
  description:
    "Tu fais tout, y compris trouver tes clients. Andoxa te trouve tes prochains clients en une phrase, pour garder ton pipeline plein sans y sacrifier tes soirées.",
};

export default function Page() {
  return <PersonaTemplate slug="fondateurs-tpe-pme" />;
}
