# ETAT · ne5t · raw-skills · fin de phase 1 (30/12/2026)

## Fait
- Direction : `DIRECTION.md` (audit, 3 directions, choix « pierres numérotées », objet = mur de moellons, 02/03).
- Système : `DESIGN.md` (lint `@google/design.md` : 0 erreur ; palette du lieu, Cinzel + Instrument Sans, 4 composants R1 : Moellon, Marque de pose, Appareil, Joint de pose ; R1 à R20 ; table photo ; Outils raw-skills : O2, O6, O8, O9, O10 retenus).
- Plan : `PLAN-SECTIONS.md`.
- Contenu : `src/site.ts` lit `data/restaurants/ne5t/donnees.json` et normalise (apostrophes, espaces insécables, fr-BE).
- Pages statiques : accueil, carte, maison, infos (« Venir »), 404 de marque ; composants `Moellon`, `Marque`, `Joint` ; `site.css` + `design-tokens.css`.
- Livraison R19 : og.png 1200×630 composé, favicon SVG/PNG, apple-touch-icon, canonical, JSON-LD Restaurant, noindex, polices woff2 44 Ko préchargées, images AVIF/WebP. Build OK (`scripts/q.sh ne5t-raw-skills-build node scripts/build-site.mjs sites/ne5t-raw-skills`) et `node sites/ne5t-raw-skills/verifier-livraison.mjs dist/ne5t/raw-skills` OK.

## Reste (phases 2 et 3)
- Aucune capture faite (phase 1 sans QA navigateur) : vérifier 1440×900 et 390×844 de chaque page, surtout le h1 d'accueil qui déborde sur la photo (`margin-right: -38%`), la scène « le mur » (grille 12 colonnes, rangées 9vh) et son repli mobile, le linteau de la carte, l'en-tête mobile (nav sur 2e ligne, défilement horizontal).
- R10 mouvement : entrée, pose des pierres une à une au défilement, interaction signature, transition de page à élément partagé, survols à 2 propriétés sur tous les liens (pied compris). Rien n'est fait.
- `CONTROLE.md` (tableau R1 à R20 avec preuves) et relecture R20.
- Contrastes à mesurer : `--c-terre` sur crème/pierre, texte crème sur photo du héros (ombre portée seulement).
- Export DESIGN.md → variables CSS : les jetons ont été recopiés à la main dans `design-tokens.css` (export non lancé).

## Décisions et hypothèses
- Restaurant réservé par téléphone uniquement (donnees.json) : tous les CTA « Réserver » appellent le 081 58 88 88 ; RoomRaccoon seulement pour les chambres (lien externe).
- Horaires : heures inconnues, lundi/mardi « à confirmer » → seuls les jours et services connus sont montrés, sans heure ni statut (R14).
- Menu traiteur des fêtes masqué si date de build ≥ 20/12/2026 (commandes clôturées le 19/12) ; menu éphémère (passé, sans prix) omis.
- Chef et sommelier cités par leur prénom (patronymes « à confirmer »).
- Photo 04 (couple) écartée : identité non prouvée. Aucun avis sur le restaurant : seule citation = Guide Michelin sur les chambres, présentée comme telle.
- Skills du socle D (Refero, web-typography, Modern Web Guidance, Emil Kowalski) non téléchargées faute de budget de réponses ; skills figées non relues en détail. Leçon proposée dans `data/usage/raw-skills-2/lecons-proposees/ne5t.md`.
