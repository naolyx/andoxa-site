import type { Metadata } from "next";
import { ComparisonTemplate } from "@/components/site/comparison-template";
import { COMPARISON_CONTENT } from "@/components/site/comparison-content";

const data = COMPARISON_CONTENT.apollo;

export const metadata: Metadata = {
  title: "Andoxa vs Apollo — Comparatif",
  description:
    "Andoxa vs Apollo : Apollo excelle sur les grandes entreprises B2B, Andoxa trouve les commerces et TPE locales françaises qu'aucune base ne référence.",
};

export default function Page() {
  return <ComparisonTemplate data={data} />;
}
