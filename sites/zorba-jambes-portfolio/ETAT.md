# ETAT : zorba-jambes portfolio (phase 3 sur 3 terminée, 17/12/2026)
Gabarit : guinguette (matrice dans DESIGN.md). Build OK : `scripts/q.sh build node scripts/build-site.mjs sites/zorba-jambes-portfolio` (dist/zorba-jambes/portfolio/).

## Fait en phase 1
Copie du gabarit, contenu réel (site.ts, carte.json), 12 tirages, 7 pages, palette rouge nappe et bleu grec, objet `brochette`.

## Fait en phase 2 (motion, signature, interactions, états, mobile, reduced-motion)
- **Défaut corrigé (signature)** : `.table__rail { display:none }` perdait contre `.rail { display:flex }` ; le rail mobile s'affichait aussi sous la table en bureau (section de 1552 px, titre « La table du Zorba » décentré et caché derrière les photos). Règle passée en `.table__rail.rail`.
- **Table recomposée** : 12 tirages en couronne (rangée haute, rangée basse, 2 sur les côtés) qui laisse une bande libre au centre pour le titre ; tirages `clamp(9.5rem, 12vw, 13rem)` ; titre réduit entre 768 et 1100 px ; 3 objets (verre, citron, fourchette) posés dans les interstices.
- **Interactions** : « cri de table » (bulle ovale paille : Yamas ! Opa ! Santé ! À table ! À l'ombre ! Un peu de citron ?) au clic ou à Entrée/Espace sur un objet du hero ou de la table, avec secousse de l'objet ; annoncé par une zone `role=status` unique ; remplace par repli statique (bulle 1,8 s) en reduced-motion. Bouton « Remettre la table » (apparaît dès qu'un tirage a bougé, souris ou flèches ; ramène tout en 0,9 s, instantané en reduced-motion ; masqué en mobile). Libellés aria des objets : « Entrée pour trinquer ».
- **États / finitions** : survol d'une ligne de carte (prix cerclé qui passe en corail et grossit, pointillés corail), `::selection` paille, objets décoratifs des pages intérieures bornés au bord (`min(var(--x), 100% - taille)`), plus de coupe de la brochette à 320 px.
- **Mobile** : barre basse recentrée sur le lien courant (JS `navActif`), fondu de fin qui indique le défilement (retiré en fin de course), liens resserrés sous 390 px. Aucun débordement horizontal à 320, 360, 390, 820, 1024, 1440 (6 pages).
- **Reduced-motion** : aucun texte caché sur les 6 pages ; marquee d'état figé en un seul groupe centré qui passe à la ligne (rien de coupé à 320 px) ; table en grille statique, tirages toujours déplaçables aux flèches.
- Contrôles (mini-scripts Playwright, scratchpad `zj2-*`) : 0 erreur console ; clic réel sur chaque lien d'en-tête en 1440 (`elementFromPoint` = `<a>`, URL change) ; bas de page 1440 avec bande du site, mention « Maquette KYW… » et logo KYW visibles ; marquee « Ouvert, arrivée jusqu'à 22:00 » correct ; hero 6 objets visibles. `audit.mjs` accueil : 0 FAIL, 14 WARN (phrases répétées horaires/marquee, robots/sitemap sous base : faux positifs connus).

## Reste (phase 3)
- Shoot complet et QA par l'agent « captures » (non fait ici) ; contrastes à mesurer : texte sur rouge #e8483a et bleu #1d4e89, `--c-corail-ink` #bf3022 sur lin, bulle `.cri` (encre sur paille, attendu > 7:1).
- Contrôler `formule` de la page carte (une seule carte « Menu événement ») et la grille de la page emporter (non revus en phase 2).
- Fond : 12 tirages sur 9 sources ; les détails (grillades, scampis, poisson) peuvent se voir comme des doublons.
- Bulle `.cri` : en 1440 elle passe dessous si l'objet est à moins de 140 px du haut de la fenêtre ; non vérifié sur le citron et la fourchette de la table (positions 17 % et 80 %).
- RAPPORT.md à écrire en fin de phase 3 ; `gabarits/UTILISATION.md` (ligne `guinguette | zorba-jambes`) à ajouter par la session mère.
- Leçons proposées : `data/usage/test-4/lecons-proposees/zorba-jambes.md` (2 lignes ; `agents/` non modifié).

## Pièges
- Ne pas lancer de rebuild pendant un shoot de fond (dist/ vidé). Serveur de cette passe arrêté (PID 1052).
- Un autre agent écrit dans `dist/zorba-jambes/awwwards/` : ne commiter que `dist/zorba-jambes/portfolio/`.

## Décisions et hypothèses (inchangées)
Horaires du site officiel (mardi fermé) ; e-mail `info@zorbajambes.be` ; règles de table du flyer 2023 et terrasse marquées à confirmer ; notes Restaurant Guru et La Carte tierces ; 3 avis d'exemple `placeholder: true`. Les cris de table sont de la fantaisie de marque, pas des données du restaurant.

## Placeholders
Avis d'exemple (3 cartes), terrasse (à confirmer), horaires et règles de table (à confirmer). Aucun plat, prix, récompense ou citation inventé.

## Phase 3 (QA)
Contraste `.formule__prix` corrigé (base.css l.164), vérifié carte et 404.html (axe 0). RAPPORT.md écrit. Build final OK. Serveur PID 21639 arrêté. Reste : rien de bloquant.
