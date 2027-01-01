# Revue raw-skills · 6Boulettes · passe 1

Verdict : A_CORRIGER (0 F0, 4 F1, 8 F2, 7 F3)

Lecture en une ligne de l'idée du site (sans avoir lu DESIGN.md) : le bol rond est la forme de tout le site (photos rondes, plat en quatre quarts, six billes pour six boulettes) et on « compose » son plat étape par étape.

## Scores /10

- Design : 6. Palette brun/tomate et photos en bols cohérentes ; mais titre du héros posé sur la photo, 404 à un mot par ligne, rangées de points qui ressemblent à un carrousel.
- Usabilité : 5. Numéro et commande partout, horaires clairs ; mais sous-navigation de la carte invisible au téléphone et à la tablette, en-tête de 110 à 141 px.
- Créativité : 6. Le plat en quatre quarts est une vraie idée propre au restaurant, aujourd'hui fausse sur deux quarts.
- Contenu : 6. Prix, horaires, adresse et plats conformes au dossier ; faute « de environ » (2 fois) et deux formules sans source.
- Technique : 7. Build OK, 0 débordement, CLS 0, LCP mobile 1,2 s (mesure ralentie), 0 erreur console sur mes 15 chargements ; une erreur ViewTransition vue par le QA, non reproduite.

## Findings

### F1

1. **Quarts féculent et légume inversés sur l'accueil (signature du site).** `src/pages/index.astro:21-22`. Le quart 3 (en bas à gauche, à côté de « Le féculent ») montre les courgettes ; le quart 4 (à côté de « Le légume ») montre les pommes de terre. Preuve : `home/d-03-scroll.png` ; survol réel de l'étape 3 : seul le quart `23-courgettes` reste allumé, étape 4 : `28-pommes-de-terre`. Correction : permuter `qLegume` et `qFeculent` dans `quarts` (les `pos` suivent leur image), puis vérifier au survol et à 390 px.
2. **Barre des rubriques de la carte cachée sous l'en-tête.** `src/styles/global.css:151` (`top: 4.1rem`). Mesure après défilement : à 390 et 768 px l'en-tête descend à 110 px et la barre occupe 66-114 px ; à 320 px, 141 px contre 66-114. Il n'en reste que 4 px (filet sombre visible sur `six-boulettes-item/m-03` à `m-06`), aucun lien cliquable (`elementFromPoint`). À 320 px, le h2 visé par une ancre arrive à 128 px, sous l'en-tête. Correction : `top` égal à la hauteur réelle de l'en-tête par palier (ou variable `--h-entete`), `scroll-padding-top` en conséquence ; ou en-tête mobile non collant sur la carte. Vérifier à 320, 390, 768, 1440.
3. **Faute de français « un rayon de environ 2,5 km », deux fois.** `src/pages/infos.astro:13` et `:76` (valeur `src/data/site.ts:110`, « environ 2,5 km » précédée de « de »). Visible en tête de la page Infos. Correction : « d'environ 2,5 km » (apostrophe U+2019).
4. **Deux affirmations sans source sur le bon cadeau.** `src/pages/carte.astro:92` affiche « Prix sur place » (dossier : « prix inconnu » ; le site client n'écrit que « Bon Cadeau ») ; `src/pages/infos.astro:78` « Disponible, pour offrir un plat » (le contenu du bon n'est pas connu). Correction : ne rien afficher à la place du prix (ou « Prix à confirmer ») et réduire à « Disponible ».

### F2

5. **404 : titre à un mot par ligne à 1440 px** (« Il / manque / une / boulette », 4 lignes pour un bloc qui pourrait en tenir 1 ou 2, grand vide à gauche et à droite). Preuve : capture ciblée de `/404.html` à 1440. Correction : élargir la colonne texte (`.perdu`) ou plafonner le corps du h1.
6. **Portrait des frères : légende incrustée tronquée** (« STÉPHANE & MICKAËL / ACCUEILLENT AVEC GRAND P… ») par le masque rond, à 1440 et 390 px. `src/pages/maison.astro:19`. Correction : recadrer l'image au-dessus de la légende incrustée (ou la montrer en entier, hors cercle) ; les prénoms sont déjà dans le texte.
7. **En-tête mobile trop haut** : 110 px sur deux rangs à 390 (13 % de l'écran, collant), 141 px sur trois rangs à 320 (22 % de 640), bouton « Commander » passé sous le nom et « Infos & commande » coupé (70 px hors cadre). Preuve : capture à 320 et `m-02-scroll.png`. Correction : un seul rang collant (nom + Commander), navigation non collante ou menu ; à 320, bouton raccourci.
8. **Titre du héros posé sur la photo** : « ttes » traverse le bol à 1440 (`home/d-01-hero.png`), avec un halo clair autour des lettres pour tenir le contraste ; à 320 le titre mord le bol. La photo et le nom se gênent. Correction : réduire le titre à la colonne de gauche ou assumer une superposition nette (titre au-dessus du bol, sans halo, sur une zone calme).
9. **Rangées de six points avec un point actif** : elles se lisent comme la pagination d'un carrousel qui n'existe pas (`home/d-04-scroll.png`), et reviennent en section et en pied sur chaque page. `src/components/Six.astro`. Correction : garder un seul emploi signifiant (404 ou quatre étapes), billes non pagination (tailles et textures de boulettes), ou supprimer.
10. **Bandeau de chiffres redondant** : « 6 recettes », « 4 étapes », « 600 g » répètent mot pour mot la section juste au-dessus (`home/d-03`, `d-04`). Motif générique de « statistiques ». Correction : supprimer le bandeau (la livraison à 2,5 km va dans l'appel final) ou le remplacer par une information nouvelle (Uber Eats, TakeAway, commande dès 5 personnes).
11. **Desserts : grille trouée.** « Royal aux chocolats » et « Pavlova au chocolat » sans photo laissent des cases vides d'environ 210 px à côté de vignettes rondes (`six-boulettes-item/d-04`, `d-05`) ; le bloc potage et bon cadeau flotte au centre, décalé de la grille. Correction : lignes de même hauteur sans vignette obligatoire (liste compacte + deux ou trois photos à part), bloc potage aligné.
12. **Commande de groupe incomplète** : le dossier donne l'essentiel pour commander (avant 11 h 45 pour le midi, avant 17 h 45 pour le soir, prénoms notés sur les emballages) ; le site dit seulement « à l'avance ». `src/pages/maison.astro`, `infos.astro`. Correction : ajouter ces deux heures limites.

### F3

13. `landmark-no-duplicate-contentinfo` (axe, toutes les pages à 390 et 1440) : `.pied` et `kyw-footer` sont deux `<footer>` de premier niveau (`src/layouts/Base.astro`). Passer le pied du site en `<div>` ou l'inclure dans un seul contentinfo.
14. 404 (`src/pages/404.astro:12`) : « Les six autres vous attendent » suppose sept boulettes. Écrire « Les six recettes vous attendent ».
15. Détails de français : « Mini-boulettes artisanales à emporter, composées en quatre étapes » (c'est le plat qui se compose) ; « Chèques-repas » avec majuscule au milieu d'une énumération.
16. Erreur console `ViewTransition opt-in disabled` relevée par `shoot.mjs` sur la carte en bureau ; non reproduite sur 4 clics de navigation et un retour. À contrôler à la révision.
17. Au chargement de l'accueil et d'Infos, le bouton d'en-tête masqué garde sa place : la navigation s'arrête à environ 190 px du bord droit (`home/d-01-hero.png`).
18. Contraste 4,36:1 de la mention KYW sur `/404.html` (`QA-revue1.md`) : paquet partagé `packages/kyw-footer`, à ne pas surcharger dans le site ; à remonter à l'agence.
19. Carte, bols composés à 1440 : 5 puis 2 orphelins alignés à gauche (`six-boulettes-item/d-03`). Centrer le dernier rang ou passer à 4 + 3.

## Ce qui est bien (à ne pas casser)

1. Faits exacts : prix du plat, sept bols, desserts, boissons, horaires, adresse, téléphone et liens `tel:`, `sms:`, `wa.me`, `mailto:`, Facebook conformes au dossier ; JSON-LD avec horaires, mention, logo et noindex présents.
2. Le plat en quatre étapes avec pastilles 1 à 4 et le survol qui isole un quart : lisible et propre au restaurant (une fois les quarts remis en ordre).
3. Conversion et robustesse : numéro à un geste sur chaque page, table d'horaires nette, aucun débordement de 320 à 1440, contenu complet en mouvement réduit.

## Hypothèses et limites

- « Prix sur place » est classé F1 et non F0 : formule de repli, ni métrique, ni récompense, ni témoignage.
- Captures complètes : accueil, carte, 404 brute (QA). Maison, Infos, `/404.html`, 320 et 768 px : captures ciblées de cette revue.
- Photos au rendu probablement généré (dossier) : reprises du site client, non comptées comme défaut.
