import type { ComponentType, SVGProps } from "react";
import { BarChart3, Mail, Shield } from "lucide-react";
import { LinkedinIcon } from "./icons";

export type Solution = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  desc: string;
  features: string[];
};

export const SOLUTIONS: Solution[] = [
  {
    icon: LinkedinIcon,
    title: "Scraping LinkedIn RGPD",
    desc: "Extraction automatisée de prospects avec génération de liens de désinscription pour une conformité RGPD totale.",
    features: ["Extraction ciblée", "Conformité RGPD", "Liens désinscription auto"],
  },
  {
    icon: Mail,
    title: "Séquences Email Cross-Canal",
    desc: "Créez des campagnes sophistiquées via notre éditeur drag-and-drop avec support Gmail et SendGrid.",
    features: ["Éditeur visuel", "Multi-plateformes", "Templates avancés"],
  },
  {
    icon: Shield,
    title: "Multi-tenant Sécurisé",
    desc: "Isolation complète des données clients basée sur les domaines email avec sécurité enterprise.",
    features: ["Isolation données", "Sécurité enterprise", "Gestion domaines"],
  },
  {
    icon: BarChart3,
    title: "Analytics Temps Réel",
    desc: "Tableaux de bord complets avec métriques de performance et ROI en temps réel.",
    features: ["Métriques temps réel", "Rapports ROI", "Insights avancés"],
  },
];

export type Plan = {
  name: string;
  price: string;
  period: string;
  desc: string;
  popular: boolean;
  cta: string;
  features: string[];
};

export const PRICING: Plan[] = [
  {
    name: "Starter",
    price: "€49",
    period: "/mois",
    desc: "Parfait pour débuter votre prospection",
    popular: false,
    cta: "Commencer",
    features: [
      "500 prospects/mois",
      "2 campagnes actives",
      "Support email",
      "Templates de base",
      "Analytics essentiels",
    ],
  },
  {
    name: "Professional",
    price: "€149",
    period: "/mois",
    desc: "Pour les Junior-Entreprises en croissance",
    popular: true,
    cta: "Commencer",
    features: [
      "2000 prospects/mois",
      "10 campagnes actives",
      "Support prioritaire",
      "Templates avancés",
      "Analytics complets",
      "API access",
      "Workflows personnalisés",
    ],
  },
  {
    name: "Enterprise",
    price: "Sur devis",
    period: "",
    desc: "Solution complète pour grandes structures",
    popular: false,
    cta: "Nous contacter",
    features: [
      "Prospects illimités",
      "Campagnes illimitées",
      "Support dédié",
      "Onboarding personnalisé",
      "SLA garantie",
      "Intégrations sur mesure",
      "Formation équipe",
    ],
  },
];

export type Project = {
  title: string;
  desc: string;
  status: "En développement" | "Planifié" | "Recherche";
  eta: string;
  progress: number;
};

export const PROJECTS: Project[] = [
  {
    title: "IA Générative pour Personnalisation",
    desc: "Intégration d'OpenRouter avec Claude Haiku pour personnaliser automatiquement vos messages.",
    status: "En développement",
    eta: "Q2 2025",
    progress: 75,
  },
  {
    title: "Intégration CRM Native",
    desc: "Connecteurs directs avec HubSpot, Salesforce et Pipedrive pour une synchronisation automatique.",
    status: "Planifié",
    eta: "Q3 2025",
    progress: 25,
  },
  {
    title: "Mobile App Companion",
    desc: "Application mobile pour gérer vos campagnes et consulter vos analytics en déplacement.",
    status: "Recherche",
    eta: "Q4 2025",
    progress: 10,
  },
];

export const STATS = [
  { val: "2 400+", label: "Équipes actives" },
  { val: "12M+", label: "Prospects traités" },
  { val: "68%", label: "Taux de conversion moyen" },
  { val: "4.9/5", label: "Satisfaction client" },
];

// ── Preuve sociale waitlist ──────────────────────────────
// Nombre d'inscrits (facile à modifier).
export const WAITLIST_COUNT = 500;

// Avatars des inscrits (photos anonymes), liste facilement remplaçable.
// Pour changer : déposer l'image dans /public/avatars et mettre à jour le chemin.
export const WAITLIST_AVATARS: string[] = [
  "/avatars/1.jpg",
  "/avatars/2.jpg",
  "/avatars/3.jpg",
  "/avatars/4.jpg",
  "/avatars/5.jpg",
];
