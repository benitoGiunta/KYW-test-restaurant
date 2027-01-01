# Revue raw-skills · Li Micougni · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 0 · F2 : 1 · F3 : 8)

Lecture en une ligne de l'idée du site : la brasserie racontée par son ardoise (schiste, crème, brique, slab, trois traits gravés) où l'on partage avant les grillades.

Preuves : `QA-revue2.md` et planches `.shots-li-micougni-raw-skills-revue2/` (accueil, carte) ; mesures ciblées sur `dist/` en reduced motion, 5 pages (accueil, carte, La maison, Infos, `404.html`) à 320, 360, 390, 768, 840, 900, 1024, 1100, 1280 et 1440 px.

Mesures : 0 erreur console, 0 réponse ≥ 400, 0 débordement horizontal, 0 violation axe (5 pages à 390 et 1440), 0 lien, ressource ou ancre cassé, 50 prix de `donnees.json` retrouvés sur la carte, un seul `h1` par page, mention, logo KYW et `noindex` partout.

## Corrections de REVISION-1

| id | état | constat |
|---|---|---|
| F1-1 | tenu | index de la carte : débordement 0 px à 1024, 1100, 1280, 1440, sur une ligne (57 px) ; en dessous défilement avec fondu de bord |
| F1-2 | tenu | en-tête, héros, bas de carte : `tel:` à 320-390, `/infos/#reserver` dès 768 ; clic réel vérifié ; « Nous contacter » mène à la même ancre (finition F3-g) |
| F1-3 | tenu | en-tête 98 px à 320, 360, 390 et 768 (76 px dès 840), marque et bouton sur une ligne, trois liens visibles |
| F1-4 | tenu | section « Privatisation et menus sur mesure » sur La maison, conforme au dossier |
| F2-1 | tenu | nouvelle phrase d'horaires partout, conforme à la FAQ ; pas d'`openingHours` inventé |
| F2-2 | tenu | « Pour 2 personnes » accueil et carte |
| F2-3 | tenu | trois points sans numéros ; « saison » une fois dans l'en-tête de carte (le titre) |
| F2-4 | tenu | conduite à 12 px du prix, aucun prix renvoyé à la ligne, masquée sous 480 px (reste F3-e) |
| F2-5 | tenu | « La devise de la maison », phrase limitée au dossier |
| F2-6 | tenu | photos salle et cour dans le bloc final, « Voir la carte » sous les assiettes |
| F2-7 | tenu en partie, accepté | destination nommée, note dans `CONTROLE.md` ; pas de plan statique (aucun fourni), lien OpenStreetMap |

Aucune régression fonctionnelle relevée.

## Findings

### F0, F1
Aucun.

### F2
- **F2-a · T-faux : « sauce maison au choix » pour toutes les grillades** (`src/pages/index.astro:64`). La phrase d'accueil précède « Onglet de bœuf », que `donnees.json:261` sert avec « sauce à l'échalote » (la carte du site le dit aussi). Classé F3-2 en passe 1 et non traité ; relevé ici parce que le critère `PUBLIABLE` exige 0 fait faux. Attendu : « … : salade, frites et sauce maison. » (retirer « au choix »).

### F3
- **F3-a** (ex F3-1) Apostrophes droites mêlées à la courbe du nouvel horaire : accueil 6, carte 8, La maison 5, Infos 3, 404 2, contre 1 ’ par page.
- **F3-b** (ex F3-6) Adaptation végétarienne (dossier, FAQ) absente des 5 pages.
- **F3-c** (ex F3-5) Carte en bureau : « Desserts » seul sur sa colonne, moitié droite vide (planche carte, d-06).
- **F3-d** Après clic sur une rubrique à partir de 900 px, le titre arrive à 5 px sous l'index (`rv2` : « Les salades » / « Les grillades » collés à la barre). `global.css:21` : porter `scroll-padding-top` à `entete + 5rem`.
- **F3-e** La conduite change d'abscisse de 24 px selon la longueur du prix (« 28 € » contre « 28,50 € », carte 1440). Attendu : largeur minimale fixe sur `.ligne__prix` (`global.css:156`, `min-width: 4.5rem; text-align: right`).
- **F3-f** `404.html` à 390 px : surtitre, titre et texte centrés, mais les deux boutons empilés sont alignés à gauche. Les centrer.
- **F3-g** « Réserver » vers `/infos/#reserver` laisse une bande crème d'environ 64 px au-dessus de la section (marge prévue pour l'index de la carte, absent ici). Ajouter `scroll-margin-top: -4rem` sur `#reserver`.
- **F3-h** Plus grandes variantes d'images lourdes : grill 1290 px à 471 Ko, salade chèvre 1600 × 2400 à 436 Ko (`dist/_astro` du site). Baisser la qualité ou plafonner les largeurs ; LCP mobile reste à 976 ms.

Rappel hors correction : « Magret de canard » à deux prix, à confirmer par le client (noté dans `CONTROLE.md`).

## Scores /10
- **Design : 7,5.** Héros, ardoise et festons tenus sur les 5 pages ; restent la colonne Desserts et la 404 mobile.
- **Usabilité : 8.** Index visible dès 1024 px, réservation opérante sur bureau et mobile, en-tête à 98 px.
- **Créativité : 6,5.** Motif ardoise et traits propre au lieu ; les numéros génériques ont disparu.
- **Contenu : 8.** Carte fidèle, privatisation rétablie ; une phrase inexacte sur les sauces.
- **Technique : 9.** 0 erreur, 0 violation axe, 0 lien cassé, CLS ≤ 0,001, LCP mobile ≤ 976 ms (QA).

## Ce qui est bien (à ne pas casser)
1. Le double « Réserver » selon la largeur (`Reserver.astro`) : un seul visible, jamais deux dans l'ordre de tabulation (`display: none`).
2. La carte en HTML, grille de lignes sans prix renvoyé à la ligne de 320 à 1440 px.
3. La section privatisation sur fond brique et les trois points concrets de La maison.

## Hypothèses et limites
- La « 404 » de la QA est la réponse brute de `serve.mjs` (sa violation de contraste n'est pas celle du site) ; `404.html` a été mesurée à part.
- Pas de nouveau build ni de shoot complet : `dist/` jugé tel que construit par l'agent captures.
- Survol de l'e-mail sur Infos (ex F3-3) non remesuré ; non compté.
