import type { Metadata } from "next";
import { ComparisonTemplate } from "@/components/site/comparison-template";
import { COMPARISON_CONTENT } from "@/components/site/comparison-content";

const data = COMPARISON_CONTENT["scrap-io"];

export const metadata: Metadata = {
  title: "Andoxa vs Scrap.io — Comparatif",
  description:
    "Andoxa vs Scrap.io : la liste brute ou le client qualifié ? Scrap.io extrait Google Maps, Andoxa croise les sources, qualifie et enrichit le contact du dirigeant.",
};

export default function Page() {
  return <ComparisonTemplate data={data} />;
}
