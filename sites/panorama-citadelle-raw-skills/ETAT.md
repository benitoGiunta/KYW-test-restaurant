# ETAT — panorama-citadelle · raw-skills · phase 1 sur 3 (27/12/2026)

## Fait
- Direction (`DIRECTION.md`) : audit observations / hypothèses, 3 directions (treille, comptoir de marbre, baie du pavillon), choix motivé : **la treille de platanes** (photo `03-terrasse-platanes.jpg`).
- Système (`DESIGN.md`) : palette du lieu avec fichiers (R9), deux voix (Bricolage Grotesque 800 / Newsreader 400 + italique), composants R1 (Treille, Cime, Guirlande, Gravier), table photo → emplacement (R5), R1–R20 en Do's and Don'ts, « Outils raw-skills » (O2, O3, O7, O11 retenus ; autres écartés avec raison).
- Plan (`PLAN-SECTIONS.md`) : sections par page, forme exclusive par page (scène sous la treille, treille de rubriques, frise de treille, plan en treille).
- Contenu : `src/data/site.ts` importe `data/restaurants/panorama-citadelle/donnees.json` (48 plats, 12 rubriques, 4 petits-déjeuners, menu des fêtes conditionné à la date de build ≤ 31/12/2026). Tous les prix présents sur la carte (contrôle par script : 0 manquant).
- Pages : accueil, carte, lieu, infos, 404. En-tête collant (nom en HTML), pied du restaurant complet + `@kyw/footer`, noindex, mention KYW unique par page.
- Polices auto-hébergées, sous-ensemble latin (fontTools hors dépôt) : 57,1 Ko, préchargées. Photos via `astro:assets` (AVIF + WebP, srcset 640 → 2048) ; sources converties en WebP q88 (sinon Astro copie les JPG d'origine dans `dist/` et R19 échoue).
- OG 1200×630 composée (photo 03 + treille + nom), favicon SVG/PNG, apple-touch-icon, JSON-LD Restaurant (champs sûrs).
- Build OK (`scripts/q.sh … node scripts/build-site.mjs`) ; `verifier-livraison.mjs` : R19 complet.

## Reste (phases 2 et 3)
- Phase 2 : mouvement R10 (entrée, révélation de la treille au défilement, interaction signature : guirlande qui s'allume, transition de page à élément partagé `view-transition-name` sur le h1 / la photo de tête), survols à 2 propriétés partout (vérifier pied et index de carte).
- Phase 3 : captures 1440/390 de chaque page, contrôle C (R3 vides du premier écran, R4 h1 ≥ 88 px, R17 héros mobile, R18 h1 ≤ 500 px, contrastes), `CONTROLE.md` (tableau R1–R20 + relecture R20).
- Non fait faute de budget : téléchargement du socle D (Refero, DESIGN.md lint/export `npx @google/design.md`, web-typography, Modern Web Guidance, skills Emil Kowalski). Le front matter YAML du DESIGN.md est prêt pour le lint.
- `pnpm index`, push : non faits dans cette phase (laissés à la session suivante / mère).

## Décisions et hypothèses
- Horaires contradictoires dans les données → aucune grille ni statut ; phrase « Ouvert tous les jours, petit-déjeuner de 8 h à 10 h 30 » + « Horaires du service du jour par téléphone » (R14).
- Note Google (agrégateur, non confirmée) omise ; Gault&Millau 13/20 retenu (presse de donnees.json).
- Portrait 18 et photo d'équipe 17 écartés (identité non confirmée, pas de fiches de personnes).
- Numéro en très grand une seule fois : page infos (bloc « Réserver »).
- Photos affichées au plus à largeur source / 1,5 (scène et vue plafonnées à 1365 px, centrées sur fond marbre au-delà).
- Points à vérifier en phase 3 : hauteur du héros mobile avec l'en-tête sur deux lignes (`--hauteur-entete: 6.4rem` sous 900 px), position du h1 de « Le lieu » (photo 40vh + texte remonté de 7rem), lisibilité du festonnage `.cime` (rayon 22 px).
