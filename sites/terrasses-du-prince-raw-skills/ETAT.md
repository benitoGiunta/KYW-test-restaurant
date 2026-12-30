# ETAT : terrasses-du-prince-raw-skills, fin de phase 1 (30/12/2026)

## Fait
- Direction (`DIRECTION.md`) : 3 directions, retenue « le mur tapissé » (objet : papier peint floral, `11-gembloux-2.jpg` / `09-table-fleurs-jaune.jpg`).
- `DESIGN.md` : principes, palette du lieu avec fichiers, deux voix (Gloock + Manrope, 50 Ko), 5 composants de l'objet (Lé, Raccord, Bordure de titre, Étiquette en lé, Rampe dorée), table photo → emplacement, R1–R22 en Do's/Don'ts, « Outils raw-skills » (O2, O5, O6, O7, O8, O10, O12 retenus ; plus que 6 : O12 réduit à un index simple, à resserrer si la revue l'exige). Lint design.md : 0 erreur, 7 avertissements.
- `PLAN-SECTIONS.md` : sections par page, motifs, fonds.
- Pages statiques : accueil, carte (64 lignes, 9 rubriques repliables, index collant), maison (frise 4 jalons, citation de presse), infos (téléphone géant unique, grille horaire, plan stylisé SVG), 404 de marque.
- Données : `src/data.js` importe `donnees.json` directement (aucune donnée recopiée à la main sauf la frise et la liste des produits locaux, tirées de `histoire` et `valeurs`).
- Dérivés : `outils/preparer.mjs` (lé et frise de papier peint recadrés, og 1200 × 630 × 4, favicon svg/ico, apple-touch-icon).
- Build OK (`scripts/q.sh terrasses-du-prince-raw-skills-build node scripts/build-site.mjs sites/terrasses-du-prince-raw-skills`), `verifier-livraison.mjs` OK (R19 + R21 + mention KYW unique + noindex), dist 11 Mo.

## Reste (phases 2 et 3)
- R10 mouvement : entrée de la scène « mur » (lés qui se posent), révélation au défilement liée au lé, interaction signature (déroulé du lé / raccord), transition de page avec élément partagé (`view-transition-name` sur le h1 ou la photo de tête). Survols à 2 propriétés déjà en CSS : à contrôler sur tous les liens.
- QA navigateur (aucune capture faite en phase 1) : R3 premier écran 1440 (vides), R4 taille h1, R5 ratio naturalWidth/affichage, R8 contrastes (calculés à la main), R11 hauteur mobile de la carte (< 6 000 px, 3 rubriques ouvertes), R17 héros mobile 390 × 844 (marque, image, CTA), R18 h1 intérieurs < 500 px, R22 largeurs 390/768/1280.
- Points à surveiller : bordure de titre nuit sur la photo du héros (lisibilité, recouvrement du plat à 1440) ; carrousel d'étiquettes en mobile (indice de défilement) ; Raccord en clip-path (premier pixel des sections) ; le h1 « Les Terrasses du Prince » à 140 px sur 2 spans.
- `CONTROLE.md` (tableau R1–R22) à écrire en phase 3.
- Socle D non téléchargé (Refero, web-typography, Emil Kowalski, Modern Web Guidance) : à faire en phase 2 pour le mouvement.

## Décisions et hypothèses
- Menus des fêtes à emporter écartés (millésime non établi, R14). Fêtes patronales : une phrase « sur réservation ».
- Chef : Pierre Résimont et Jonas Tasseroul cités seulement dans la frise datée février 2022.
- E-mail : `resto@` (champ `email` de donnees.json) ; téléphone 081 877 008 (champ `telephone`).
- Horaires : grille jours × services (seul le samedi midi diffère) ; aucun statut ouvert/fermé (autres fermetures inconnues).
- Lunch développé sur l'accueil uniquement ; la carte y renvoie (R15).
- `10-salle-site.jpg` écartée (doublon basse définition) ; `00-logo-vertical.png` inutilisé.
- Piège réglé : `<Picture>` d'Astro (et toute lecture de `src.width`) copiait les JPEG originaux dans dist ; `Photo.astro` bâtit le `<picture>` par `getImage` et lit les dimensions sur `.clone`.
