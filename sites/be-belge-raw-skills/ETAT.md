# ETAT · be-belge · raw-skills · fin de phase 1 (27/12/2026)

## Fait
- Direction « La plaque et la tôle » : l'enseigne d'acier vissée sur tôle perforée (`07-enseigne.jpg`) devient le système (DIRECTION.md : audit, 3 directions, choix motivé).
- DESIGN.md : principes, palette du lieu avec fichiers (R9), deux voix (Fraunces 600 italique + Jost 400/500, R8), composants R1 (Plaque, Tôle, Suite, Vis) et leurs pages, table photo → emplacement (R5–R7), R1–R20 en Do's and Don'ts, « Outils raw-skills » (retenus : O2 adapté, O6, O7, O8, O11). Lint `@google/design.md` : 0 erreur, 1 avertissement (`fontStyle` non reconnu, gardé volontairement). Export en variables CSS : `src/styles/design-tokens.css` (référence ; `site.css` porte les mêmes valeurs).
- PLAN-SECTIONS.md : motifs par page, forme exclusive par page, R11 (carte < 15 lignes → ardoise unique sans sous-navigation), R13, R15, R16.
- Pages : accueil (scène pleine page tôle + photo `01` + plaque du h1), carte (ardoise d'acier, 3 niveaux), maison (enseigne entière, grande citation, une section par espace), infos (grille des heures perforée, plan stylisé SVG, numéro en très grand une seule fois), 404 de marque.
- Données : `src/data.ts` importe `data/restaurants/be-belge/donnees.json` ; tous les prix présents sur la carte (57, 72, 28, 35, +7, +4 €).
- Build OK (`scripts/q.sh be-belge-raw-skills-build node scripts/build-site.mjs sites/be-belge-raw-skills`) ; `verifier-livraison.mjs` : R19 complet, polices 41,6 Ko.

## Reste (phases 2 et 3)
- R10 : séquence d'entrée, révélation au défilement de la tôle (les trous s'allument), interaction signature, transition de page (`view-transition-name: titre-page` déjà posé sur la Plaque du h1 de chaque page, à activer avec `@view-transition`), survols à vérifier sur tous les liens.
- QA navigateur (contrôle section C) : R3 (vide du premier écran, la fenêtre photo de la scène est en `position:absolute` jusqu'à `bottom: 120–180px`, à vérifier à 1440×900), R4 (h1 accueil ≈ 121 px à 1440), R5 (largeurs affichées ≤ 1320 px), R17 (390×844 : logo + photo 46svh + plaque + CTA — à mesurer), R18, contrastes, R20, CONTROLE.md.
- `pnpm index` non lancé (fichier partagé `dist/index.html`, laissé à la session mère).

## Décisions et hypothèses
- Menu du Chef daté du 13/08 au 06/09/2026 : deux états selon la date de build (`menuEnCours` dans data.ts) ; au build du 27/12/2026, il est présenté comme « dernier Menu du Chef publié », avec « menu du moment et prix affichés sur place ».
- Pas de pastille « aujourd'hui » ni de statut ouvert/fermé (R14, site statique).
- La phrase d'accueil complète du site et les avis tiers ne sont que dans dossier.md : non repris ; seule « nouveau petit nid » (champ `histoire`) est citée.
- Photo `09-applique-murale` écartée ; `10` recadrée de sa bande blanche (1651 × 2560).
- Aucune photo de plat : stratégie R7 « système typographique ».
- Pied du restaurant en `<section aria-label>` (pas de second `<footer>`), pied KYW non surchargé.
- Socle D (Refero, web-typography, Modern Web Guidance, Emil) non téléchargé en phase 1 faute de budget de réponses ; skills du harnais copiées dans `~/.claude/skills/` et appliquées.
