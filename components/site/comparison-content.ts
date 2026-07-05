// Contenu des pages comparatives « Andoxa vs X ».
// Données séparées du rendu : le template <ComparisonTemplate> consomme un objet
// ComparisonContent. Pour ajouter un comparatif (Pharow, Scrap.io, Clay), il
// suffit d'ajouter un objet ici et une page qui le passe au template.

export type CellStatus = "yes" | "no" | "warning" | "info";

export type ComparisonCell = { status: CellStatus; text?: string };

export type ComparisonRow = {
  critere: string;
  andoxa: ComparisonCell;
  competitor: ComparisonCell;
};

export type ComparisonContent = {
  competitor: { name: string; slug: string; tagline: string };
  hero: { surtitre: string; titre: string; sousTitre: string; cta: string };
  essentiel: string;
  comparisonTable: {
    columns: [string, string, string];
    rows: ComparisonRow[];
  };
  whenCompetitor: { titre: string; texte: string };
  whenAndoxa: { titre: string; texte: string };
  leFond: { titre: string; texte: string };
  ctaFinal: { titre: string; sousTitre: string; cta: string };
};

const APOLLO: ComparisonContent = {
  competitor: {
    name: "Apollo",
    slug: "apollo",
    tagline: "Base de données B2B mondiale",
  },
  hero: {
    surtitre: "Comparatif",
    titre: "Andoxa vs Apollo : lequel pour trouver tes clients ?",
    sousTitre:
      "Apollo est une référence pour prospecter les grandes entreprises B2B. Mais si tes clients sont des commerces, des TPE ou des entreprises locales, il te laisse dans le noir. Voici où chaque outil brille, et pourquoi ça change tout selon qui tu cibles.",
    cta: "Rejoindre la waitlist",
  },
  essentiel:
    "Apollo est une base de données mondiale, taillée pour les équipes qui vendent à des entreprises tech et structurées. Andoxa cherche le web français en temps réel pour trouver les commerces et TPE locales qu'aucune base ne référence. Le bon choix dépend entièrement de qui tu veux atteindre.",
  comparisonTable: {
    columns: ["Critère", "Andoxa", "Apollo"],
    rows: [
      {
        critere: "Approche",
        andoxa: {
          status: "info",
          text: "Recherche web en temps réel, en langage naturel",
        },
        competitor: {
          status: "info",
          text: "Base de données pré-constituée, filtres",
        },
      },
      {
        critere: "Cible idéale",
        andoxa: {
          status: "info",
          text: "Commerces locaux, TPE, artisans, entreprises françaises",
        },
        competitor: {
          status: "info",
          text: "Grandes entreprises et PME tech B2B",
        },
      },
      {
        critere: "Couverture du tissu local français",
        andoxa: { status: "yes", text: "Cœur du produit" },
        competitor: { status: "no", text: "Quasi inexistante" },
      },
      {
        critere: "Sources françaises (SIRENE, INPI, Pages Jaunes, avis Google)",
        andoxa: { status: "yes", text: "Natives" },
        competitor: { status: "no", text: "Non exploitées" },
      },
      {
        critere: "Données en temps réel",
        andoxa: { status: "yes", text: "Sourcées à chaque recherche" },
        competitor: { status: "warning", text: "Base rafraîchie périodiquement" },
      },
      {
        critere:
          "Ciblage par signal local (note Google, absence de site, immatriculation)",
        andoxa: { status: "yes" },
        competitor: { status: "no" },
      },
      {
        critere: "Recherche en langage naturel",
        andoxa: { status: "yes", text: "Décris ta cible en une phrase" },
        competitor: { status: "warning", text: "Filtres à configurer" },
      },
      {
        critere: "Base d'entreprises tech / internationales",
        andoxa: { status: "warning", text: "Non spécialisé" },
        competitor: { status: "yes", text: "Très large" },
      },
      {
        critere: "Emails & téléphones vérifiés",
        andoxa: { status: "yes", text: "Cascade de fournisseurs" },
        competitor: { status: "yes" },
      },
      {
        critere: "Conformité RGPD (données françaises)",
        andoxa: { status: "yes", text: "Par construction" },
        competitor: { status: "warning", text: "Base américaine" },
      },
      {
        critere: "Séquençage d'emails intégré",
        andoxa: { status: "no", text: "Tu utilises ton propre outil" },
        competitor: { status: "yes", text: "Intégré" },
      },
      {
        critere: "Idéal pour",
        andoxa: { status: "info", text: "Vendre au local français" },
        competitor: {
          status: "info",
          text: "Vendre à des boîtes tech à l'international",
        },
      },
    ],
  },
  whenCompetitor: {
    titre: "Apollo est un excellent choix si…",
    texte:
      "Tu vends à des entreprises tech, des scale-ups ou des PME structurées, en France ou à l'international. Tu cibles des profils clairement présents sur LinkedIn (dirigeants, VP, responsables identifiés). Tu veux une base immense et un séquenceur intégré dans le même outil. Pour ce terrain, Apollo est une valeur sûre, et Andoxa n'a pas vocation à le remplacer.",
  },
  whenAndoxa: {
    titre: "Andoxa est fait pour toi si…",
    texte:
      "Tes clients sont des commerces, des artisans, des TPE ou des entreprises locales françaises, exactement ceux qu'Apollo ne référence pas. Tu veux cibler par signal local : une note Google basse, l'absence de site web, une immatriculation récente. Tu préfères décrire ta cible en une phrase plutôt que jongler avec des filtres. Et tu veux des données françaises fraîches, conformes RGPD, que les bases internationales ne verront jamais.",
  },
  leFond: {
    titre:
      "Ce n'est pas une question de « meilleur ». C'est une question de terrain.",
    texte:
      "Apollo et Andoxa répondent à deux mondes différents. Apollo excelle sur les grandes entreprises B2B présentes dans les bases mondiales. Andoxa existe précisément pour l'angle mort d'Apollo : le tissu commercial local français, invisible dans les databases, mais plein de prospects pour qui sait les trouver. Si tu vends au local, Apollo te laissera chercher dans le vide, Andoxa te sortira des clients qu'aucun autre outil ne connaît.",
  },
  ctaFinal: {
    titre: "Tes clients ne sont pas dans Apollo. Ils sont dans Andoxa.",
    sousTitre:
      "Andoxa arrive bientôt. Rejoins la liste d'attente pour un accès prioritaire au lancement.",
    cta: "Rejoindre la waitlist",
  },
};

const CLAY: ComparisonContent = {
  competitor: {
    name: "Clay",
    slug: "clay",
    tagline: "Enrichissement et automatisation avancés",
  },
  hero: {
    surtitre: "Comparatif",
    titre: "Andoxa vs Clay : la puissance ou la simplicité ?",
    sousTitre:
      "Clay est un outil d'enrichissement redoutable, à condition de savoir construire ses workflows. Andoxa vise l'inverse : la même intention, en une phrase, sans être expert. Voici lequel correspond à ta façon de travailler.",
    cta: "Rejoindre la waitlist",
  },
  essentiel:
    "Clay est une plateforme d'enrichissement ultra-puissante et flexible, pensée pour les experts growth qui veulent tout configurer eux-mêmes. Andoxa fait le choix inverse : tu décris ta cible en français, l'agent s'occupe de tout, avec un ancrage natif sur les sources françaises. Puissance et contrôle d'un côté, simplicité et rapidité de l'autre.",
  comparisonTable: {
    columns: ["Critère", "Andoxa", "Clay"],
    rows: [
      {
        critere: "Approche",
        andoxa: {
          status: "info",
          text: "Décris ta cible en une phrase, l'agent fait tout",
        },
        competitor: {
          status: "info",
          text: "Tu construis tes propres workflows d'enrichissement",
        },
      },
      {
        critere: "Prise en main",
        andoxa: { status: "yes", text: "Immédiate, aucun apprentissage" },
        competitor: { status: "no", text: "Courbe d'apprentissage raide" },
      },
      {
        critere: "Pour qui",
        andoxa: {
          status: "info",
          text: "Agences, freelances, commerciaux, sans compétence technique",
        },
        competitor: { status: "info", text: "Experts growth / ops techniques" },
      },
      {
        critere: "Recherche en langage naturel",
        andoxa: { status: "yes", text: "Cœur du produit" },
        competitor: {
          status: "warning",
          text: "Nécessite de configurer les colonnes et sources",
        },
      },
      {
        critere: "Puissance et flexibilité d'enrichissement",
        andoxa: { status: "warning", text: "Optimisé pour un usage direct" },
        competitor: { status: "yes", text: "Quasi illimitée, très granulaire" },
      },
      {
        critere: "Temps de mise en place",
        andoxa: { status: "yes", text: "Quelques minutes" },
        competitor: {
          status: "no",
          text: "Long, construction des workflows",
        },
      },
      {
        critere:
          "Sources françaises natives (SIRENE, INPI, Pages Jaunes, avis Google)",
        andoxa: { status: "yes", text: "Intégrées" },
        competitor: {
          status: "warning",
          text: "À brancher soi-même si disponibles",
        },
      },
      {
        critere: "Couverture du tissu local français",
        andoxa: { status: "yes", text: "Cœur du produit" },
        competitor: {
          status: "warning",
          text: "Possible mais à construire manuellement",
        },
      },
      {
        critere:
          "Ciblage par signal local (note Google, absence de site, immatriculation)",
        andoxa: { status: "yes", text: "Natif" },
        competitor: {
          status: "warning",
          text: "Selon les sources que tu branches",
        },
      },
      {
        critere: "Emails & téléphones vérifiés",
        andoxa: { status: "yes", text: "Cascade de fournisseurs incluse" },
        competitor: { status: "yes", text: "Waterfall configurable" },
      },
      {
        critere: "Contrôle granulaire du process",
        andoxa: { status: "warning", text: "L'agent gère pour toi" },
        competitor: { status: "yes", text: "Contrôle total" },
      },
      {
        critere: "Conformité RGPD (données françaises)",
        andoxa: { status: "yes", text: "Par construction" },
        competitor: {
          status: "warning",
          text: "Dépend des sources branchées",
        },
      },
      {
        critere: "Idéal pour",
        andoxa: {
          status: "info",
          text: "Aller vite, sans compétence technique",
        },
        competitor: {
          status: "info",
          text: "Construire des workflows sur-mesure complexes",
        },
      },
    ],
  },
  whenCompetitor: {
    titre: "Clay est un excellent choix si…",
    texte:
      "Tu es un expert growth ou ops, à l'aise avec les outils techniques, et tu veux un contrôle total sur chaque étape de ton enrichissement. Tu construis des workflows sur-mesure, tu branches tes propres sources, tu optimises chaque colonne. Tu as le temps (et l'envie) de maîtriser un outil puissant. Pour ce niveau de sophistication et de flexibilité, Clay est difficile à battre, et Andoxa ne cherche pas à jouer ce jeu-là.",
  },
  whenAndoxa: {
    titre: "Andoxa est fait pour toi si…",
    texte:
      "Tu veux le résultat, pas la complexité. Tu n'as ni le temps ni l'envie de devenir expert d'un outil : tu décris ta cible en français, tu reçois ta liste. Tu cibles le tissu local français (commerces, TPE, artisans) et tu veux des sources françaises déjà intégrées, sans rien brancher. Et tu préfères aller vite aujourd'hui plutôt que de passer des heures à construire un workflow parfait.",
  },
  leFond: {
    titre: "Deux philosophies opposées de la prospection.",
    texte:
      "Clay mise sur la puissance et le contrôle : tout est possible, à condition de le construire. Andoxa mise sur la simplicité et la vitesse : tu décris, l'agent exécute. Clay récompense l'expertise et le temps investi ; Andoxa récompense ceux qui veulent des résultats sans devenir techniciens. Si ta prospection est un métier à part entière que tu veux optimiser à l'infini, Clay te ravira. Si tu veux juste trouver tes prochains clients français sans y passer tes journées, Andoxa est fait pour ça.",
  },
  ctaFinal: {
    titre: "La puissance de l'enrichissement, sans la complexité.",
    sousTitre:
      "Andoxa arrive bientôt. Rejoins la liste d'attente pour un accès prioritaire au lancement.",
    cta: "Rejoindre la waitlist",
  },
};

const SALES_NAVIGATOR: ComparisonContent = {
  competitor: {
    name: "Sales Navigator",
    slug: "sales-navigator",
    tagline: "Prospection basée sur LinkedIn",
  },
  hero: {
    surtitre: "Comparatif",
    titre: "Andoxa vs Sales Navigator : au-delà de LinkedIn",
    sousTitre:
      "Sales Navigator est imbattable pour trouver des décideurs présents sur LinkedIn. Mais tes clients locaux, commerces, artisans, TPE, n'y sont pas. Andoxa va les chercher là où LinkedIn ne regarde pas, et te donne le contact direct.",
    cta: "Rejoindre la waitlist",
  },
  essentiel:
    "Sales Navigator exploite la donnée LinkedIn pour cibler des professionnels et décideurs présents sur le réseau. Andoxa cherche le web français en temps réel, y compris tout le tissu local absent de LinkedIn, et livre des contacts directs enrichis. Le bon choix dépend de si tes clients sont sur LinkedIn… ou pas.",
  comparisonTable: {
    columns: ["Critère", "Andoxa", "Sales Navigator"],
    rows: [
      {
        critere: "Approche",
        andoxa: {
          status: "info",
          text: "Recherche web en temps réel, en langage naturel",
        },
        competitor: {
          status: "info",
          text: "Recherche filtrée dans la base LinkedIn",
        },
      },
      {
        critere: "Cible idéale",
        andoxa: {
          status: "info",
          text: "Commerces locaux, TPE, artisans, entreprises françaises",
        },
        competitor: {
          status: "info",
          text: "Cadres et décideurs présents sur LinkedIn",
        },
      },
      {
        critere: "Couverture du tissu local français",
        andoxa: { status: "yes", text: "Cœur du produit" },
        competitor: {
          status: "no",
          text: "Quasi absente (peu de commerces/TPE sur LinkedIn)",
        },
      },
      {
        critere: "Données LinkedIn (cadres, décideurs, gros comptes)",
        andoxa: { status: "warning", text: "Non spécialisé LinkedIn" },
        competitor: { status: "yes", text: "La référence" },
      },
      {
        critere: "Sources françaises (SIRENE, INPI, Pages Jaunes, avis Google)",
        andoxa: { status: "yes", text: "Natives" },
        competitor: { status: "no", text: "Non exploitées" },
      },
      {
        critere: "Coordonnées directes (email, téléphone)",
        andoxa: { status: "yes", text: "Emails vérifiés inclus" },
        competitor: {
          status: "no",
          text: "Aucune, profil LinkedIn seul, outil tiers requis",
        },
      },
      {
        critere:
          "Ciblage par signal local (note Google, absence de site, immatriculation)",
        andoxa: { status: "yes", text: "Natif" },
        competitor: { status: "no" },
      },
      {
        critere: "Signaux d'intention (changement de poste, croissance)",
        andoxa: { status: "warning", text: "Certains signaux via le web" },
        competitor: { status: "yes", text: "Riches, basés sur LinkedIn" },
      },
      {
        critere: "Recherche en langage naturel",
        andoxa: { status: "yes", text: "Décris ta cible en une phrase" },
        competitor: {
          status: "warning",
          text: "Filtres avancés à configurer",
        },
      },
      {
        critere: "Prospection hors LinkedIn",
        andoxa: { status: "yes", text: "Tout le web français" },
        competitor: { status: "no", text: "Limité à LinkedIn" },
      },
      {
        critere: "Conformité RGPD (données françaises)",
        andoxa: { status: "yes", text: "Par construction" },
        competitor: { status: "warning", text: "Cadre LinkedIn" },
      },
      {
        critere: "Idéal pour",
        andoxa: {
          status: "info",
          text: "Vendre au local français, avec contacts directs",
        },
        competitor: {
          status: "info",
          text: "Vendre à des décideurs présents sur LinkedIn",
        },
      },
    ],
  },
  whenCompetitor: {
    titre: "Sales Navigator est un excellent choix si…",
    texte:
      "Tu vends à des cadres, des dirigeants ou des décideurs d'entreprises structurées, activement présents sur LinkedIn. Tu veux exploiter les signaux du réseau (changements de poste, croissance d'équipe, relations communes) et les filtres avancés de LinkedIn. Pour prospecter le B2B « LinkedIn-visible », c'est une référence, et Andoxa ne cherche pas à remplacer ça.",
  },
  whenAndoxa: {
    titre: "Andoxa est fait pour toi si…",
    texte:
      "Tes clients sont des commerces, des artisans, des TPE ou des entreprises locales, ceux qui n'ont pas de présence active sur LinkedIn. Tu veux les trouver là où LinkedIn ne regarde pas, et surtout obtenir un contact direct (email vérifié), pas juste un profil. Tu veux cibler par signal local (note Google, absence de site, immatriculation) et t'appuyer sur les sources françaises officielles.",
  },
  leFond: {
    titre: "Tout dépend d'un point : tes clients sont-ils sur LinkedIn ?",
    texte:
      "Sales Navigator est puissant, mais il ne voit que le monde LinkedIn. Si tes clients sont des cadres de grandes boîtes, parfait. Mais le tissu commercial local français, le restaurant, le salon, l'artisan, la TPE, n'est presque pas sur LinkedIn. Pour ces prospects, Sales Nav est aveugle, et même quand il trouve quelqu'un, il ne te donne pas son email. Andoxa existe pour cet angle mort : trouver le local invisible, et te livrer le contact direct pour l'atteindre.",
  },
  ctaFinal: {
    titre:
      "Tes clients ne sont pas tous sur LinkedIn. Andoxa les trouve quand même.",
    sousTitre:
      "Andoxa arrive bientôt. Rejoins la liste d'attente pour un accès prioritaire au lancement.",
    cta: "Rejoindre la waitlist",
  },
};

const SCRAP_IO: ComparisonContent = {
  competitor: {
    name: "Scrap.io",
    slug: "scrap-io",
    tagline: "Scraper Google Maps",
  },
  hero: {
    surtitre: "Comparatif",
    titre: "Andoxa vs Scrap.io : la liste brute ou le client qualifié ?",
    sousTitre:
      "Scrap.io extrait tout Google Maps d'une zone. Efficace, mais tu récupères une liste brute à trier, sans contact ni qualification. Andoxa croise plusieurs sources, qualifie chaque prospect et t'enrichit le bon contact. Deux façons très différentes de prospecter le local.",
    cta: "Rejoindre la waitlist",
  },
  essentiel:
    "Scrap.io est un scraper Google Maps : tu choisis une catégorie et une zone, il te sort tous les établissements. Simple, illimité, pas cher, mais mono-source et brut. Andoxa va plus loin : il croise Google Maps avec les sources françaises officielles, qualifie chaque prospect par signal, et t'enrichit le contact du dirigeant. L'un extrait, l'autre qualifie.",
  comparisonTable: {
    columns: ["Critère", "Andoxa", "Scrap.io"],
    rows: [
      {
        critere: "Approche",
        andoxa: {
          status: "info",
          text: "Recherche multi-source + qualification + enrichissement",
        },
        competitor: {
          status: "info",
          text: "Extraction brute de Google Maps",
        },
      },
      {
        critere: "Sources de données",
        andoxa: {
          status: "yes",
          text: "Google Maps + SIRENE + Pages Jaunes + avis + web",
        },
        competitor: { status: "warning", text: "Google Maps uniquement" },
      },
      {
        critere: "Recherche en langage naturel",
        andoxa: { status: "yes", text: "Décris ta cible en une phrase" },
        competitor: { status: "no", text: "Catégorie + zone à sélectionner" },
      },
      {
        critere: "Qualification des prospects (Fit Score, signaux croisés)",
        andoxa: { status: "yes", text: "Chaque prospect scoré et qualifié" },
        competitor: { status: "no", text: "Liste brute à trier soi-même" },
      },
      {
        critere:
          "Ciblage par signal croisé (note + absence de site + immatriculation…)",
        andoxa: { status: "yes", text: "Croisement de plusieurs signaux" },
        competitor: { status: "warning", text: "Filtres Google Maps basiques" },
      },
      {
        critere: "Enrichissement du contact (dirigeant, email vérifié)",
        andoxa: { status: "yes", text: "Fondateur + email vérifié" },
        competitor: {
          status: "no",
          text: "Données Google Maps seules (souvent pas d'email)",
        },
      },
      {
        critere: "Données firmographiques (SIREN, effectif, dirigeants)",
        andoxa: { status: "yes", text: "Via SIRENE/INPI" },
        competitor: { status: "no" },
      },
      {
        critere: "Extraction Google Maps en volume",
        andoxa: { status: "yes", text: "Incluse" },
        competitor: { status: "yes", text: "Illimitée, son point fort" },
      },
      {
        critere: "Prix d'entrée",
        andoxa: { status: "info", text: "Modèle par crédits" },
        competitor: { status: "yes", text: "Abonnement simple et abordable" },
      },
      {
        critere: "Liste prête à démarrer (vs à nettoyer)",
        andoxa: { status: "yes", text: "Qualifiée et enrichie" },
        competitor: {
          status: "warning",
          text: "Export à trier et enrichir ailleurs",
        },
      },
      {
        critere: "Conformité RGPD (données françaises)",
        andoxa: { status: "yes", text: "Par construction" },
        competitor: { status: "warning", text: "À vérifier selon usage" },
      },
      {
        critere: "Idéal pour",
        andoxa: {
          status: "info",
          text: "Obtenir des clients qualifiés prêts à contacter",
        },
        competitor: {
          status: "info",
          text: "Extraire un maximum de fiches Google Maps",
        },
      },
    ],
  },
  whenCompetitor: {
    titre: "Scrap.io est un bon choix si…",
    texte:
      "Tu veux simplement extraire un maximum de fiches Google Maps d'une zone donnée, en volume et à petit prix, et que tu es prêt à trier et enrichir la liste toi-même ensuite. Si ton besoin s'arrête à « donne-moi tous les restaurants de cette ville » et que tu gères la suite avec tes propres outils, Scrap.io fait le job simplement, et Andoxa n'a pas vocation à remplacer un simple extracteur.",
  },
  whenAndoxa: {
    titre: "Andoxa est fait pour toi si…",
    texte:
      "Tu ne veux pas une liste brute à nettoyer, mais des prospects déjà qualifiés et prêts à contacter. Tu veux croiser plusieurs signaux (une mauvaise note ET pas de site ET une immatriculation récente), pas juste filtrer Google Maps. Et surtout, tu veux le contact du dirigeant avec un email vérifié, pas juste un numéro de standard. Andoxa te fait gagner tout le travail qui vient après l'extraction.",
  },
  leFond: {
    titre: "Extraire des fiches, ou trouver des clients ?",
    texte:
      "Scrap.io et Andoxa partent du même endroit, le local français, mais s'arrêtent à des points très différents. Scrap.io s'arrête à l'extraction : il te donne la matière brute de Google Maps, à toi de la trier, la qualifier, l'enrichir. Andoxa continue le travail : il croise les sources, garde les prospects qui comptent vraiment, et te livre le contact pour les joindre. Scrap.io te donne une liste ; Andoxa te donne des clients.",
  },
  ctaFinal: {
    titre: "Arrête de trier des listes. Reçois des clients qualifiés.",
    sousTitre:
      "Andoxa arrive bientôt. Rejoins la liste d'attente pour un accès prioritaire au lancement.",
    cta: "Rejoindre la waitlist",
  },
};

// ── Versions EN (repositionnement US : pas de sources FR, $ au lieu de €) ──

const APOLLO_EN: ComparisonContent = {
  competitor: { name: "Apollo", slug: "apollo", tagline: "Global B2B database" },
  hero: {
    surtitre: "Comparison",
    titre: "Andoxa vs Apollo: which one finds your customers?",
    sousTitre:
      "Apollo is a go-to for prospecting large B2B companies. But if your customers are local businesses, small shops or SMBs, it leaves you in the dark. Here's where each tool shines, and why it changes everything depending on who you target.",
    cta: "Join the waitlist",
  },
  essentiel:
    "Apollo is a global database, built for teams selling to tech and structured companies. Andoxa searches the live web to find the local businesses and SMBs that no database lists. The right choice depends entirely on who you want to reach.",
  comparisonTable: {
    columns: ["Criterion", "Andoxa", "Apollo"],
    rows: [
      { critere: "Approach", andoxa: { status: "info", text: "Real-time web search, in natural language" }, competitor: { status: "info", text: "Pre-built database, filters" } },
      { critere: "Ideal target", andoxa: { status: "info", text: "Local businesses, SMBs, contractors" }, competitor: { status: "info", text: "Large enterprises and B2B tech companies" } },
      { critere: "Local business coverage", andoxa: { status: "yes", text: "Core of the product" }, competitor: { status: "no", text: "Barely any" } },
      { critere: "Local sources (Google Maps, business registries, reviews)", andoxa: { status: "yes", text: "Native" }, competitor: { status: "no", text: "Not used" } },
      { critere: "Real-time data", andoxa: { status: "yes", text: "Sourced on every search" }, competitor: { status: "warning", text: "Database refreshed periodically" } },
      { critere: "Local signal targeting (Google rating, no website, new registration)", andoxa: { status: "yes" }, competitor: { status: "no" } },
      { critere: "Natural-language search", andoxa: { status: "yes", text: "Describe your target in one sentence" }, competitor: { status: "warning", text: "Filters to configure" } },
      { critere: "Tech / global company database", andoxa: { status: "warning", text: "Not specialized" }, competitor: { status: "yes", text: "Very large" } },
      { critere: "Verified emails & phones", andoxa: { status: "yes", text: "Provider waterfall" }, competitor: { status: "yes" } },
      { critere: "Data compliance", andoxa: { status: "yes", text: "Privacy-first by design" }, competitor: { status: "warning", text: "Bulk database" } },
      { critere: "Built-in email sequencing", andoxa: { status: "no", text: "Use your own tool" }, competitor: { status: "yes", text: "Included" } },
      { critere: "Best for", andoxa: { status: "info", text: "Selling to local businesses" }, competitor: { status: "info", text: "Selling to tech companies at scale" } },
    ],
  },
  whenCompetitor: {
    titre: "Apollo is a great choice if…",
    texte:
      "You sell to tech companies, scale-ups or structured SMBs, in the US or internationally. You target profiles clearly present on LinkedIn (executives, VPs, identified leaders). You want a massive database and a built-in sequencer in one tool. For that ground, Apollo is a safe bet, and Andoxa isn't trying to replace it.",
  },
  whenAndoxa: {
    titre: "Andoxa is built for you if…",
    texte:
      "Your customers are local businesses, contractors, shops or SMBs, exactly the ones Apollo doesn't list. You want to target by local signal: a low Google rating, no website, a recent registration. You'd rather describe your target in one sentence than juggle filters. And you want fresh, real-time data that global databases will never see.",
  },
  leFond: {
    titre: "It's not about “better.” It's about your terrain.",
    texte:
      "Apollo and Andoxa answer two different worlds. Apollo excels on large B2B companies present in global databases. Andoxa exists precisely for Apollo's blind spot: the local economy, invisible in databases but full of prospects for whoever can find them. If you sell to local businesses, Apollo will have you searching an empty well, Andoxa will surface customers no other tool knows.",
  },
  ctaFinal: {
    titre: "Your customers aren't in Apollo. They're in Andoxa.",
    sousTitre:
      "Andoxa is launching soon. Join the waitlist for priority access at launch.",
    cta: "Join the waitlist",
  },
};

const CLAY_EN: ComparisonContent = {
  competitor: { name: "Clay", slug: "clay", tagline: "Advanced enrichment and automation" },
  hero: {
    surtitre: "Comparison",
    titre: "Andoxa vs Clay: power or simplicity?",
    sousTitre:
      "Clay is a formidable enrichment tool, if you know how to build your workflows. Andoxa goes the other way: the same intent, in one sentence, without being an expert. Here's which one fits how you work.",
    cta: "Join the waitlist",
  },
  essentiel:
    "Clay is an ultra-powerful, flexible enrichment platform, built for growth experts who want to configure everything themselves. Andoxa makes the opposite choice: you describe your target in plain English, the agent handles it all, with native coverage of local business sources. Power and control on one side, simplicity and speed on the other.",
  comparisonTable: {
    columns: ["Criterion", "Andoxa", "Clay"],
    rows: [
      { critere: "Approach", andoxa: { status: "info", text: "Describe your target in one sentence, the agent does it all" }, competitor: { status: "info", text: "You build your own enrichment workflows" } },
      { critere: "Onboarding", andoxa: { status: "yes", text: "Instant, no learning curve" }, competitor: { status: "no", text: "Steep learning curve" } },
      { critere: "Who it's for", andoxa: { status: "info", text: "Agencies, freelancers, salespeople, no technical skills" }, competitor: { status: "info", text: "Technical growth / ops experts" } },
      { critere: "Natural-language search", andoxa: { status: "yes", text: "Core of the product" }, competitor: { status: "warning", text: "Requires configuring columns and sources" } },
      { critere: "Enrichment power and flexibility", andoxa: { status: "warning", text: "Optimized for direct use" }, competitor: { status: "yes", text: "Nearly unlimited, very granular" } },
      { critere: "Time to set up", andoxa: { status: "yes", text: "A few minutes" }, competitor: { status: "no", text: "Long, building the workflows" } },
      { critere: "Native local business sources (Google Maps, registries, reviews)", andoxa: { status: "yes", text: "Built in" }, competitor: { status: "warning", text: "Connect them yourself if available" } },
      { critere: "Local business coverage", andoxa: { status: "yes", text: "Core of the product" }, competitor: { status: "warning", text: "Possible but built manually" } },
      { critere: "Local signal targeting (rating, no website, new registration)", andoxa: { status: "yes", text: "Native" }, competitor: { status: "warning", text: "Depends on the sources you connect" } },
      { critere: "Verified emails & phones", andoxa: { status: "yes", text: "Provider waterfall included" }, competitor: { status: "yes", text: "Configurable waterfall" } },
      { critere: "Granular process control", andoxa: { status: "warning", text: "The agent handles it for you" }, competitor: { status: "yes", text: "Full control" } },
      { critere: "Data compliance", andoxa: { status: "yes", text: "By design" }, competitor: { status: "warning", text: "Depends on connected sources" } },
      { critere: "Best for", andoxa: { status: "info", text: "Moving fast, without technical skills" }, competitor: { status: "info", text: "Building complex custom workflows" } },
    ],
  },
  whenCompetitor: {
    titre: "Clay is a great choice if…",
    texte:
      "You're a growth or ops expert, comfortable with technical tools, and you want full control over every step of your enrichment. You build custom workflows, connect your own sources, optimize every column. You have the time (and the appetite) to master a powerful tool. For that level of sophistication and flexibility, Clay is hard to beat, and Andoxa isn't trying to play that game.",
  },
  whenAndoxa: {
    titre: "Andoxa is built for you if…",
    texte:
      "You want the result, not the complexity. You have neither the time nor the desire to become an expert in a tool: you describe your target in plain English, you get your list. You target local businesses (shops, SMBs, contractors) and you want local sources already built in, nothing to connect. And you'd rather move fast today than spend hours building the perfect workflow.",
  },
  leFond: {
    titre: "Two opposite philosophies of prospecting.",
    texte:
      "Clay bets on power and control: anything is possible, as long as you build it. Andoxa bets on simplicity and speed: you describe, the agent executes. Clay rewards expertise and invested time; Andoxa rewards those who want results without becoming technicians. If prospecting is a craft you want to optimize endlessly, Clay will delight you. If you just want to find your next customers without spending your days on it, Andoxa is built for that.",
  },
  ctaFinal: {
    titre: "The power of enrichment, without the complexity.",
    sousTitre:
      "Andoxa is launching soon. Join the waitlist for priority access at launch.",
    cta: "Join the waitlist",
  },
};

const SALES_NAVIGATOR_EN: ComparisonContent = {
  competitor: { name: "Sales Navigator", slug: "sales-navigator", tagline: "LinkedIn-based prospecting" },
  hero: {
    surtitre: "Comparison",
    titre: "Andoxa vs Sales Navigator: beyond LinkedIn",
    sousTitre:
      "Sales Navigator is unbeatable for finding decision-makers on LinkedIn. But your local customers, shops, contractors, SMBs, aren't there. Andoxa goes and finds them where LinkedIn doesn't look, and gives you the direct contact.",
    cta: "Join the waitlist",
  },
  essentiel:
    "Sales Navigator taps LinkedIn data to target professionals and decision-makers on the network. Andoxa searches the live web, including the whole local economy that's absent from LinkedIn, and delivers enriched direct contacts. The right choice depends on whether your customers are on LinkedIn, or not.",
  comparisonTable: {
    columns: ["Criterion", "Andoxa", "Sales Navigator"],
    rows: [
      { critere: "Approach", andoxa: { status: "info", text: "Real-time web search, in natural language" }, competitor: { status: "info", text: "Filtered search of the LinkedIn database" } },
      { critere: "Ideal target", andoxa: { status: "info", text: "Local businesses, SMBs, contractors" }, competitor: { status: "info", text: "Executives and decision-makers on LinkedIn" } },
      { critere: "Local business coverage", andoxa: { status: "yes", text: "Core of the product" }, competitor: { status: "no", text: "Barely present (few local businesses on LinkedIn)" } },
      { critere: "LinkedIn data (executives, decision-makers, large accounts)", andoxa: { status: "warning", text: "Not LinkedIn-specialized" }, competitor: { status: "yes", text: "The reference" } },
      { critere: "Local sources (Google Maps, business registries, reviews)", andoxa: { status: "yes", text: "Native" }, competitor: { status: "no", text: "Not used" } },
      { critere: "Direct contact details (email, phone)", andoxa: { status: "yes", text: "Verified emails included" }, competitor: { status: "no", text: "None, LinkedIn profile only, third-party tool required" } },
      { critere: "Local signal targeting (rating, no website, new registration)", andoxa: { status: "yes", text: "Native" }, competitor: { status: "no" } },
      { critere: "Intent signals (job change, growth)", andoxa: { status: "warning", text: "Some signals via the web" }, competitor: { status: "yes", text: "Rich, LinkedIn-based" } },
      { critere: "Natural-language search", andoxa: { status: "yes", text: "Describe your target in one sentence" }, competitor: { status: "warning", text: "Advanced filters to configure" } },
      { critere: "Prospecting beyond LinkedIn", andoxa: { status: "yes", text: "The entire web" }, competitor: { status: "no", text: "Limited to LinkedIn" } },
      { critere: "Data compliance", andoxa: { status: "yes", text: "By design" }, competitor: { status: "warning", text: "LinkedIn framework" } },
      { critere: "Best for", andoxa: { status: "info", text: "Selling to local businesses, with direct contacts" }, competitor: { status: "info", text: "Selling to decision-makers on LinkedIn" } },
    ],
  },
  whenCompetitor: {
    titre: "Sales Navigator is a great choice if…",
    texte:
      "You sell to executives, leaders or decision-makers at structured companies who are actively present on LinkedIn. You want to tap the network's signals (job changes, team growth, shared connections) and LinkedIn's advanced filters. For prospecting the “LinkedIn-visible” B2B world, it's a reference, and Andoxa isn't trying to replace that.",
  },
  whenAndoxa: {
    titre: "Andoxa is built for you if…",
    texte:
      "Your customers are local businesses, contractors, shops or SMBs, the ones without an active LinkedIn presence. You want to find them where LinkedIn doesn't look, and above all get a direct contact (verified email), not just a profile. You want to target by local signal (Google rating, no website, recent registration) and rely on public business sources.",
  },
  leFond: {
    titre: "It all comes down to one thing: are your customers on LinkedIn?",
    texte:
      "Sales Navigator is powerful, but it only sees the LinkedIn world. If your customers are executives at large companies, perfect. But the local economy, the restaurant, the salon, the contractor, the small business, is barely on LinkedIn. For those prospects, Sales Nav is blind, and even when it finds someone, it won't give you their email. Andoxa exists for that blind spot: finding the invisible local business, and delivering the direct contact to reach it.",
  },
  ctaFinal: {
    titre: "Not all your customers are on LinkedIn. Andoxa finds them anyway.",
    sousTitre:
      "Andoxa is launching soon. Join the waitlist for priority access at launch.",
    cta: "Join the waitlist",
  },
};

const SCRAP_IO_EN: ComparisonContent = {
  competitor: { name: "Scrap.io", slug: "scrap-io", tagline: "Google Maps scraper" },
  hero: {
    surtitre: "Comparison",
    titre: "Andoxa vs Scrap.io: the raw list or the qualified customer?",
    sousTitre:
      "Scrap.io extracts all of Google Maps for an area. Efficient, but you get a raw list to sort, with no contact or qualification. Andoxa cross-references several sources, qualifies each prospect and enriches the right contact. Two very different ways to prospect local businesses.",
    cta: "Join the waitlist",
  },
  essentiel:
    "Scrap.io is a Google Maps scraper: you pick a category and an area, it returns every listing. Simple, unlimited, cheap, but single-source and raw. Andoxa goes further: it cross-references Google Maps with public business sources, qualifies each prospect by signal, and enriches the owner's contact. One extracts, the other qualifies.",
  comparisonTable: {
    columns: ["Criterion", "Andoxa", "Scrap.io"],
    rows: [
      { critere: "Approach", andoxa: { status: "info", text: "Multi-source search + qualification + enrichment" }, competitor: { status: "info", text: "Raw Google Maps extraction" } },
      { critere: "Data sources", andoxa: { status: "yes", text: "Google Maps + business registries + reviews + web" }, competitor: { status: "warning", text: "Google Maps only" } },
      { critere: "Natural-language search", andoxa: { status: "yes", text: "Describe your target in one sentence" }, competitor: { status: "no", text: "Pick a category + area" } },
      { critere: "Prospect qualification (Fit Score, cross-signals)", andoxa: { status: "yes", text: "Every prospect scored and qualified" }, competitor: { status: "no", text: "Raw list to sort yourself" } },
      { critere: "Cross-signal targeting (rating + no website + registration…)", andoxa: { status: "yes", text: "Multiple signals combined" }, competitor: { status: "warning", text: "Basic Google Maps filters" } },
      { critere: "Contact enrichment (owner, verified email)", andoxa: { status: "yes", text: "Owner + verified email" }, competitor: { status: "no", text: "Google Maps data only (often no email)" } },
      { critere: "Firmographic data (registration, headcount, owners)", andoxa: { status: "yes", text: "Via business registries" }, competitor: { status: "no" } },
      { critere: "Google Maps extraction at volume", andoxa: { status: "yes", text: "Included" }, competitor: { status: "yes", text: "Unlimited, its strong suit" } },
      { critere: "Entry price", andoxa: { status: "info", text: "Credit-based model" }, competitor: { status: "yes", text: "Simple, affordable subscription" } },
      { critere: "List ready to use (vs to clean)", andoxa: { status: "yes", text: "Qualified and enriched" }, competitor: { status: "warning", text: "Export to sort and enrich elsewhere" } },
      { critere: "Data compliance", andoxa: { status: "yes", text: "By design" }, competitor: { status: "warning", text: "Check depending on use" } },
      { critere: "Best for", andoxa: { status: "info", text: "Getting qualified customers ready to contact" }, competitor: { status: "info", text: "Extracting as many Google Maps listings as possible" } },
    ],
  },
  whenCompetitor: {
    titre: "Scrap.io is a good choice if…",
    texte:
      "You just want to extract as many Google Maps listings as possible for a given area, at volume and low cost, and you're ready to sort and enrich the list yourself afterward. If your need stops at “give me every restaurant in this city” and you handle the rest with your own tools, Scrap.io does the job simply, and Andoxa isn't meant to replace a simple extractor.",
  },
  whenAndoxa: {
    titre: "Andoxa is built for you if…",
    texte:
      "You don't want a raw list to clean, but prospects already qualified and ready to contact. You want to combine several signals (a bad rating AND no website AND a recent registration), not just filter Google Maps. And above all, you want the owner's contact with a verified email, not just a front-desk number. Andoxa saves you all the work that comes after extraction.",
  },
  leFond: {
    titre: "Extract listings, or find customers?",
    texte:
      "Scrap.io and Andoxa start from the same place, local businesses, but stop at very different points. Scrap.io stops at extraction: it hands you the raw material from Google Maps, and it's up to you to sort, qualify and enrich it. Andoxa keeps going: it cross-references sources, keeps the prospects that truly matter, and delivers the contact to reach them. Scrap.io gives you a list; Andoxa gives you customers.",
  },
  ctaFinal: {
    titre: "Stop sorting lists. Get qualified customers.",
    sousTitre:
      "Andoxa is launching soon. Join the waitlist for priority access at launch.",
    cta: "Join the waitlist",
  },
};

// Un comparatif = ses deux versions de langue.
export type LocalizedComparison = { fr: ComparisonContent; en: ComparisonContent };

// Registre par slug — ajoute ici les futurs comparatifs (pharow).
export const COMPARISON_CONTENT: Record<string, LocalizedComparison> = {
  apollo: { fr: APOLLO, en: APOLLO_EN },
  clay: { fr: CLAY, en: CLAY_EN },
  "linkedin-sales-navigator": { fr: SALES_NAVIGATOR, en: SALES_NAVIGATOR_EN },
  "scrap-io": { fr: SCRAP_IO, en: SCRAP_IO_EN },
};
