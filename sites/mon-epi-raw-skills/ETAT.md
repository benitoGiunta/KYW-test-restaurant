# ETAT · mon-epi · raw-skills · phase 1 (construction-1), 30/12/2026

## Fait
- Harnais : skills `website-art-direction`, `section-layout-systems`, `design-imagery-photography` copiées dans `~/.claude/skills/` ; socle D téléchargé (Refero @ 89174b8, design.md @ 326ec86, web-typography @ 5702729 installés). Emil Kowalski non installé (collision de dossier au téléchargement ; à reprendre en phase 2, il sert au mouvement).
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (bouche du four, claie, grigne), choix « La bouche du four » (08-four-facade, 07-voute-four, dôme du logo).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 7 avertissements « couleur non référencée par un composant »), export `css-vars` → `src/styles/design-tokens.css`. Palette relevée sur photos, deux voix (Bodoni Moda 500 + italique / Figtree 400-600, 53,5 Ko woff2 auto-hébergés), 5 composants de l'objet (bouche, rang de briques, voûte, pelle, lueur), table photo → emplacement, R1-R20 en Do's and Don'ts, « Outils raw-skills » (O2, O3, O7, O10, O12 retenus, les autres écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page.
- Pages : accueil (scène bouche pleine page), `/carte/` (29 produits, index collant, 5 familles, Quiches vide omise), `/four-et-moulin/` (frise 1980-1990-1992-1996, trois gestes, valeurs, presse, avis), `/infos/` (vendredi 9 h-18 h, numéro géant unique, plan stylisé, Facebook), 404 de marque.
- `src/data.ts` lit `data/restaurants/mon-epi/donnees.json` directement (prix formatés fr-BE, compositions normalisées, avis corrigés en typographie).
- Build : `scripts/q.sh mon-epi-raw-skills-build node scripts/build-site.mjs sites/mon-epi-raw-skills` passe (5 pages). Les 29 prix sont rendus sur la carte.
- `verifier-livraison.mjs` (R19) : og, canonical, favicon, JSON-LD, noindex, polices ≤ 60 Ko, mention unique.

## Reste
- **R19 en échec sur un point** : Astro émet dans `dist/…/_astro/` les JPG originaux (9) des images passées au composant `Bouche.astro` (les `<Picture>` posés directement dans une page n'en émettent pas). Ils ne sont référencés par aucune page. Pistes : poser `<Picture>` directement dans les pages au lieu du composant, ou passer `src` en `import.meta.glob` ; vérifier ensuite `ls dist/mon-epi/raw-skills/_astro/*.jpg`.
- Phase 2 : mouvement R10 (entrée, révélation liée à la bouche, interaction signature, transition avec `view-transition-name`), survols relus sur tous les liens.
- Phase 3 : QA navigateur (R3, R4, R5, R17, R18 mesurés), CONTROLE.md, relecture R20, `pnpm index`.
- Non vérifié en navigateur : mise en page à 390 et 1440 (aucune capture dans cette phase).

## Décisions et hypothèses
- Boulangerie, pas restaurant : action principale « Appeler pour commander » ; JSON-LD `["Restaurant","Bakery"]`, `acceptsReservations: false`, seul le vendredi publié.
- Horaires : seul le vendredi est affirmé ; pour les autres jours, « appelez avant de passer » (R14). Année du four (2000 / 2002) jamais affichée.
- Avis : auteurs abrégés (prénom + initiale) ; fautes de frappe des avis corrigées.
- Photos écartées : 04, 10, 11, 15, 19, 21, 23 (raisons dans DESIGN.md).
- Points de vente tiers (Biomanie, etc.) non affichés : activité « à confirmer » dans donnees.json.
- `pnpm index` non lancé en phase 1 (à faire à la fin de la construction).
