# Julien Moreau — Portfolio Photographe Professionnel

Site web portfolio statique, bilingue (**FR / EN**), cinématique, sombre et minimaliste conçu pour un photographe d'art et éditorial basé à Paris.

## Direction artistique

| Couleur      | Code      |
| ------------ | --------- |
| Noir profond | `#090909` |
| Anthracite   | `#171717` |
| Blanc cassé  | `#F3F0EB` |
| Gris argent  | `#969696` |
| Rouge sombre | `#783B3B` |

- **Titres & textes artistiques** : Cormorant Garamond
- **Menus, boutons & textes courants** : Inter

## Stack technique

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (transitions de pages, apparitions subtiles, filtres et lightbox)
- **React Router v7** (navigation entre les 7 pages)
- **Lucide React** (icônes)
- **Vercel** (configuration SPA prête via `vercel.json`)

## Les 7 pages du site

1. **Accueil** (`/`) — Hero cinématique plein écran, présentation, œuvres sélectionnées, spécialités, témoignages clients et appel à l'action.
2. **Portfolio / Galerie** (`/portfolio`) — 18 photographies réparties en 6 catégories filtrables avec lightbox plein écran et navigation clavier (`Esc`, `←`, `→`).
3. **À propos** (`/about`) — Portrait, biographie, vision artistique, chronologie et matériel d'atelier.
4. **Services** (`/services`) — 6 prestations détaillées (portrait, mariage, mode, événementiel, paysage, commercial) et méthode de travail en 4 étapes.
5. **Détail d'un projet** (`/project/:slug`) — Présentation approfondie d'une série avec galerie, contexte, métadonnées techniques et navigation projet précédent/suivant.
6. **Contact** (`/contact`) — Coordonnées directes (copie rapide de l'e-mail), réseaux sociaux et formulaire validé côté client avec pré-remplissage par service (`?subject=`).
7. **FAQ** (`/faq`) — Accordéon accessible répondant aux questions fréquentes.

## Lancer le projet en local

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Déploiement sur Vercel

Le fichier `vercel.json` inclut les règles de réécriture nécessaires au routage côté client React Router :

1. Importer le dépôt sur [Vercel](https://vercel.com).
2. Framework Preset : **Vite**.
3. Build command : `npm run build` / Output directory : `dist`.
