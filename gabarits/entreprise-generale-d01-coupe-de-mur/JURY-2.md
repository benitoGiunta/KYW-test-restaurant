# Jury 2 : entreprise-generale-d01-coupe-de-mur (passe 2)

Estimation, sans lien avec Awwwards. **Auto-notation (`self`)** : cette session n'a pas d'outil Agent et ne peut donc pas
lancer de critique aveugle. La note suit le critic brief de `references/quality-bar.md` et ne s'appuie que sur les
captures et les mesures (aucun fichier de `src/` n'a été lu). Elle n'est pas indépendante : j'ai lu `REVISION-1.md`.
Couverture : 7 pages sur 7 types, le 22/12/2026.

Preuves : `.shots-entreprise-generale-d01-coupe-de-mur-jury2/`. Les pages home, services et 404 brute viennent de l'agent
captures. J'ai capturé moi-même realisations, fiche (`maison-brique-baie-cintree`), entreprise, devis et vrai404
(`404.html`), une page à la fois, avec un serveur sur le port 4501 (arrêté). Les captures datent d'après le dernier build
(dist 21:56, shots ≥ 21:59). Planche étalon : `etalon-jury2.png`.

**L'idée telle que le critique la lit :** une entreprise de gros œuvre qui montre ce qu'on paie, couche par couche, dans
une coupe de mur qui se construit au défilement. La coupe revient ensuite partout : sur les métiers, les fiches, le devis
et la 404.

**Note pondérée du critique : 7,1** (0,4 × 7,0 Design + 0,3 × 7,0 Usabilité + 0,2 × 7,8 Créativité + 0,1 × 6,8 Contenu,
échelle stricte)
**Estimation jury : environ 8,2** (note du critique + 1,1, selon `calibration.md`)
**Bande, d'après l'estimation :** fourchette Site of the Day (7,2 et plus)

| Critère | Note | Preuve |
|---|---|---|
| Design (40 %) | 7,0 | `home/d-01-hero` est une vraie affiche : coupe au trait clair sur fond brun nuit et Gloock très grand (« Ce qui tient la maison finit sous l'enduit. »). `home/d-02` à `d-04` : un seul objet à gauche, avec ses repères ronds, et le chiffre en display à droite ; le système Gloock/Schibsted et la palette papier sont tenus d'un bout à l'autre. Le jury ne monte pas plus haut pour plusieurs raisons. `entreprise/d-01..d-06` ne montre que des listes de texte sur deux colonnes, sans image ni coupe. `fiche/d-02` agrandit une photo de téléphone à 1 440 px, et elle devient floue. `home/m-02` laisse un bandeau vide sur près de la moitié de l'écran sous la coupe. Sur `devis/d-02..d-04`, la colonne gauche est vide sous un petit dessin et le formulaire n'est qu'une longue colonne de soulignés. |
| Usabilité (30 %) | 7,0 | Le bouton « Demander un devis » est dans l'en-tête de chaque page en bureau ; en mobile, une barre fixe le reprend (`*/m-*`). En-tête mobile d'une ligne avec un bouton Menu. Le lien d'évitement passe en premier (`keyboard.stops[0]` « Aller au contenu »), le focus est visible (`home/k-01..04`), axe ne relève aucune violation sérieuse sur 6 pages, et aucune page ne déborde. Contre : préchargeur mobile à 3 148 ms (`home.mobile.loaderMs`), LCP mobile à 3 324 ms (`realisations`) et à 4 312 ms (`fiche`, img), FPS mobile à 48 sur l'accueil. |
| Créativité (20 %) | 7,8 | Le concept tient au métier et ne s'applique à aucune autre marque. Il dirige la mise en page de l'accueil, la jauge 1-7 et les épaisseurs (`home/d-02..d-04`). Sur les métiers, chaque coupe teinte les couches touchées (`gabarits-item/d-02`, `d-06`) ; les fiches ont leur mini-coupe « Couches touchées » (`fiche/d-01`), les cartes leurs repères, le devis sa « Couche 0/7 » (`devis/d-03`) et la 404 sa « Couche introuvable » (`vrai404/d-01`). La page Entreprise et la grille des réalisations l'abandonnent. |
| Contenu (10 %) | 6,8 | Les faits sont réels et sourcés : BCE 0886.342.250 et accès à la profession « Source : KBO » (`entreprise/d-04`), l'équipe (le patron, deux ouvriers, un apprenti), une méthode en 5 étapes, une FAQ (`devis/m-04`). Contre : chaque fiche se résume à une phrase « titre et texte à confirmer », sans fait ni contrainte (`fiche/d-01`), et les 7 cartes affichent toutes « texte à confirmer » (`realisations/d-02`). Les photos de chantier sont honnêtes mais amateur. |

| Développeur | Note | Preuve |
|---|---|---|
| Sémantique/SEO | 8 | audit : 0 FAIL ; un h1 par page (`desktop.h1`) ; vraie 404 titrée « Couche introuvable \| Entreprise Depasse ». Les WARN robots et sitemap sont des faux positifs connus sous `base` (robots.txt et sitemap-index.xml sont dans dist). |
| Animations/Transitions | 7 | `home/d-90..92` ; survols dessinés : anneau vert sur le bouton (`home/h-01`) et soulignement qui croît (`home/h-05`, pris pour `noHoverChange` parce que l'animation est en cours). `h-02` « 1 » est le bouton actif de la jauge : faux positif. FPS de défilement : 36 à 50 en bureau (GPU logiciel), 48 en mobile sur l'accueil. |
| Accessibilité | 8 | 0 violation sérieuse sur les 6 pages du site (la 404 brute de serve.mjs n'est pas comptée) ; lien d'évitement en premier ; focus visible ; `r-01` complet et rien ne bouge avec le mouvement réduit (`movingReduced` faux). |
| WPO | 6 | LCP mobile : 4 312 ms sur la fiche et 3 324 ms sur les réalisations (img, aucun `srcset` dans le HTML de la fiche) ; préchargeur mobile à 3,1 s, au-delà des 2,6 s visés ; CLS 0 partout ; page la plus lourde environ 960 Ko. |
| Responsive | 7 | Pas de débordement, aucune petite cible sur les pages du site, en-tête de 61 px. Mais bandeaux vides dans les chapitres mobiles (`home/m-02`), coupe en pleine hauteur avant le titre sur les métiers (`gabarits-item/m-01`) et titre de 404 sous la ligne de flottaison (`vrai404/m-01`). |
| Markup/Méta-données | 7 | audit : 0 FAIL, favicon, viewport et textes alternatifs présents ; je n'ai pas vérifié l'og:image chargée au-delà de ce que dit l'audit. |

Ce que des captures fixes ne montrent pas, et qui n'est donc pas noté : le scrub de la pose des couches, la qualité des
transitions et la réaction de la coupe du devis aux choix du formulaire.

## Mesures

| Page | LCP mobile | Préchargeur mobile | FPS bureau / mobile | axe sérieux | noHoverChange | colorOnly |
|---|---|---|---|---|---|---|
| home | 1 160 ms (p.lead) | 3 148 ms (1 473 ms en bureau) | 36 / 48 | 0 | 2 (faux positifs, voir plus haut) | 2 |
| services | 1 052 ms | aucun | 45 / 58 | 0 | 1 (« Services », lien actif) | 3 (liens de pied de page) |
| realisations | **3 324 ms** (img) | aucun | 41 / 60 | 0 | 1 (« Tous 7 », filtre actif) | 2 (pied de page) |
| fiche | **4 312 ms** (img) | aucun | 48 / 60 | 0 | 0 | 2 (pied de page) |
| entreprise | 1 184 ms | aucun | 50 / 59 | 0 | 0 | 2 (pied de page) |
| devis | 1 216 ms | aucun | 53 / 55 | 0 | 1 (téléphone) | 3 (pied de page) |
| 404 (vraie) | | aucun | | 0 | | |

CLS de 0 et aucun débordement sur toutes les pages. Audit : 0 FAIL, 5 WARN (3 phrases répétées dans les cartes des
réalisations, plus robots et sitemap, faux positifs).

## Lecture étalon (dwell.au, `molette-4` et `molette-3`) : **proche**

La planche `etalon-jury2.png` met côte à côte, en haut, `home/d-01-hero` et dwell `molette-4`, et en bas `home/d-04`
(Enduit 6/7) et dwell `molette-3`. Le cahier demandait qu'un seul objet tienne l'écran, décalé à gauche. C'est le cas :
la coupe occupe toute la hauteur utile et a autant de présence que la photo de dwell. Le serif ample est bien dans la
colonne de droite. Le gabarit ne tient pas encore la comparaison sur trois points :
- dwell laisse un vide calme et réparti autour de l'objet ; dans d01, la moitié basse de la colonne droite est vide sous
  trois lignes (`d-04`) et la gauche est chargée (repères des deux côtés, jauge) ;
- la jauge numérotée et l'étiquette « épaisseur d'exemple » sont des éléments d'interface que dwell n'a pas ; elles sont
  justifiées, mais leur graisse et leur taille pourraient baisser ;
- dwell garde ce niveau de soin sur tout le défilement, alors que les pages Entreprise et Devis de d01 retombent dans
  la liste de texte.

## Lecture métier

- **Parcours principal V2 (devis)** : il se trouve en moins de 3 s et en 1 clic depuis chaque page. En bureau, le bouton
  plein « Demander un devis » est dans l'en-tête de toutes les pages ; en mobile, une barre fixe le reprend en bas de
  toutes les pages, y compris sur `/devis/` elle-même, où elle ne sert à rien. Le téléphone est cliquable dans le hero et
  la page devis. Le formulaire compte 8 étapes (« 1 sur 8 ») : type de travaux, commune, surface, budget facultatif,
  échéance, message, nom, téléphone. Les photos et les plans se joignent à l'e-mail préparé. Le site n'annonce pas de
  délai de réponse, mais aucun délai ne figure dans les données.
- **Parcours V5 (réalisations)** : 7 fiches, filtres par type avec effectifs et repères (`realisations/d-01`). Il n'y a
  pas de filtre par commune, ce qui est cohérent avec `commune: null` dans les données.
- **Contenus obligatoires** :
  - Services : 6 métiers.
  - Réalisations : présentes, mais les fiches sont minces.
  - Méthode : 5 étapes (« Du premier passage à la réception » dans le HTML de l'accueil), qu'aucune capture n'a montrées.
  - Devis : présent.
  - Zone : présente (Malonne, provinces de Namur et de Hainaut, Brabant wallon), sans rayon.
  - Garanties : BCE, TVA et accès à la profession. L'assurance n'est pas citée, à juste titre, puisqu'elle n'est pas
    prouvée par les données.
  - Aides : TVA 6 % avec la source du SPF Finances, sur la page Services.
- **Marquage des données d'exemple** : « épaisseur d'exemple » sur chaque chiffre de la coupe, « texte à confirmer » sur
  les cartes, « titre et texte à confirmer » sur les fiches, « étape d'exemple » sur les étapes 1, 3 et 5. La mention
  « Maquette KYW, certaines données sont illustratives » est sur chaque pied de page. « Depuis 2010 », « 25 ans
  d'expérience », « deux ouvriers » et « un apprenti » sont tous prouvés par `donnees.json` ou `dossier.md`. Aucune
  invention non marquée n'a été trouvée.

## Corrections, les plus rentables d'abord

1. **F1 · technique** : `fiche.mobile.vitals.lcpMs` est à 4 312 ms et `realisations.mobile.vitals.lcpMs` à 3 324 ms, alors
   que ces pages portent le parcours V5. Le HTML de la fiche n'a aucun `srcset`, si bien que le téléphone télécharge les
   photos en pleine taille. À faire : servir les photos en `srcset`/`sizes` (480, 800, 1 200 px), charger en eager avec
   `fetchpriority="high"` la première photo de la fiche et des trois premières cartes, et laisser les autres en lazy.
   Cible : LCP mobile sous 2,5 s.
2. **F2 · design** : la page Entreprise (`entreprise/d-01..d-06`, `m-01..m-06`) se réduit à quatre listes de texte, sans
   image et sans la signature. Il faut lui donner un objet : par exemple une coupe dont les repères renvoient aux faits
   vérifiables (BCE, accès à la profession), ou une photo de chantier à l'échelle. Sortir aussi « Ce qui est vérifiable »
   des petites lignes grises. Uniformiser la zone (« Province de Namur », comme « Malonne »).
3. **F2 · design** : dans les chapitres mobiles de l'accueil, `home/m-02` laisse un bandeau vide sur environ 45 % de
   l'écran entre la coupe et la légende. Sur `m-03`, la jauge indique 5 alors que la coupe porte déjà le repère 6 et que
   la légende « 06 Enduit » arrive. Il faut épingler la coupe dans la moitié haute et faire défiler la légende juste
   dessous, dans le même écran, puis caler la bascule de la jauge sur l'apparition du repère.
4. **F2 · technique** : le préchargeur mobile de l'accueil dure 3 148 ms (`home.mobile.loaderMs`), pour 2,6 s au plus visés.
   Le raccourcir en mobile ou le supprimer quand le CPU est lent (laisser la coupe se tracer sans écran d'attente).
5. **F2 · contenu** : les fiches tiennent en une phrase (`fiche/d-01`), et « texte à confirmer » se répète sur les 7 cartes
   (WARN de l'audit). Il faut ajouter à chaque fiche une ligne de faits tirés des données (type, couches touchées, nombre
   de photos, avant/pendant/après selon le champ `avant` des photos) et regrouper les photos en « Pendant le chantier » et
   « Terminé ». Corriger aussi la légende redondante « Pendant le chantier. Chantier : maison en construction avec
   échafaudage » (`fiche/d-05`).
6. **F2 · design** : `fiche/d-02` et `d-03` étirent des photos de téléphone sur 1 440 px, et elles deviennent floues. Il
   faut limiter la grande photo à la largeur de la colonne de texte (environ 1 000 px) ou passer en deux colonnes, comme
   la suite de la galerie.
7. **F3 · design** : sur `devis/d-02..d-04`, la colonne gauche est vide sous un petit dessin. Il faut épingler la coupe
   « Couche 0/7 » et l'agrandir, à la hauteur du formulaire.
8. **F3 · usabilité** : sur `/devis/`, la barre mobile fixe « Demander un devis » renvoie à la page où l'on est
   (`devis/m-01..m-04`). La masquer sur cette page, ou la remplacer par « Appeler ».
9. **F3 · responsive** : sur `vrai404/m-01`, le titre « Couche introuvable » passe sous la ligne de flottaison et derrière
   la barre fixe. Placer le titre et le lien de retour avant le dessin en mobile.
10. **F3 · responsive** : sur `gabarits-item/m-01`, la coupe occupe tout l'écran avant le titre du métier. La réduire à
    environ 45 % de la hauteur en mobile, ou mettre le titre avant elle.

## Verdict : **A_REVISER**

Trois raisons : la note pondérée du critique (7,1) est sous le seuil de 8, il reste une F1 (LCP mobile de 4,3 s sur les
fiches) et le gabarit n'est que « proche » de l'étalon. Le concept est déjà au niveau ; ce sont l'exécution des pages
secondaires (Entreprise, fiches, devis), les chapitres mobiles et le poids des photos qui retiennent la note.
