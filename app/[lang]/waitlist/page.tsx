import type { Metadata } from "next";
import { WaitlistScreen } from "@/components/site/waitlist-screen";

export const metadata: Metadata = {
  title: "Liste d'attente, Andoxa",
  description:
    "Rejoignez la liste d'attente Andoxa et soyez parmi les premiers à prospecter avec votre agent.",
};

export default function WaitlistPage() {
  return <WaitlistScreen />;
}
