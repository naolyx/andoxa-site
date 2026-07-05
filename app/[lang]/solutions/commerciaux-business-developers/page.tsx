import type { Metadata } from "next";
import { PersonaTemplate } from "@/components/site/persona-template";

export const metadata: Metadata = {
  title: "Commerciaux & business developers — Andoxa",
  description:
    "Passe moins de temps à chercher, plus de temps à closer. Andoxa te construit une liste de prospects qualifiés en une phrase, avec le bon décideur et un email vérifié.",
};

export default function Page() {
  return <PersonaTemplate slug="commerciaux-business-developers" />;
}
