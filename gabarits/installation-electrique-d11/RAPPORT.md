# Rapport · d11 « Caché, montré »

Concept : montrer côte à côte ce qu'on cache (tableau, gaines) et ce qu'on montre (lumière), avec une frontière déplaçable.

## Vérifié (phase 3, 23/12/2026)
- 24 pages à 360, 390, 1024 et 1440 : aucun débordement, aucune erreur console ; axe sans violation sérieuse à 390.
- `audit.mjs` : 0 FAIL, 3 WARN (robots.txt et sitemap à la racine sous `base`, prix répété sur `/services/`).
- Mobile bridé : LCP d'environ 1,5 à 2 s, CLS au plus 0,015.
- Corrigé : en-tête à 360 px (bouton sur deux lignes puis débordement), méta-descriptions des fiches, tiret des horaires.

## Placeholders
- « Ce que la maison pilote » (éclairages, volets, chauffage) : exemple marqué à l'écran.
- Certifications « à confirmer », marquées illustratives.
- Champs non prouvés : voir `nonProuves` dans `src/data/site.ts`.

## Ce qui manque
- Accord du client sur les photos avant toute mise en ligne hors maquette.
- Certifications prouvées, avis, photos de paires issues d'un même chantier.
- Envoi réel du formulaire.
- Des textes de fiche plus riches (certains répètent le titre, par exemple « Tableau domotique »).

## Leçons structurelles
- En-tête avec bouton de conversion long : contrôler 360 px (`white-space: nowrap` et gouttière réduite).
- LCP à lire avant tout défilement programmé : l'observateur continue de mettre à jour pendant `scrollTo`.
