# Bayti · raw-skills · état après la phase 1 (30/12/2026)

## Fait
- Harnais : skills `website-art-direction`, `section-layout-systems`, `design-imagery-photography` copiées dans `~/.claude/skills/` ; socle D téléchargé (Refero, design.md, web-typography, emilkowalski) dans un dossier temporaire puis copié au niveau utilisateur.
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (carreau vert émaillé, bol kraft éliminé, boîte à compartiments écartée), choix motivé : **le carreau vert émaillé** (`photos/27-olives-fond-carrelage-vert.jpg`).
- `DESIGN.md` : front matter design.md (lint : 0 erreur, 5 avertissements de jetons non référencés par un composant), export CSS → `src/styles/tokens.css` ; palette du lieu avec fichiers source (échantillons PIL : 29 → #283f3d, 30 → #192e2c, 27 → #556c71, 28 → #810b18, 23 → #754c31) ; deux voix (Anton / Spectral) ; R1 à R22 en Do's and Don'ts ; 5 composants de l'objet (carreau, joint/calepinage, photo posée, émail, mur) ; table photo → emplacement ; « Outils raw-skills » (6 retenus : O2, O3, O5, O7, O8, O12 ; 6 écartés avec raison).
- `PLAN-SECTIONS.md` : sections par page, formes exclusives (Mur accueil, calepinage 4×2 du menu du soir, coffret Bayti chez vous, plan de la rue du Pont), R11/R13/R15/R16 logées.
- Pages statiques : accueil, carte, maison, infos, 404 ; données importées de `donnees.json` par `src/data.js` (normalisation : œ, prix fr-BE 7,50 €, numéros de services). 34 prix du comptoir retrouvés sur la carte (contrôle par script : 0 manquant). Numéro en très grand une seule fois (infos).
- Livraison : polices Anton + Spectral 400/600 sous-ensemble (51,6 Ko), og:image 1200×630 composées (4), favicon svg/ico + apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque ; `verifier-livraison.mjs` (R19 + glyphes R21 + mentions de méthode).
- Build : `scripts/q.sh bayti-raw-skills-build node scripts/build-site.mjs sites/bayti-raw-skills` passe (premier build 140 s).

## Reste (phases 2 et 3)
- **R19 en échec sur un seul point** : `verifier-livraison.mjs` signale les 15 JPEG originaux que Astro émet dans `dist/bayti/raw-skills/_astro/` (non référencés par les HTML ; 15 Mo sur 21 Mo). Essayés sans effet : glob eager, glob paresseux, imports statiques dans un module `photos.js`, imports statiques dans `Pose.astro` avec table de correspondance, `<Picture>` puis `<Image format="webp">`. Piste pour la phase 2 : importer chaque photo directement dans la page qui l'affiche et passer l'`ImageMetadata` à `Pose` (comme be-belge, 0 JPEG émis), puis relancer le contrôle. Tout le reste de R19 passe (og, favicon, canonical, JSON-LD, noindex, mention unique, polices 51,6 Ko, 0 glyphe R21).
- Phase 2 : mouvement R10 (entrée « pose des carreaux », révélation case par case, interaction signature « carreau qui se retourne » sur la carte, transition de page à élément partagé sur le h1, survols 2 propriétés sur tous les liens, pied compris) ; tout coupé en reduced-motion.
- Phase 3 : QA navigateur (R3, R4 taille h1 ≥ 88 px, R5 naturalWidth, R17 390×844, R18, R22 390/768/1280), `CONTROLE.md` (tableau R1–R22), relecture R20.
- Points à surveiller : en-tête mobile sur deux rangs (marque + Réserver, puis nav défilante) ; hauteur du Mur à 390 ; avis de l'accueil coupé aux deux premières phrases ; carte mobile (index collant sous l'en-tête à 92 px, à ajuster à la hauteur réelle de l'en-tête).

## Décisions et hypothèses
- Le carrelage vert est traité comme matière des photos, jamais affirmé comme « le comptoir » dans le texte (hypothèse non prouvée).
- Note Google 4,9 affichée seule (chiffre du site client) ; le « +150 avis » non vérifié est omis (R14). Pas de statut ouvert/fermé (aucune donnée de fériés).
- Valeurs de la page maison reformulées depuis `valeurs` et `histoire` de donnees.json, sans ajout de fait.
- Pas de logo vectoriel : « Bayti » en texte HTML Anton dans l'en-tête (R16).
- Photos : WebP seul via `<Image>` (pas d'AVIF) et 4 largeurs + native pour contenir le poids de `dist/` (stockage Vercel).
- `pnpm-lock.yaml` restauré après `pnpm install --filter` (jamais commité).
