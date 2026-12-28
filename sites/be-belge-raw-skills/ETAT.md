# ETAT · be-belge · raw-skills · fin de phase 2 (28/12/2026)

## Fait en phase 1 (rappel)
- Direction « La plaque et la tôle » (enseigne `07-enseigne.jpg`), DESIGN.md, PLAN-SECTIONS.md, 4 pages + 404, données depuis `src/data.ts`, R19 complet.

## Fait en phase 2
- **R10, mouvement** (`src/styles/site.css`, bloc « MOUVEMENT » ; `src/scripts/mouvement.ts`) :
  - entrée en CSS, transform seul : photo de tête 1,07 → 1, plaque du h1 qui monte, puis ses 4 vis qui se serrent. Le h1 n'est jamais caché (LCP).
  - révélation : `.tole.allumee::before`, la lumière balaie une fois les trous en laiton. Posé par IntersectionObserver sur chaque `.tole` et sur `.pied__tole`.
  - signature : « la lampe derrière la tôle ». `--mx`/`--my` sont écrits sur la tôle survolée (jamais sur `<html>`), throttlés par rAF, pour `hover: hover` et `pointer: fine` seulement.
  - transition de page : `@view-transition` avec `titre-page` en élément partagé (la Plaque du h1, classe `plaque--tete`), 560 ms. L'ancien contenu sort en 180 ms, le nouveau entre après 240 ms. L'en-tête reste fixe (`view-transition-name: entete`). Quand on arrive par une view transition, l'entrée est coupée (`pagereveal` → `html.vt-arrivee`, script inline en tête).
  - survols : au moins 2 propriétés sur tous les liens. Mesuré sur 86 liens des 5 pages à 1440 : 0 insuffisant (le lien de nav courant gagne la couleur). Flèche ↗ décalée sur les boutons, `:active` à 0,97, vis d'un quart de tour au survol des plaques d'appel. Pied KYW non touché.
  - reduced motion : animations et transitions à `none`, calque lumière `display: none`, script inactif. Mesuré : plaque sans animation ni transform.
- **R16** : le « Réserver » de l'en-tête s'efface (visibility + opacité, place gardée) tant qu'un appel principal `[data-cta]` est à l'écran (héros de l'accueil, plaques d'appel). Mesuré : un seul bouton plein à l'écran, en haut comme en bas de chaque page, aux 4 tailles. Numéro en très grand une seule fois (Infos). En-tête sticky avec le logo réel. Restaurant à table : pas de CTA collant mobile.
- **R17, R18**, mesurés par script Playwright à 1440×900, 1280×720, 390×844 et 360×740 :
  - aucun débordement horizontal ; aucun h1 coupé au pli ;
  - accueil à 390 : logo en bas à 40 px, h1 de 500 à 627, CTA en bas à 693 (< 844) ;
  - h1 des pages intérieures à 1440 entre 209 et 218 px (R18) ;
  - h1 de l'accueil : 121 px à 1440.
- Emil Kowalski (emilkowalski/skills @ 3ee2f06) téléchargé dans `~/.claude/skills/` et appliqué : courbes `--sortie` (0.23, 1, 0.32, 1) et `--glisse` (0.77, 0, 0.175, 1), propriétés nommées dans chaque transition, pas de `scale(0)` ni de `ease-in`, pas de stagger sur l'UI répétée.
- Build OK (`scripts/q.sh be-belge-raw-skills-build node scripts/build-site.mjs sites/be-belge-raw-skills`) ; `verifier-livraison.mjs` : R19 complet, polices 41,6 Ko.

## Reste (phase 3)
- Shoot complet (agent captures), puis QA de la section C : R3 (vide du premier écran à 1440×900), R5, contrastes, axe, clavier, et R20 avec la relecture composant par composant. Écrire CONTROLE.md.
- Sur l'accueil, la lampe ne se voit que sur les bords de tôle visibles autour de la fenêtre photo, c'est-à-dire sur une bande étroite. Elle se voit bien sur les bandes « dehors », « heures », « ardoise » et sur l'ouverture de Maison. À juger en phase 3 : élargir la tôle visible du héros ou laisser tel quel.
- Vérifier visuellement la transition de page dans un vrai navigateur. La navigation a été testée sans erreur, mais la morphose n'a pas été vue image par image.
- `pnpm index` non lancé (`dist/index.html` partagé, laissé à la session mère).

## Décisions et hypothèses
- Phase 1, toujours valables : Menu du Chef présenté en deux états selon la date de build, pas de statut ouvert/fermé (R14), aucune photo de plat (R7, système typographique), pied du restaurant en `<section>`.
- Classe `cta-cache` posée côté serveur sur l'accueil, effective seulement avec `html.js`. Sans JS, le CTA de l'en-tête reste visible partout.
- Socle D hors Emil (Refero, web-typography, Modern Web Guidance) non téléchargé : budget de réponses.
