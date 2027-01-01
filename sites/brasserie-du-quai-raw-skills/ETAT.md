# ETAT · brasserie-du-quai-raw-skills · fin de phase 1 (01/01/2027)

## Fait (phase 1)
- `DIRECTION.md` : audit (observations / hypothèses), 3 directions sur objets réels (casier du bar, baie vitrée, plateau de l'écailler), choix « le casier » (`11-bar.jpg`, `16-deco-machine-a-ecrire.jpg`) sur critères écrits.
- `DESIGN.md` : front matter jetons, implementation principles, palette relevée sur les photos (R9), Gambetta + Switzer (R8), 4 composants R1 (Casier, Rayonnage, Tablette, Etiquette) et leurs pages, table photo → emplacement (R5), R1–R22 en Do's and Don'ts, « Outils raw-skills » (O2 adapté, O5, O7, O11, O12 retenus ; les autres écartés avec raison).
- `PLAN-SECTIONS.md` : motifs par page, fonds, R11/R13/R15/R16 logés.
- Pages : accueil (scène rayonnage pleine page avec la Meuse, étagère des 6 plateaux, trois classiques, citation Michelin, appel de fin), carte (sélection illustrée, index collant en rayonnage, 11 familles `<details>`, 75 lignes), maison (baie, trois espaces, mur des niches, cuisine), infos (numéro en très grand, seule occurrence ; horaires en deux saisons selon la date de build ; plan stylisé SVG ; contact et avis), 404 de marque.
- `src/data.ts` : tout vient de `donnees.json` (prix normalisés fr-BE, horaires saisonniers, histoire réduite à la phrase sûre).
- Livraison R19 : og.png 1200×630 composé (`generer-images.mjs`, sharp), favicons, canonical, JSON-LD Restaurant, polices 55,1 Ko préchargées, AVIF/WebP. `verifier-livraison.mjs` : OK.
- Build : `scripts/q.sh brasserie-du-quai-raw-skills-build node scripts/build-site.mjs sites/brasserie-du-quai-raw-skills` : OK (5 pages).
- Contrôles par script : 0 glyphe Unicode d'icône (R21) ; tous les prix de donnees.json présents sur la carte (R12) ; aucune mention « à confirmer » rendue.

## Reste (phases 2 et 3)
- R10 mouvement signé (entrée, révélation liée au casier, interaction signature, transition de page à élément partagé), survols à 2 propriétés sur tous les liens (pied compris), reduced-motion.
- Carte : petit script pour ouvrir une famille quand on clique son entrée d'index (aujourd'hui seule la 1re famille est ouverte ; sans JS, les `<details>` s'ouvrent à la main) ; filtre R11 ; mesurer la hauteur mobile (< 6 000 px).
- QA navigateur (aucune capture faite en phase 1) : R3 vides du premier écran, R4 taille h1 (cible ~136 px à 1440), R17 premier écran 390×844 (logo, photo, CTA), R22 débordements (index de carte et sélection en défilement horizontal à 390), chevauchement du h1 sur le casier photo, contraste des étiquettes laiton.
- R16 : vérifier un seul bouton plein par écran (le bouton d'en-tête est plein hors accueil ; à passer en contour quand le bouton de page est visible).
- `CONTROLE.md` (tableau R1–R22) et relecture R20.
- Socle D non téléchargé (Refero, design.md lint/export, web-typography, Modern Web Guidance, Emil) : à faire en phase 2 si le budget le permet, au moins `npx @google/design.md lint` sur DESIGN.md.

## Décisions et hypothèses
- Photos : héros accueil 05 (terrasse Meuse), maison 07 (salle vitrée), carte 02 (tartare), infos 06 (terrasse portrait) : un héros différent par page. 03-plat-viande non utilisé (plat non identifiable sur la carte) ; les trois classiques de l'accueil montrent seulement la sole en photo, croquettes et vol-au-vent en casiers texte.
- Plan d'accès stylisé : positions relatives du pont, de la rue et de la brasserie illustratives (aucune donnée de plan) ; à vérifier ou simplifier en phase 3.
- Avis : seuls les chiffres publiés (Google 4,3 / 1 832 ; Resto.be 9,3/10 / 2 752) ; paraphrases Tripadvisor et Gault&Millau (non confirmé) écartées ; propriétaires (non confirmés) omis.
- Fêtes 2026-2027 (passées) et carte à emporter : non affichées.
- Horaires : identiques tous les jours → phrase ; saison courante marquée « En ce moment » selon le mois de build (R14).
- Polices copiées d'autres sites du dépôt (gambetta-500, switzer-400/600), pas de font.mjs.
- `pnpm-lock.yaml` modifié par l'install : non commité.
