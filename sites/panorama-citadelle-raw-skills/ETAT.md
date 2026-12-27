# ETAT — panorama-citadelle · raw-skills · phases 1 et 2 sur 3 (27/12/2026)

## Fait
- Direction (`DIRECTION.md`) : audit observations / hypothèses, 3 directions (treille, comptoir de marbre, baie du pavillon), choix motivé : **la treille de platanes** (photo `03-terrasse-platanes.jpg`).
- Système (`DESIGN.md`) : palette du lieu avec fichiers (R9), deux voix (Bricolage Grotesque 800 / Newsreader 400 + italique), composants R1 (Treille, Cime, Guirlande, Gravier), table photo → emplacement (R5), R1–R20 en Do's and Don'ts, « Outils raw-skills » (O2, O3, O7, O11 retenus ; autres écartés avec raison).
- Plan (`PLAN-SECTIONS.md`) : sections par page, forme exclusive par page (scène sous la treille, treille de rubriques, frise de treille, plan en treille).
- Contenu : `src/data/site.ts` importe `data/restaurants/panorama-citadelle/donnees.json` (48 plats, 12 rubriques, 4 petits-déjeuners, menu des fêtes conditionné à la date de build ≤ 31/12/2026). Tous les prix présents sur la carte (contrôle par script : 0 manquant).
- Pages : accueil, carte, lieu, infos, 404. En-tête collant (nom en HTML), pied du restaurant complet + `@kyw/footer`, noindex, mention KYW unique par page.
- Polices auto-hébergées, sous-ensemble latin (fontTools hors dépôt) : 57,1 Ko, préchargées. Photos via `astro:assets` (AVIF + WebP, srcset 640 → 2048) ; sources converties en WebP q88 (sinon Astro copie les JPG d'origine dans `dist/` et R19 échoue).
- OG 1200×630 composée (photo 03 + treille + nom), favicon SVG/PNG, apple-touch-icon, JSON-LD Restaurant (champs sûrs).
- Build OK (`scripts/q.sh … node scripts/build-site.mjs`) ; `verifier-livraison.mjs` : R19 complet.

## Fait en phase 2 (mouvement, interactions, mobile, livraison)
- Skills Emil Kowalski téléchargées (`emilkowalski/skills` @ 3ee2f06 → `~/.claude/skills/`) : jetons `--ease-out` (0.23, 1, 0.32, 1), `--ease-in-out` (0.77, 0, 0.175, 1), survols 200 ms `ease`, pression `scale(.97)` 160 ms, jamais `transition: all` ni `scale(0)`.
- **Entrée** (accueil, CSS seul) : photo 1,06 → 1 (1,2 s), la treille descend sur la scène (clip-path, 0,9 s), puis surtitre, h1, chapeau, CTA à pas variés (380 / 430 / 580 / 660 ms, distances 14 / 44 / 22 / 12 px). Pages intérieures : h1 monte (600 ms). Aucune entrée quand on arrive par transition de page (classe `.vt` posée sur `pagereveal`).
- **Révélation liée à l'objet** : les nœuds de la treille se nouent (scale .3 → 1, délais décroissants) et chaque guirlande s'allume ampoule par ampoule (900 ms, délais en t^0,7) quand elle entre dans l'écran. Une seule fois (IntersectionObserver désabonné). État caché seulement si le script tourne (`.mvt`).
- **Interaction signature** : la lueur des guirlandes traverse la treille sous le pointeur (scène d'accueil, pointeur fin, suivi amorti par rAF qui s'arrête à l'arrêt) ; les ampoules se balancent quand le pointeur ou le doigt effleure un fil (toutes pages).
- **Transition de page** (`@view-transition`, navigation inter-documents) : éléments partagés `photo-tete` (photo de tête à cime) et `titre-page` (h1), en-tête fixe ; groupe 540 ms ease-in-out fort. Le titre sortant disparaît en 110 ms, le nouveau entre à 400 ms : jamais deux titres superposés (vérifié image par image, animations figées à 60 / 200 / 330 / 470 ms).
- **Survols** : ≥ 2 propriétés sur tous les liens (mesure getComputedStyle, 105 liens sur 5 pages, 0 écart) : nav (couleur + translation + soulignement qui se déroule), marque (couleur + translation), `.lien` (épaisseur + décalage + couleur), boutons (rayon + fond), index de carte (rayon + bordure), numéro (translation + filet). Pied KYW non touché.
- `prefers-reduced-motion` : aucune animation (0 animation mesurée), pas de transition de page, lueur masquée.
- Cime de l'accueil : la bande festonnée montrait le fond marbre (pastilles noires) ; fond de scène gravier sur 23 px.
- Mobile 390×844 : h1 509–643 px, CTA 745–793 px, aucun débordement horizontal sur les 5 pages. Build + `verifier-livraison.mjs` : R19 complet (polices 57,1 Ko).

## Reste (phase 3)
- Phase 3 : captures 1440/390 de chaque page, contrôle C (R3 vides du premier écran, R4 h1 ≥ 88 px, R17 héros mobile, R18 h1 ≤ 500 px, contrastes), `CONTROLE.md` (tableau R1–R20 + relecture R20).
- Non fait faute de budget : reste du socle D (Refero, DESIGN.md lint/export `npx @google/design.md`, web-typography, Modern Web Guidance) ; les skills Emil Kowalski sont faites en phase 2. Le front matter YAML du DESIGN.md est prêt pour le lint.
- `pnpm index`, push : non faits dans cette phase (laissés à la session suivante / mère).

## Décisions et hypothèses
- Horaires contradictoires dans les données → aucune grille ni statut ; phrase « Ouvert tous les jours, petit-déjeuner de 8 h à 10 h 30 » + « Horaires du service du jour par téléphone » (R14).
- Note Google (agrégateur, non confirmée) omise ; Gault&Millau 13/20 retenu (presse de donnees.json).
- Portrait 18 et photo d'équipe 17 écartés (identité non confirmée, pas de fiches de personnes).
- Numéro en très grand une seule fois : page infos (bloc « Réserver »).
- Photos affichées au plus à largeur source / 1,5 (scène et vue plafonnées à 1365 px, centrées sur fond marbre au-delà).
- Points à vérifier en phase 3 : hauteur du héros mobile avec l'en-tête sur deux lignes (`--hauteur-entete: 6.4rem` sous 900 px), position du h1 de « Le lieu » (photo 40vh + texte remonté de 7rem), lisibilité du festonnage `.cime` (rayon 22 px).
- Logo : aucun fichier de logo dans le dossier du restaurant ; l'en-tête collant garde le nom en HTML (Bricolage 800) comme marque.
- Pas de CTA collant mobile : brasserie à réservation, pas un restaurant de commande ; « Réserver » reste visible dans l'en-tête collant.
- Phase 3 à regarder : la photo de tête pendant la transition (vers 330 ms, la fin de l'ancienne photo dépasse quelques pixels sous la nouvelle avant de s'effacer) ; demi-ampoule coupée au bord gauche de la guirlande de la 404 en mobile ; les guirlandes sautées par un saut d'ancre restent éteintes (état par défaut, sans gravité).
