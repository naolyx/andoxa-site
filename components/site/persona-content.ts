import {
  CalendarClock,
  Clock,
  Copy,
  EyeOff,
  Flame,
  Gauge,
  Globe,
  Mail,
  MapPin,
  RefreshCw,
  Sparkles,
  Star,
  Store,
  Target,
  TrendingUp,
  UserCheck,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type PersonaText = {
  hero: { surtitre: string; titre: string; titreMuted?: string; subtitle: string };
  problemTitle: string;
  problemParas: string[];
  solutionTitle: string;
  solutionIntro: string;
  queries: string[];
  solutionOutro: string;
  usecasesHeading: string;
  usecases: { title: string; desc: string }[];
  whyTitle: string;
  whyTitleMuted?: string;
  whyPara: string;
  sources: string[];
  ctaTitle: string;
  ctaSubtitle: string;
};

export type LocalizedPersona = {
  video: string;
  icons: LucideIcon[];
  fr: PersonaText;
  en: PersonaText;
};

const CTA_SUB_FR =
  "Andoxa arrive bientôt. Rejoins la liste d'attente pour un accès prioritaire au lancement.";
const CTA_SUB_EN =
  "Andoxa is launching soon. Join the waitlist for priority access at launch.";
const SOURCES_EN = [
  "Google Maps",
  "Business registries",
  "Google reviews",
  "Real-time web",
];

export const PERSONAS: Record<string, LocalizedPersona> = {
  "agences-web-seo": {
    video: "/videos/persona-agences-web-seo.mp4",
    icons: [Globe, Star, Store, Mail],
    fr: {
      hero: {
        surtitre: "Pour les agences web & SEO",
        titre: "Tes prochains clients sont déjà là.",
        titreMuted: "Ils ne le savent pas encore.",
        subtitle:
          "Les commerces mal notés, sans site web ou invisibles sur Google sont tes meilleurs prospects, et personne ne les référence. Andoxa les trouve pour toi, avec le contact du dirigeant, prêts à démarcher.",
      },
      problemTitle: "La prospection au local, c'est un enfer chronophage.",
      problemParas: [
        "Tu le sais mieux que personne : tes meilleurs clients ne sont dans aucune base de données. Un restaurant avec une note à 3,2. Un artisan sans site web. Un commerce dont la fiche Google n'a pas bougé depuis trois ans. Ces prospects-là, Apollo et Pharow ne les ont pas, ils sont conçus pour les grandes entreprises, pas pour le tissu local français.",
        "Alors tu fais quoi ? Tu ouvres Google Maps, tu cherches ville par ville, tu notes les commerces un par un, tu vérifies leur site à la main, tu essaies de trouver un email quelque part. Des heures perdues, pour une poignée de prospects. Et pendant ce temps, tu ne vends pas.",
      ],
      solutionTitle: "Décris ta cible. Andoxa fait le reste.",
      solutionIntro:
        "En une phrase, tu obtiens une liste qualifiée de commerces à démarcher, avec le signal qui les rend intéressants et le contact pour les joindre.",
      queries: [
        "Restaurants de Lyon avec une note Google sous 4 étoiles et sans site web",
        "Salons de coiffure ouverts il y a moins de 6 mois en Île-de-France",
        "Artisans du bâtiment de Bordeaux dont la fiche Google n'est pas optimisée",
      ],
      solutionOutro:
        "Andoxa cherche en temps réel dans les sources françaises, SIRENE, Pages Jaunes, avis Google, croise les signaux, qualifie chaque prospect, et t'enrichit le contact du dirigeant avec un email vérifié. Tu récupères une liste prête à l'emploi, exportable, que tu attaques directement avec ton propre outil de prospection.",
      usecasesHeading: "Quatre façons de trouver tes prochains clients.",
      usecases: [
        {
          title: "Trouve les commerces sans site web",
          desc: "Ta prestation la plus vendable, ce sont les commerces qui n'ont aucune présence en ligne. Andoxa les repère par secteur et par ville, avant tes concurrents.",
        },
        {
          title: "Cible les mal notés",
          desc: "Une note Google basse, c'est un commerce qui perd des clients, et un argument de vente en or pour toi. Andoxa te sort les fiches sous 4 étoiles, avec le détail des avis négatifs.",
        },
        {
          title: "Repère les nouvelles ouvertures",
          desc: "Un commerce qui vient d'ouvrir a besoin de tout : site, référencement, visibilité. Andoxa détecte les immatriculations récentes via les registres officiels, tu arrives au bon moment.",
        },
        {
          title: "Récupère le bon contact",
          desc: "Pas juste le nom de l'entreprise : le fondateur, le gérant, avec un email vérifié. Prêt à contacter, sans passer une heure à le chercher.",
        },
      ],
      whyTitle: "Conçu pour le local français.",
      whyTitleMuted: "Pas une base américaine traduite.",
      whyPara:
        "Andoxa exploite les sources que seul un acteur français maîtrise vraiment : les registres officiels (SIRENE, INPI, BODACC), Pages Jaunes, les avis Google. Là où les outils internationaux voient un trou noir, Andoxa voit tes prochains clients. Et tout est conforme RGPD par construction, parce que c'est fait ici, pour ici.",
      sources: ["SIRENE", "INPI", "BODACC", "Pages Jaunes", "Avis Google", "Conforme RGPD"],
      ctaTitle: "Arrête de chercher tes clients à la main.",
      ctaSubtitle: CTA_SUB_FR,
    },
    en: {
      hero: {
        surtitre: "For web & SEO agencies",
        titre: "Your next clients are already out there.",
        titreMuted: "They just don't know it yet.",
        subtitle:
          "Poorly rated, website-less or invisible-on-Google businesses are your best prospects, and nobody lists them. Andoxa finds them for you, with the owner's contact, ready to reach out.",
      },
      problemTitle: "Local prospecting is a time sink.",
      problemParas: [
        "You know it better than anyone: your best clients aren't in any database. A restaurant rated 3.2. A contractor with no website. A business whose Google listing hasn't changed in three years. Apollo and ZoomInfo don't have those prospects, they're built for large companies, not for local businesses.",
        "So what do you do? You open Google Maps, search city by city, note businesses one by one, check their site by hand, try to find an email somewhere. Hours lost, for a handful of prospects. And while you do that, you're not selling.",
      ],
      solutionTitle: "Describe your target. Andoxa does the rest.",
      solutionIntro:
        "In one sentence, you get a qualified list of businesses to reach out to, with the signal that makes them worth it and the contact to reach them.",
      queries: [
        "Restaurants in Chicago with a Google rating under 4 stars and no website",
        "Hair salons opened less than 6 months ago in the Dallas area",
        "Home contractors in Austin with an unoptimized Google listing",
      ],
      solutionOutro:
        "Andoxa searches in real time across local sources, Google Maps, business registries, Google reviews, cross-references the signals, qualifies each prospect, and enriches the owner's contact with a verified email. You get a ready-to-use, exportable list you can run straight through your own outreach tool.",
      usecasesHeading: "Four ways to find your next clients.",
      usecases: [
        {
          title: "Find businesses with no website",
          desc: "Your most sellable service targets businesses with zero online presence. Andoxa spots them by industry and city, before your competitors do.",
        },
        {
          title: "Target the poorly rated",
          desc: "A low Google rating means a business losing customers, and a golden sales angle for you. Andoxa surfaces listings under 4 stars, with the negative reviews spelled out.",
        },
        {
          title: "Catch new openings",
          desc: "A business that just opened needs everything: a site, SEO, visibility. Andoxa detects recent registrations via public registries, so you arrive at the right time.",
        },
        {
          title: "Get the right contact",
          desc: "Not just the company name: the founder, the owner, with a verified email. Ready to contact, without spending an hour hunting for it.",
        },
      ],
      whyTitle: "Built for local businesses.",
      whyTitleMuted: "Not an enterprise database.",
      whyPara:
        "Andoxa taps the sources local businesses feed without realizing it: their Google reviews, their listings, their public registrations. Where global tools see a black hole, Andoxa sees your next clients. Simple, real-time, and searchable in a single sentence.",
      sources: SOURCES_EN,
      ctaTitle: "Stop hunting for clients by hand.",
      ctaSubtitle: CTA_SUB_EN,
    },
  },

  "freelances-consultants": {
    video: "/videos/persona-freelances-consultants.mp4",
    icons: [TrendingUp, Target, Clock, Wallet],
    fr: {
      hero: {
        surtitre: "Pour les freelances & consultants",
        titre: "Ne laisse plus jamais ton pipeline se vider.",
        subtitle:
          "Entre deux missions, trouver de nouveaux clients te prend un temps que tu n'as pas. Andoxa te sort une liste de prospects qualifiés en une phrase, pendant que tu livres, ton prochain client se prépare.",
      },
      problemTitle: "Tu es seul face à ta prospection. Et ça coûte cher.",
      problemParas: [
        "Le vrai piège du freelance, ce n'est pas de livrer, c'est de remplir le calendrier d'après. Tu enchaînes une mission, tu es à fond dedans, et le jour où elle se termine... rien. Le creux. Il faut tout recommencer : chercher des prospects, alors que tu n'as ni équipe commerciale, ni base de données, ni temps.",
        "Les outils de prospection classiques ne t'aident pas : ils sont pensés pour des équipes sales avec des budgets, pas pour un indépendant qui cible des commerces et des TPE. Alors tu prospectes à l'ancienne, LinkedIn, Google Maps, du bouche-à-oreille, et tu perds les heures que tu devrais passer à facturer.",
      ],
      solutionTitle: "Ta prospection, en une phrase. Pendant que tu bosses.",
      solutionIntro:
        "Décris le client que tu cherches, Andoxa construit ta liste. Pas besoin d'être commercial, pas besoin d'y passer des heures.",
      queries: [
        "Commerces locaux sans site web à Nantes",
        "TPE qui viennent de recruter dans le secteur du bâtiment",
        "Restaurants avec une mauvaise note Google en Île-de-France",
      ],
      solutionOutro:
        "Andoxa cherche en temps réel dans les sources françaises, qualifie chaque prospect selon les signaux qui comptent, et te donne le contact du dirigeant avec un email vérifié. Tu récupères une liste prête à démarcher, de quoi remplir ton pipeline en quelques minutes, entre deux missions.",
      usecasesHeading: "Quatre façons de garder ton pipeline plein.",
      usecases: [
        {
          title: "Anticipe les creux",
          desc: "Ne subis plus la fin de mission. Génère ta prochaine liste de prospects avant même d'avoir fini la précédente. Ton pipeline ne se vide plus.",
        },
        {
          title: "Cible ta niche précisément",
          desc: "Tu vends une expertise spécifique à un type de client précis ? Décris-le exactement (secteur, taille, ville, signal) et Andoxa trouve pile ces profils, pas du volume générique.",
        },
        {
          title: "Trouve les clients au bon moment",
          desc: "Un commerce qui vient d'ouvrir, une boîte qui recrute, un site qui a besoin d'une refonte : Andoxa repère les signaux qui indiquent un besoin, pour que tu arrives au moment où on est prêt à te dire oui.",
        },
        {
          title: "Gagne le temps que tu factures",
          desc: "Chaque heure passée à prospecter à la main est une heure non facturée. Andoxa te rend ces heures : la liste est prête en quelques minutes, tu la contactes, tu retournes bosser.",
        },
      ],
      whyTitle: "Fait pour l'indépendant qui cible le local français.",
      whyPara:
        "Andoxa ne demande aucune compétence de commercial ni de config compliquée. Tu décris ta cible en français courant, l'agent s'occupe du reste, en s'appuyant sur les sources françaises (SIRENE, Pages Jaunes, avis Google) qu'aucun outil international n'exploite. Conforme RGPD, simple, direct. Exactement ce qu'il te faut quand tu n'as ni équipe ni temps à perdre.",
      sources: ["SIRENE", "Pages Jaunes", "Avis Google", "Conforme RGPD"],
      ctaTitle: "Ton prochain client t'attend. Va le chercher.",
      ctaSubtitle: CTA_SUB_FR,
    },
    en: {
      hero: {
        surtitre: "For freelancers & consultants",
        titre: "Never let your pipeline run dry again.",
        subtitle:
          "Between projects, finding new clients takes time you don't have. Andoxa hands you a list of qualified prospects in one sentence, so while you deliver, your next client is already lining up.",
      },
      problemTitle: "You're alone with your prospecting. And it costs you.",
      problemParas: [
        "The real freelancer trap isn't delivering, it's filling next month's calendar. You dive into a project, you're all in, and the day it ends... nothing. The gap. You start over: hunting for prospects, with no sales team, no database, no time.",
        "Classic prospecting tools don't help: they're built for sales teams with budgets, not for a solo who targets local businesses and SMBs. So you prospect the old way, LinkedIn, Google Maps, word of mouth, and you lose the hours you should be billing.",
      ],
      solutionTitle: "Your prospecting, in one sentence. While you work.",
      solutionIntro:
        "Describe the client you're after, Andoxa builds your list. No sales skills required, no hours to spend.",
      queries: [
        "Local businesses with no website in Nashville",
        "SMBs that just hired in the construction sector",
        "Restaurants with a poor Google rating in the Bay Area",
      ],
      solutionOutro:
        "Andoxa searches local sources in real time, qualifies each prospect on the signals that matter, and gives you the owner's contact with a verified email. You get a ready-to-work list, enough to fill your pipeline in minutes, between two projects.",
      usecasesHeading: "Four ways to keep your pipeline full.",
      usecases: [
        {
          title: "Get ahead of the gaps",
          desc: "Stop dreading the end of a project. Generate your next prospect list before you've even finished the current one. Your pipeline never runs dry.",
        },
        {
          title: "Target your niche precisely",
          desc: "Sell a specific expertise to a specific type of client? Describe it exactly (industry, size, city, signal) and Andoxa finds those exact profiles, not generic volume.",
        },
        {
          title: "Reach clients at the right moment",
          desc: "A newly opened business, a company that's hiring, a site that needs a rebuild: Andoxa spots the signals of a need, so you arrive when they're ready to say yes.",
        },
        {
          title: "Win back your billable hours",
          desc: "Every hour spent prospecting by hand is an hour you didn't bill. Andoxa gives them back: the list is ready in minutes, you reach out, you get back to work.",
        },
      ],
      whyTitle: "Built for the solo who targets local businesses.",
      whyPara:
        "Andoxa needs no sales skills and no complicated setup. You describe your target in plain English, the agent handles the rest, drawing on local sources (Google Maps, business registries, reviews) that global tools don't tap. Simple, direct, real-time. Exactly what you need when you have no team and no time to waste.",
      sources: SOURCES_EN,
      ctaTitle: "Your next client is waiting. Go get them.",
      ctaSubtitle: CTA_SUB_EN,
    },
  },

  "agences-marketing-local": {
    video: "/videos/persona-agences-marketing-local.mp4",
    icons: [Star, EyeOff, Store, RefreshCw],
    fr: {
      hero: {
        surtitre: "Pour les agences marketing local",
        titre: "Les commerces qui ont besoin de visibilité, trouvés pour toi.",
        subtitle:
          "Ta prochaine campagne a besoin de clients. Andoxa te sort les commerces locaux qui galèrent en ligne, mal notés, peu visibles, sans présence, prêts à être démarchés, avec le contact du gérant.",
      },
      problemTitle: "Ton chiffre dépend d'un flux constant de nouveaux commerces.",
      problemParas: [
        "Le marketing local, c'est un métier de renouvellement permanent. Un commerçant coupe son budget pub dès que la saison ralentit, un autre teste trois mois puis arrête. Résultat : tu dois sans cesse remplir ton pipeline de nouveaux clients pour compenser, et trouver ces commerces, un par un, te dévore un temps que tu devrais passer à faire tourner les campagnes.",
        "Le pire, c'est que tes meilleurs prospects sont les plus durs à trouver. Un restaurant invisible sur Google, un salon avec une note catastrophique, un artisan sans aucune présence en ligne : ce sont exactement les commerces à qui tu apportes le plus de valeur. Mais aucune base de prospection ne les référence, ils sont trop petits, trop locaux pour Apollo ou Pharow.",
      ],
      solutionTitle: "Décris le commerce à aider. Andoxa le trouve.",
      solutionIntro:
        "En une phrase, tu obtiens une liste de commerces locaux avec un vrai problème de visibilité, celui que tu sais résoudre.",
      queries: [
        "Restaurants de Marseille avec une note Google sous 4 étoiles",
        "Commerces sans site web ni fiche Google optimisée en Île-de-France",
        "Salons et instituts de beauté peu visibles en ligne à Lyon",
      ],
      solutionOutro:
        "Andoxa cherche en temps réel dans les sources françaises, avis Google, Pages Jaunes, SIRENE, repère les signaux de faible visibilité, qualifie chaque commerce, et t'enrichit le contact du gérant avec un email vérifié. Tu récupères une liste ciblée, prête à démarcher, où chaque prospect a exactement le problème que tu vends.",
      usecasesHeading: "Quatre façons de remplir ton pipeline de commerces.",
      usecases: [
        {
          title: "Cible les mauvaises notes",
          desc: "Un commerce mal noté perd des clients tous les jours, et c'est ton meilleur pitch. Andoxa te sort les fiches sous 4 étoiles avec le détail des avis, pour que tu arrives avec la solution avant même le premier appel.",
        },
        {
          title: "Trouve les invisibles",
          desc: "Pas de site, pas de fiche Google, aucune pub : ces commerces sont ta cible parfaite pour une prestation d'acquisition. Andoxa les repère par secteur et par zone.",
        },
        {
          title: "Repère les nouvelles ouvertures",
          desc: "Un commerce qui vient d'ouvrir a un besoin urgent de se faire connaître, et un budget à déployer. Andoxa détecte les immatriculations récentes, tu es le premier à lui proposer une campagne.",
        },
        {
          title: "Renouvelle ton pipeline en continu",
          desc: "Ne subis plus le départ d'un client. Génère une nouvelle liste de commerces à démarcher en quelques minutes, autant de fois que tu veux, pour garder ton chiffre stable.",
        },
      ],
      whyTitle: "Le seul outil qui voit vraiment le tissu commercial français.",
      whyPara:
        "Les commerces locaux sont invisibles pour les outils internationaux. Andoxa, lui, exploite les sources françaises que ces commerces alimentent malgré eux : leurs avis Google, leur fiche Pages Jaunes, leur immatriculation SIRENE. Là où les autres ne voient rien, Andoxa voit un prospect avec un problème que tu sais résoudre. Simple, en français, conforme RGPD par construction.",
      sources: ["Avis Google", "Pages Jaunes", "SIRENE", "Conforme RGPD"],
      ctaTitle: "Tes prochaines campagnes commencent ici.",
      ctaSubtitle: CTA_SUB_FR,
    },
    en: {
      hero: {
        surtitre: "For local marketing agencies",
        titre: "The businesses that need visibility, found for you.",
        subtitle:
          "Your next campaign needs clients. Andoxa surfaces the local businesses struggling online, poorly rated, barely visible, no presence, ready to reach out to, with the owner's contact.",
      },
      problemTitle: "Your revenue depends on a steady flow of new businesses.",
      problemParas: [
        "Local marketing is a business of constant renewal. One owner cuts their ad budget the moment the season slows; another tests for three months then stops. So you have to keep refilling your pipeline with new clients to make up for it, and finding those businesses one by one eats the time you should spend running campaigns.",
        "The worst part: your best prospects are the hardest to find. A restaurant invisible on Google, a salon with a terrible rating, a contractor with no online presence at all, those are exactly the businesses you bring the most value to. But no prospecting database lists them, they're too small, too local for Apollo or ZoomInfo.",
      ],
      solutionTitle: "Describe the business to help. Andoxa finds it.",
      solutionIntro:
        "In one sentence, you get a list of local businesses with a real visibility problem, the one you know how to solve.",
      queries: [
        "Restaurants in Houston with a Google rating under 4 stars",
        "Businesses with no website or optimized Google listing in Denver",
        "Salons and beauty studios with low online visibility in Miami",
      ],
      solutionOutro:
        "Andoxa searches local sources in real time, Google reviews, listings, business registries, spots the low-visibility signals, qualifies each business, and enriches the owner's contact with a verified email. You get a targeted, ready-to-work list where every prospect has exactly the problem you sell.",
      usecasesHeading: "Four ways to fill your pipeline with businesses.",
      usecases: [
        {
          title: "Target the bad ratings",
          desc: "A poorly rated business loses customers every day, and it's your best pitch. Andoxa surfaces listings under 4 stars with the reviews spelled out, so you show up with the solution before the first call.",
        },
        {
          title: "Find the invisible ones",
          desc: "No site, no Google listing, no ads: these businesses are your perfect target for an acquisition service. Andoxa spots them by industry and area.",
        },
        {
          title: "Catch new openings",
          desc: "A business that just opened urgently needs to get known, and has a budget to spend. Andoxa detects recent registrations, so you're first to pitch a campaign.",
        },
        {
          title: "Refill your pipeline continuously",
          desc: "Stop dreading a client leaving. Generate a fresh list of businesses to reach out to in minutes, as often as you want, to keep revenue steady.",
        },
      ],
      whyTitle: "The only tool that truly sees local businesses.",
      whyPara:
        "Local businesses are invisible to global tools. Andoxa taps the sources they feed without realizing it: their Google reviews, their listings, their public registrations. Where others see nothing, Andoxa sees a prospect with a problem you know how to solve. Simple, real-time, searchable in plain English.",
      sources: SOURCES_EN,
      ctaTitle: "Your next campaigns start here.",
      ctaSubtitle: CTA_SUB_EN,
    },
  },

  "commerciaux-business-developers": {
    video: "/videos/persona-commerciaux-business-developers.mp4",
    icons: [Gauge, Flame, UserCheck, MapPin],
    fr: {
      hero: {
        surtitre: "Pour les commerciaux & business developers",
        titre: "Passe moins de temps à chercher. Plus de temps à closer.",
        subtitle:
          "Ton job, c'est de vendre, pas de scraper Google Maps. Andoxa te construit une liste de prospects qualifiés en une phrase, avec le bon contact, pour que tu passes tes journées au téléphone, pas à préparer.",
      },
      problemTitle: "Tu perds la moitié de ton temps avant même le premier appel.",
      problemParas: [
        "Un commercial passe une part énorme de sa semaine à construire ses listes : chercher les bonnes boîtes, vérifier qu'elles matchent ta cible, trouver le décideur, dénicher un email qui fonctionne. Tout ça, avant même de commencer à vendre. Et si tu prospectes le tissu local, commerces, TPE, prestataires de terrain, c'est encore pire : ces prospects ne sont dans aucune base propre. Tu bricoles entre Google Maps, LinkedIn, des recherches à la main.",
        "Résultat : le temps que tu passes à préparer, c'est du temps que tu ne passes pas à closer. Et ton quota, lui, ne t'attend pas.",
      ],
      solutionTitle: "Ta liste de prospects qualifiés, prête en une phrase.",
      solutionIntro:
        "Décris ta cible, Andoxa te sort la liste, qualifiée, enrichie, prête à attaquer. Tu arrives directement à l'étape qui compte : le contact.",
      queries: [
        "Commerces de moins de 20 salariés à démarcher en Île-de-France",
        "Entreprises qui viennent de recruter dans mon secteur",
        "Restaurants mal notés et sans site à Lyon",
      ],
      solutionOutro:
        "Andoxa cherche en temps réel dans les sources françaises, qualifie chaque prospect avec un score de correspondance, et t'enrichit le contact du décideur avec un email vérifié. Tu récupères une liste exportable, prête à charger dans ton outil de prospection, et tu passes ta journée à vendre, pas à préparer.",
      usecasesHeading: "Quatre façons de passer plus de temps à vendre.",
      usecases: [
        {
          title: "Remplis ton pipeline plus vite",
          desc: "Fini les heures de recherche manuelle. Génère une liste de prospects qualifiés en quelques minutes, autant de fois que ton quota l'exige.",
        },
        {
          title: "Priorise les prospects chauds",
          desc: "Chaque prospect arrive avec un score de correspondance et le signal qui le qualifie (recrutement, croissance, mauvaise note…). Tu sais qui appeler en premier, tu ne perds pas ton énergie sur les tièdes.",
        },
        {
          title: "Récupère le bon décideur",
          desc: "Pas le standard : le vrai décideur, avec un email vérifié. Prêt à contacter, sans passer par cinq intermédiaires.",
        },
        {
          title: "Attaque le local que les autres ratent",
          desc: "Les commerces et TPE de terrain sont invisibles dans Apollo ou Pharow. Andoxa te les sort, un vivier de prospects que tes concurrents ne touchent même pas.",
        },
      ],
      whyTitle: "Conçu pour vendre au tissu local français.",
      whyPara:
        "Andoxa exploite les sources que les outils internationaux ignorent : SIRENE, Pages Jaunes, avis Google. Là où Apollo et Pharow s'arrêtent aux grandes entreprises, Andoxa descend dans le tissu local, commerces, artisans, TPE, et te sort des prospects qualifiés que personne d'autre ne trouve. En français, conforme RGPD, prêt à charger dans ta séquence.",
      sources: ["SIRENE", "Pages Jaunes", "Avis Google", "Conforme RGPD"],
      ctaTitle: "Ton quota n'attendra pas. Andoxa non plus.",
      ctaSubtitle: CTA_SUB_FR,
    },
    en: {
      hero: {
        surtitre: "For sales & business developers",
        titre: "Spend less time searching. More time closing.",
        subtitle:
          "Your job is to sell, not to scrape Google Maps. Andoxa builds you a list of qualified prospects in one sentence, with the right contact, so you spend your days on the phone, not on prep.",
      },
      problemTitle: "You lose half your time before the first call.",
      problemParas: [
        "A rep spends a huge chunk of the week building lists: finding the right companies, checking they fit your target, finding the decision-maker, digging up an email that works. All of it, before you even start selling. And if you prospect local businesses, shops, SMBs, on-the-ground providers, it's even worse: those prospects aren't in any clean database. You cobble together Google Maps, LinkedIn, manual searches.",
        "The result: the time you spend prepping is time you don't spend closing. And your quota won't wait for you.",
      ],
      solutionTitle: "Your list of qualified prospects, ready in one sentence.",
      solutionIntro:
        "Describe your target, Andoxa hands you the list, qualified, enriched, ready to work. You jump straight to the step that matters: the contact.",
      queries: [
        "Businesses under 20 employees to reach out to in Atlanta",
        "Companies that just hired in my industry",
        "Poorly rated restaurants with no website in Chicago",
      ],
      solutionOutro:
        "Andoxa searches local sources in real time, qualifies each prospect with a fit score, and enriches the decision-maker's contact with a verified email. You get an exportable list, ready to load into your outreach tool, and you spend your day selling, not prepping.",
      usecasesHeading: "Four ways to spend more time selling.",
      usecases: [
        {
          title: "Fill your pipeline faster",
          desc: "No more hours of manual research. Generate a list of qualified prospects in minutes, as often as your quota demands.",
        },
        {
          title: "Prioritize the hot prospects",
          desc: "Every prospect arrives with a fit score and the signal that qualifies it (hiring, growth, bad rating…). You know who to call first, and you don't burn energy on the lukewarm ones.",
        },
        {
          title: "Get the right decision-maker",
          desc: "Not the front desk: the actual decision-maker, with a verified email. Ready to contact, without going through five gatekeepers.",
        },
        {
          title: "Work the local market others miss",
          desc: "Local businesses and SMBs are invisible in Apollo or ZoomInfo. Andoxa surfaces them, a pool of prospects your competitors don't even touch.",
        },
      ],
      whyTitle: "Built for selling to local businesses.",
      whyPara:
        "Andoxa taps the sources global tools ignore: Google Maps, business registries, reviews. Where Apollo and ZoomInfo stop at large companies, Andoxa goes down into local businesses, shops, contractors, SMBs, and surfaces qualified prospects no one else finds. Real-time, ready to load into your sequence.",
      sources: SOURCES_EN,
      ctaTitle: "Your quota won't wait. Neither will Andoxa.",
      ctaSubtitle: CTA_SUB_EN,
    },
  },

  "fondateurs-tpe-pme": {
    video: "/videos/persona-fondateurs-tpe-pme.mp4",
    icons: [CalendarClock, Copy, Sparkles, Zap],
    fr: {
      hero: {
        surtitre: "Pour les fondateurs de TPE & PME",
        titre: "Tu fais tout, y compris trouver tes clients. Andoxa allège cette partie.",
        subtitle:
          "Quand on dirige une petite structure, la prospection passe souvent après tout le reste, et le pipeline en souffre. Andoxa te trouve tes prochains clients en une phrase, pour que tu ne repartes plus jamais de zéro.",
      },
      problemTitle: "Tu portes toutes les casquettes. La prospection, c'est celle qu'on sacrifie.",
      problemParas: [
        "Diriger une TPE ou une PME, c'est jongler entre la production, la gestion, les clients existants, l'administratif… et quelque part au fond de la liste, trouver de nouveaux clients. Le problème, c'est que cette dernière casquette, c'est celle qui remplit ton chiffre, et c'est toujours celle qu'on repousse par manque de temps.",
        "Alors soit tu n'as pas d'équipe commerciale et tu prospectes toi-même entre deux urgences, soit tu paies un outil conçu pour de grandes équipes sales que tu n'utilises qu'à 10 %. Dans les deux cas, tu passes trop de temps à chercher des prospects, pour un résultat en dents de scie : des pics de clients suivis de creux qui te stressent.",
      ],
      solutionTitle: "Décris ton client idéal. Andoxa construit ta liste.",
      solutionIntro:
        "Pas besoin d'être commercial ni de maîtriser un outil complexe. Tu décris la cible en français courant, Andoxa te sort une liste de prospects qualifiés, avec le bon contact.",
      queries: [
        "Entreprises de mon secteur qui viennent de recruter en Île-de-France",
        "PME de moins de 30 salariés à démarcher autour de Lyon",
        "Sociétés qui correspondent à mes meilleurs clients actuels",
      ],
      solutionOutro:
        "Andoxa cherche en temps réel dans les sources françaises, qualifie chaque prospect selon les signaux qui comptent, et t'enrichit le contact du décideur avec un email vérifié. Tu récupères une liste prête à démarcher, de quoi garder ton pipeline plein sans y passer tes soirées.",
      usecasesHeading: "Quatre façons de garder ton pipeline plein.",
      usecases: [
        {
          title: "Prospecte sans y passer tes journées",
          desc: "Tu n'as pas le temps de chercher des clients à la main entre deux urgences. Andoxa te génère une liste qualifiée en quelques minutes, quand tu veux, autant de fois que nécessaire.",
        },
        {
          title: "Trouve des entreprises comme tes meilleurs clients",
          desc: "Décris le profil de tes clients qui marchent le mieux, et Andoxa trouve des entreprises similaires à démarcher. Tu répliques ce qui fonctionne déjà.",
        },
        {
          title: "Repère les entreprises au bon moment",
          desc: "Une boîte qui recrute, qui grandit, qui vient de se créer : ce sont des signaux d'un besoin. Andoxa les détecte pour que tu contactes au moment où on est le plus réceptif.",
        },
        {
          title: "Sans compétence commerciale ni outil compliqué",
          desc: "Pas de config, pas de jargon, pas d'équipe sales requise. Tu décris ta cible, tu reçois ta liste. C'est fait pour un dirigeant qui n'a ni le temps ni l'envie de devenir expert en prospection.",
        },
      ],
      whyTitle: "La prospection simple, pensée pour les petites structures françaises.",
      whyPara:
        "Andoxa est conçu pour aller à l'essentiel : tu décris, tu reçois, tu contactes. Pas d'usine à gaz. Et surtout, il exploite les sources françaises (SIRENE, Pages Jaunes, avis Google) qu'aucun outil international ne maîtrise vraiment, pour trouver des entreprises que les grosses bases ratent. Simple, en français, conforme RGPD par construction.",
      sources: ["SIRENE", "Pages Jaunes", "Avis Google", "Conforme RGPD"],
      ctaTitle: "Garde ton pipeline plein, sans y sacrifier tes soirées.",
      ctaSubtitle: CTA_SUB_FR,
    },
    en: {
      hero: {
        surtitre: "For SMB founders",
        titre: "You do everything, including finding customers. Andoxa lightens that part.",
        subtitle:
          "When you run a small company, prospecting always comes after everything else, and the pipeline suffers. Andoxa finds your next customers in one sentence, so you never start from zero again.",
      },
      problemTitle: "You wear every hat. Prospecting is the one you sacrifice.",
      problemParas: [
        "Running a small business means juggling delivery, operations, existing clients, admin… and somewhere at the bottom of the list, finding new customers. The problem is that this last hat is the one that fills your revenue, and it's always the one you push back for lack of time.",
        "So either you have no sales team and prospect yourself between two fires, or you pay for a tool built for big sales teams that you use at 10%. Either way, you spend too much time hunting for prospects, for a jagged result: bursts of customers followed by stressful gaps.",
      ],
      solutionTitle: "Describe your ideal customer. Andoxa builds your list.",
      solutionIntro:
        "No sales skills required, no complex tool to master. You describe the target in plain English, Andoxa hands you a list of qualified prospects, with the right contact.",
      queries: [
        "Companies in my industry that just hired in the Northeast",
        "Businesses under 30 employees to reach out to around Dallas",
        "Companies that look like my best current customers",
      ],
      solutionOutro:
        "Andoxa searches local sources in real time, qualifies each prospect on the signals that matter, and enriches the decision-maker's contact with a verified email. You get a ready-to-work list, enough to keep your pipeline full without spending your evenings on it.",
      usecasesHeading: "Four ways to keep your pipeline full.",
      usecases: [
        {
          title: "Prospect without spending your days on it",
          desc: "You don't have time to hunt for customers by hand between two fires. Andoxa generates a qualified list in minutes, whenever you want, as often as you need.",
        },
        {
          title: "Find companies like your best customers",
          desc: "Describe the profile of the customers who work best for you, and Andoxa finds similar companies to reach out to. You replicate what already works.",
        },
        {
          title: "Catch companies at the right moment",
          desc: "A company that's hiring, growing, or just got created: those are signals of a need. Andoxa detects them so you reach out when they're most receptive.",
        },
        {
          title: "No sales skills or complicated tool",
          desc: "No setup, no jargon, no sales team required. You describe your target, you get your list. Built for a founder with neither the time nor the wish to become a prospecting expert.",
        },
      ],
      whyTitle: "Simple prospecting, built for small businesses.",
      whyPara:
        "Andoxa is designed to cut to the essentials: you describe, you receive, you reach out. No over-engineering. And it taps the local sources (Google Maps, business registries, reviews) that global tools don't truly master, to find companies the big databases miss. Simple, real-time, in plain English.",
      sources: SOURCES_EN,
      ctaTitle: "Keep your pipeline full, without sacrificing your evenings.",
      ctaSubtitle: CTA_SUB_EN,
    },
  },
};
