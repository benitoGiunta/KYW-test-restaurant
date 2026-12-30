# ETAT · cote-meuse-raw-skills · fin de phase 1 (30/12/2026)

## Fait
- Direction (`DIRECTION.md`) : 3 directions, retenue « la coque du BelRive » (hublots + ligne de flottaison, photos 17 et 15).
- Système (`DESIGN.md`) : palette du lieu, Zodiak + Switzer (56,9 Ko), composants Hublot, Ligne de flottaison, Bastingage, Repère de pont, table photo → emplacement, R1–R22, « Outils raw-skills » (O2, O8, O9, O10, O11 retenus).
- Plan (`PLAN-SECTIONS.md`).
- Pages statiques : accueil, `carte/`, `le-bateau/`, `infos/`, 404. Données importées de `donnees.json` via `src/data.js`.
- Photos recadrées à l'import (tampons logo / adresse web retirés) dans `src/assets/photos/`, servies en AVIF/WebP (fallback WebP, aucun JPEG dans dist).
- Public : favicon svg/ico, apple-touch-icon, 4 images OG 1200×630 composées (PIL).
- Build OK : `scripts/q.sh cote-meuse-raw-skills-build node scripts/build-site.mjs sites/cote-meuse-raw-skills` ; `verifier-livraison.mjs` OK (R19, R21, mention KYW unique, noindex, un h1).

## Reste (phases 2 et 3)
- R10 mouvement : séquence d'entrée, révélation liée aux hublots (rangée de la flottaison), interaction signature, view-transition sur le h1/image de tête ; tout coupé en reduced motion.
- QA navigateur (aucune capture faite en phase 1) : R3 premier écran 1440×900, R17 héros mobile 390×844 (coque recadrée 16:10, hublot du héros en absolu), R18, R22 (390/768/1280), R5 ratio naturalWidth, contraste des étiquettes `--mat-clair` sur Meuse.
- Vérifier l'OG : la police Zodiak woff2 a peut-être été remplacée par la police par défaut de PIL (`getname` = false) ; recomposer si le texte est illisible.
- `CONTROLE.md` (tableau R1–R22) et relecture R20 ; DESIGN.md lint passé en phase 1 (voir journal), export CSS : variables tenues à la main dans `src/styles/tokens.css`.
- Refero et Emil Kowalski (animations) non exploités : archive Emil écrasée par celle de wondelai (même dossier `skills`), à retélécharger dans un dossier dédié.
- `pnpm index` et publication : en fin de construction.

## Décisions
- Pas d'heures (inconnues) ni de statut ouvert/fermé ; grille jours × midi/soir seulement.
- Carte d'été 2026 présentée comme « dernier menu publié » ; menu 4 services 2024 (60 €) et notes d'avis non repris.
- Réveillon : deux états selon la date de build (daté jusqu'au 31/12/2026, puis « menu de fête, par exemple » sans date).
- Presse : seul le titre de l'article Paris Match Belgique (donnees.json) en grande citation ; la citation du dossier n'est pas reprise.
- Adresse du traiteur (Sclayn) : une phrase sur la page bateau, jamais comme adresse du restaurant.
- Privatisation : action principale par e-mail (aucun formulaire ni procédure inventée).
