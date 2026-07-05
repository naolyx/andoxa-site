import type { Metadata } from "next";
import { ComparisonTemplate } from "@/components/site/comparison-template";
import { COMPARISON_CONTENT } from "@/components/site/comparison-content";

const data = COMPARISON_CONTENT["linkedin-sales-navigator"];

export const metadata: Metadata = {
  title: "Andoxa vs Sales Navigator — Comparatif",
  description:
    "Andoxa vs Sales Navigator : LinkedIn est imbattable sur les décideurs présents sur le réseau, Andoxa trouve le tissu local français absent de LinkedIn et livre le contact direct.",
};

export default function Page() {
  return <ComparisonTemplate data={data} />;
}
