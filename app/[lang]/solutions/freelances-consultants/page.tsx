import type { Metadata } from "next";
import { PersonaTemplate } from "@/components/site/persona-template";

export const metadata: Metadata = {
  title: "Freelances & consultants — Andoxa",
  description:
    "Ne laisse plus jamais ton pipeline se vider. Andoxa te sort une liste de prospects qualifiés en une phrase, pendant que tu livres tes missions.",
};

export default function Page() {
  return <PersonaTemplate slug="freelances-consultants" />;
}
