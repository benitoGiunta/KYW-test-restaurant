# ETAT · sabai-sabai-raw-skills · fin de phase 1 (construction-1, 02/01/2027)

## Fait
- Direction : `DIRECTION.md` (audit observations / hypothèses, 3 directions sur objets réels, critères écrits). Objet directeur : **panier vapeur en bambou du chef Wong** (`photos/11-assortiment-dim-sum.webp`).
- Système : `DESIGN.md` (front matter de jetons, implementation principles, palette du lieu avec fichiers et pixels, deux voix Antonio 700 + Newsreader 400, composants R1 cerclage / couvercle / hublot / étage / pince, direction photo et table photo → emplacement, R1 à R22 en Do's and Don'ts, « Outils raw-skills » : O1, O4, O7, O9, O12 retenus).
- Plan : `PLAN-SECTIONS.md` (motifs par page, R11/R13/R15/R16 logées).
- Pages statiques : accueil (scène du panier), carte (sélection illustrée + index collant + 25 étages `details` repliables, 278 lignes), maison (tour des trois paniers, grande citation, signatures, valeurs, presse), infos (plan stylisé SVG, horaires en phrase, numéro en grand une seule fois), 404 de marque.
- Données : `src/data.js` lit `data/restaurants/sabai-sabai/donnees.json` directement (fr-BE, œ, espaces, apostrophes) ; tout plat cité est retrouvé par nom (le build échoue sinon).
- Livraison : og 1200×630 composées (5), favicon svg/ico, apple-touch-icon, canonical, JSON-LD Restaurant (sans note Google), polices 44,8 Ko préchargées, R19 bloquant dans `Base.astro` + `verifier-livraison.mjs` : **OK**.
- Build : `scripts/q.sh sabai-sabai-raw-skills-build node scripts/build-site.mjs sites/sabai-sabai-raw-skills` passe (dist/sabai-sabai/raw-skills/).
- Contrôles rapides (un seul passage Playwright, pas de QA) : 278 lignes et 0 prix manquant (R12) ; scrollWidth = largeur à 1440 et 390 sur 4 pages ; h1 accueil 116,8 px à 1440 ; h1 intérieurs à 244 px du haut (R18) ; contrastes AA calculés (blanc/piment 5,28, bambou/ardoise 7,06, piment foncé/riz 5,97).

## Reste (phases 2 et 3)
- R10 : séquence d'entrée (couvercle qui se lève), révélation au défilement liée au panier, interaction signature (filtre de la carte, R11), view-transition sur le hublot de tête, survols vérifiés.
- R11 : filtre de carte (JS, contenu lisible sans JS) ; mesurer la hauteur mobile carte fermée (< 6 000 px attendu, 6 060 px avec le premier étage ouvert, désormais fermé) ; index : état actif qui suit la lecture.
- R3 : mesurer le vide du premier écran 1440×900 (le couvercle de l'accueil est ancré en bas ; vérifier < 200 px de vide au-dessus).
- R17 : vérifier le premier écran 390×844 de chaque page (CTA de l'accueil à ~680 px, OK à l'œil).
- R22 : 768 / 1280 et 390 → 800 → 390 ; le grand hublot de l'accueil touche le bord droit à 1440 (`overflow: clip` sur la scène), à juger.
- CONTROLE.md (R1 à R22 + relecture R20) à écrire en phase 3 ; relecture orthographique automatique (R15).
- Skills du socle D (Refero, DESIGN.md lint/export, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargées dans cette passe : à faire en phase 2 (`npx @google/design.md lint DESIGN.md`).

## Décisions et hypothèses
- Nom affiché « Thaï Café Forest » (logo non téléchargé : nom en texte HTML dans l'en-tête, R16).
- Téléphone 02 888 80 80 (numéro central de la chaîne, seul numéro de donnees.json) affiché sans le présenter comme propre à Forest ; note Google 4,1 omise (non confirmée, R14/O5 écarté).
- Histoire : 2003 / Ixelles attribué à La Libre (mai 2025) dans le texte, jamais affirmé seul ; noms des fondateurs omis (marqués « à confirmer » dans les données).
- « 7/7 » et « 8 pièces » déduits des données (7 horaires identiques ; description « 8 pièces » de l'Assortiment Dim Sum Wong).
- Réserver = lien `https://thai.cafe/fr/reserver` (seul outil réel) ; commander = carte en ligne `menu.thai.cafe/fr/forest`.
- Photos : uniquement les 18 du dossier, affichées ≤ 800 px (source 1200) ; aucun héros partagé entre pages (11 / 01 / 08 / 16 / 14).
- `pnpm-lock.yaml` était déjà modifié avant cette passe : non commité.
