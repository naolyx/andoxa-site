import type { Metadata } from "next";
import { ComparisonTemplate } from "@/components/site/comparison-template";
import { COMPARISON_CONTENT } from "@/components/site/comparison-content";

const data = COMPARISON_CONTENT.clay;

export const metadata: Metadata = {
  title: "Andoxa vs Clay — Comparatif",
  description:
    "Andoxa vs Clay : la puissance ou la simplicité ? Clay offre un contrôle total à qui sait construire ses workflows, Andoxa fait la même intention en une phrase, sans être expert.",
};

export default function Page() {
  return <ComparisonTemplate data={data} />;
}
