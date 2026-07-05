# Andoxa — Site marketing

Site vitrine bilingue (FR / EN) d'Andoxa. **Next.js 16** (App Router) · **React 19** · **Tailwind CSS v4** · **TypeScript**. Gestionnaire de paquets : **Bun**.

---

## ⚠️ À lire en premier : Next.js 16

Ce projet tourne sur **Next.js 16**, qui introduit des **changements de convention** par rapport aux versions précédentes. Le plus important :

> **Le « Middleware » a été renommé « Proxy ».**
> Le fichier est [`proxy.ts`](proxy.ts) à la racine (et **pas** `middleware.ts`). Il exporte `export function proxy(request)` + `export const config = { matcher }`.

En cas de doute sur une API, la doc de la version installée fait foi : `node_modules/next/dist/docs/`.

---

## Démarrage rapide

```bash
bun install       # installer les dépendances
bun dev           # serveur de dev  → http://localhost:3000
bun run build     # build de production
bun start         # servir le build de production
```

> Le projet utilise **Bun** (`bun.lock`). `npm run dev` fonctionne aussi, mais garde `bun.lock` comme lockfile de référence (ne pas committer de `package-lock.json`).

---

## Architecture i18n (le point central)

Le site est **bilingue** avec une règle d'URL précise :

| Langue | URL | Rôle |
|--------|-----|------|
| **FR** (défaut) | `andoxa.fr/...` (racine, **sans préfixe**) | marché français |
| **EN** | `andoxa.fr/en/...` | marché **US** (repositionné, pas une simple traduction) |

### Comment ça marche

- **Toutes les pages vivent sous [`app/[lang]/`](app/[lang]/)**. Le segment `[lang]` vaut `fr` ou `en`.
- **[`proxy.ts`](proxy.ts)** réécrit en interne les URL non préfixées vers `/fr` :
  - `andoxa.fr/waitlist` → sert `/fr/waitlist` **sans changer l'URL visible** (elle reste propre, sans `/fr`).
  - `andoxa.fr/en/waitlist` → passe tel quel (déjà préfixé).
  - Les assets (chemins contenant un `.`), `_next` et `api` sont exclus de la réécriture.
- **Conséquence pratique :** un lien FR en dur comme `/waitlist` fonctionne côté FR. Seul le côté **EN** a besoin de liens conscients de la locale pour rester dans `/en` → c'est le rôle de [`components/site/locale-link.tsx`](components/site/locale-link.tsx) (`<LocaleLink>`, `useLocale()`, `localizedHref()`).
- Le sélecteur de langue est dans [`components/site/locale-switcher.tsx`](components/site/locale-switcher.tsx) (drapeaux SVG dessinés à la main, pas d'emoji).

### Pattern de contenu bilingue

Chaque composant marketing co-localise ses textes FR/EN :

```tsx
"use client";
import { useLocale } from "./locale-link";

const CONTENT = {
  fr: { titre: "Trouvez vos prochains clients" },
  en: { titre: "Find your next customers" },
};

export function MaSection() {
  const t = CONTENT[useLocale()];
  return <h2>{t.titre}</h2>;
}
```

> **EN = repositionnement US, pas une traduction littérale.** Côté EN : `$` (pas `€`), villes/exemples américains, pas de références franco-françaises (SIRENE, INPI, RGPD…), pas de groupe WhatsApp. La cible EN est un client US.

---

## Structure du projet

```
app/
  [lang]/              # toutes les routes, préfixées par la locale
    layout.tsx         # <html lang>, generateStaticParams → [fr, en]
    page.tsx           # accueil
    waitlist/          # liste d'attente
    comparatif/…       # 4 pages comparatives (Apollo, Clay, LinkedIn SN, Scrap.io)
    solutions/…        # 5 pages personas
    recherche-*/…      # pages produit
  globals.css          # styles globaux + tokens de design
  favicon.ico
components/
  site/                # tous les composants du site (sections, header, footer…)
  ui/                  # primitives réutilisables
i18n/
  config.ts            # locales, defaultLocale, isLocale()
  messages/            # dictionnaires UI partagés (fr, en)
lib/                   # utilitaires (cn, etc.)
proxy.ts               # routage i18n (ex-middleware)
public/                # assets statiques (voir ci-dessous)
```

### Routes disponibles

Accueil, `waitlist`, `comparatif/{apollo,clay,linkedin-sales-navigator,scrap-io}`,
`solutions/{agences-web-seo,agences-marketing-local,commerciaux-business-developers,fondateurs-tpe-pme,freelances-consultants}`,
et les pages produit (`recherche-entreprises`, `recherche-personnes`, `recherche-email`, `recherche-telephone`, `commerce-locaux`, `signaux-achat`, `detection-stack-technique`, `enrichissement-csv`, `donnees-temps-reel`, `veille-concurrentielle`, `donnees-ecommerce`).

Chaque route est servie en FR (racine) **et** en EN (`/en/...`).

---

## Assets (`public/`)

| Dossier | Contenu |
|---------|---------|
| `public/videos/` | Vidéos des pages personas (`persona-*.mp4`), référencées dans [`components/site/persona-content.ts`](components/site/persona-content.ts). |
| `public/demos/` | **Animations produit** — pages HTML autonomes `*.dc.html` (Demo 1/2, FR + EN) embarquées en `<iframe>` par [`components/site/product-demo.tsx`](components/site/product-demo.tsx). Elles ont leur propre runtime `support.js` + `assets/` (logos, `topography.svg`, logo Andoxa). **Ne pas renommer** ces fichiers sans mettre à jour le composant. |
| `public/menu/` | Animations du méga-menu « Produit » du header (iframes également). |
| `public/sources/` | Logos des sources de données (Google Maps, Apollo, LinkedIn…). |
| `public/avatars/` | Photos de la preuve sociale (avatar stack). |
| racine | `logo_1.png`, `andoxa-mark-tight.png`, `hero-crowd.jpg`, `topography.svg`, `favicon.ico`. |

> Les `*.dc.html` sont des **animations autoportées** (elles chargent React via leur `support.js`). On les affiche en iframe, mises à l'échelle depuis leur canvas fixe 1280×720. Il n'y a rien à « brancher » : ce sont des visuels animés.

---

## Build & déploiement

Le site est un projet Next.js standard, déployable tel quel sur **Vercel** (recommandé) ou tout hébergeur supportant Next 16.

### Déploiement Vercel + domaine

1. Importer le repo GitHub dans Vercel (framework détecté : Next.js, aucune config spéciale nécessaire).
2. Build command : `bun run build` (ou laisser Vercel détecter). Aucune variable d'environnement requise pour l'instant.
3. Dans **Settings → Domains**, ajouter `andoxa.fr` (et `www.andoxa.fr` en redirection).
4. Le routage i18n (`proxy.ts`) et les URL propres FR fonctionnent automatiquement — rien à configurer côté domaine.

> Pas de backend ni de base de données : c'est un site statique/SSR sans état.

---

## ⛏️ À finaliser (TODO connus)

Ces points sont volontairement laissés à brancher côté prod :

- **Formulaire de liste d'attente** ([`components/site/waitlist-screen.tsx`](components/site/waitlist-screen.tsx)) : la validation front est faite, mais le **POST backend n'est pas branché** (marqueur `TODO` dans `submit`). À connecter à ton outil (CRM, Airtable, API…).
- **URL du groupe WhatsApp** : constante `WHATSAPP_URL` placeholder dans le formulaire (affichée côté FR uniquement).
- **Champ Hero interactif** ([`components/site/hero-field.tsx`](components/site/hero-field.tsx)) : placeholder en attendant l'intégration du composant animé définitif (garder `onSubmit={handleSubmit}`).
- **Metadata SEO** : encore statiques (FR) sur les pages localisées — un `generateMetadata` par locale serait un plus.
