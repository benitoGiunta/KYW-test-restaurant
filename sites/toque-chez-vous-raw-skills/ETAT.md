# ETAT : toque-chez-vous · raw-skills · phase 1 sur 3 (30/12/2026)

## Fait
- Direction (`DIRECTION.md`) : 3 directions sur objets réels ; retenue **le liseré rose de la veste du chef** (`photos/02-chef-fleur.jpg`).
- `DESIGN.md` (lint `@google/design.md` : 0 erreur, 2 avertissements : `fontStyle` non reconnu, pas de couleur `primary`), palette tirée des photos, 2 voix (Cormorant Garamond 600 italique + Jost variable, 49,2 Ko auto-hébergés), composants R1 (Liseré, Col, Pression, Broderie), table photo → emplacement, R1 à R22, outils retenus O2, O3, O7, O10, O12.
- `PLAN-SECTIONS.md` : sections par page, forme exclusive par page.
- Pages statiques : accueil (scène pleine page photo 01 + liseré), menus (Menu Toque en vedette, index collant à pressions, grilles assis / walking dinner / buffets + accompagnements), cadeaux (étiquettes suspendues au liseré), chef (côte à côte, frise 2011 / 2022 / 2025, grande citation L'Avenir, valeurs), devis (numéro en très grand, seule fois du site ; plan stylisé SVG ; liens externes), 404 de marque.
- Données : `src/data.js` importe `data/restaurants/toque-chez-vous/donnees.json` directement (aucun fait recopié à la main sauf la liste des maisons du champ `histoire`).
- Build OK (`scripts/q.sh toque-chez-vous-raw-skills-build node scripts/build-site.mjs sites/toque-chez-vous-raw-skills`) ; `verifier-livraison.mjs` : OK R19 (og 1200×630 composées par PIL, favicon, apple-touch-icon, canonical, JSON-LD, noindex, mention KYW unique, aucun glyphe R21, images WebP/AVIF seulement).

## Reste (phases 2 et 3)
- R10 : séquence d'entrée (liseré qui se coud), révélation au défilement, interaction signature (pression qui s'enclenche), transition de page à élément partagé ; reduced motion.
- QA navigateur (section C) : R3 vides du premier écran, R4 taille du h1 (clamp à 8,6vw ≈ 124 px à 1440 ; 3,5 rem à 390), R5 naturalWidth, R8 contrastes (rose #f0407c sur encre, rose-fonce sur nappe/bois), R11 hauteur mobile de /menus/, R17 premier écran 390×844 (en-tête sur deux lignes en mobile : vérifier que CTA + h1 tiennent), R22 largeurs.
- `CONTROLE.md` (tableau R1 à R22) et relecture R20.
- `pnpm index` non lancé (fichier partagé `dist/index.html`) : à faire par la session de correction ou la session mère.

## Décisions et hypothèses
- Pas de prix sur les menus : « sur devis » dit une seule fois (chapô de /menus/), le pied dit « chaque prestation se fixe sur devis » à la place des horaires.
- R14 : menu des fêtes affiché seulement si la date de build ≤ 31/12/2026 (`fetesActives`), sinon l'accueil montre la Toque Box ; atelier Future Maman : la session du 8 décembre est passée à la date de build, seule « fin janvier, date à annoncer » est affichée (calcul dans data.js).
- Adresse affichée : celle de `donnees.json` (Spontin). La devise du chef et les étapes « comment ça se passe » (dossier seulement) ne sont pas reprises.
- Photo 11 (asperges) écartée ; 06, 07, 10 non placées en phase 1 (réserve pour phase 2 si une section le demande).
- Refero, web-typography, Emil Kowalski et Modern Web Guidance non téléchargés (budget de la phase de test) ; à voir en phase 2 pour le mouvement (Emil).
- Mobile sans JS : navigation en rangée défilante sous le logo (indice de défilement par masque), pas de burger.
