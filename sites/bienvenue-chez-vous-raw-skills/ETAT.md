# ETAT · bienvenue-chez-vous · raw-skills · phase 1 (30/12/2026)

## Fait
- DIRECTION.md : audit (observations / hypothèses), 3 directions sur objets réels (enseigne 17, carte de table 09, assiettes 03/22 éliminée), choix écrit : **l'enseigne en potence** (17-enseigne.jpg).
- DESIGN.md : principes, palette du lieu (crème, rouge enseigne #b83024, nuit, fer), 2 voix (Instrument Serif italique / Figtree), 5 composants de l'objet (Cartouche, Potence, Chaînettes, Volute, Carte d'invitation), table photo → emplacement, R1–R20 en Do's and Don'ts, « Outils raw-skills » (O2, O3, O7, O8 sans statut, O10 retenus). Lint `@google/design.md` : 0 erreur, 2 avertissements (fontStyle non reconnu, pas de couleur `primary`).
- PLAN-SECTIONS.md : sections par page, formes exclusives (scène enseigne pendue, plaques de prix, frise 2002/2016/2020, tableau horaire).
- Contenu : `src/data.ts` lit directement donnees.json et retire les annotations de méthode (« à confirmer », sources).
- Pages : accueil, carte, maison, infos, 404 ; Base.astro (og complet, canonical, JSON-LD Restaurant, favicons, polices préchargées, pied du restaurant + KywFooter).
- Logo réel extrait de la photo de l'enseigne (seuillage) → `public/logo-bienvenue.webp`, recoloré par masque CSS. og.png 1200×630 composé (logo + photo 19).
- Polices woff2 auto-hébergées : 41,3 Ko. Build OK, `verifier-livraison.mjs` : R19 complet.

## Reste (phases 2 et 3)
- Mouvement R10 : entrée « l'enseigne se balance » (rotation autour des chaînettes), révélation des chaînettes au défilement, `view-transition-name` sur la cartouche du h1, survols à 2 propriétés à vérifier sur tous les liens.
- QA navigateur : R3 (vides du premier écran 1440×900), R4 (h1 accueil ≥ 88 px : clamp 9,6vw → ~138 px), R17 (premier écran 390×844 : logo, photo, CTA), R18, R11 hauteur mobile, contraste des plaques crème sur rouge, débordement du h1 accueil (`width: 132%` volontaire sur la photo, à contrôler).
- `.cartouche::after` (filet intérieur via `mask: inherit`) : vérifier le rendu des coins.
- Poids : façade 07 en 1600 px = 695 Ko en WebP : limiter `widths` ou qualité.
- CONTROLE.md (tableau R1–R20) et relecture R20.

## Décisions et hypothèses
- Skills du harnais non copiées dans `~/.claude/skills` et socle D (Refero, design.md, web-typography, Emil) non téléchargé : action refusée par le mode auto ; SKILL.md du harnais lus et appliqués directement. Le lint design.md a tourné par npx.
- E-mail non affiché (domaine incertain). Horaires affichés sans pastille ni statut (sources tierces). Mercredi : « Prix communiqué à la réservation ». Box Bienvenue chez vous : 109 € (champ prix).
- Seconde citation (paraphrase) non affichée ; une seule grande citation sur l'accueil.
- Numéro en très grand uniquement sur infos (R16). Photo 04 ajoutée sur la carte pour éviter de répéter 03 (héros de la page).
