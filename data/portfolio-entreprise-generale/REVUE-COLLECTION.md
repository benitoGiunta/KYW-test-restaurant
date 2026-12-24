# Revue de la collection `entreprise-generale` (15 gabarits)

Date : 22/12/2026. Rôle : `agents/portfolio-creation/roles/09-revue-collection.md`. Client de référence : Entreprise
Depasse (Malonne). Entrées : `gabarits/entreprise-generale-d01…d15/` (`apercu.png`, `JURY-3.md`, captures
`.shots-entreprise-generale-<id>-jury3/`, toutes prises après `REVISION-2`), `directions.json`, `fiche-metier.json`,
`client/donnees.json`, `client/site-actuel/`, `taxonomie.md`.

Planches, regardées avant toute lecture (dossier `data/portfolio-entreprise-generale/revue-collection/`) :

| Planche | Contenu |
|---|---|
| `p-desktop.jpg` | 15 heros bureau `home/d-01-hero.png` en vignettes de 320 px, 5 colonnes (test de la capture, règle 5) |
| `p-apercu.jpg` | 15 `apercu.png`, ce que montre la galerie |
| `p-mobile.jpg` | 15 heros mobiles `home/m-01-hero.png` (390 px) |
| `p-signature.jpg` | 15 frames signature (d01 `d-04`, d02 `d-07`, d03 `d-02`, d04 `d-03`, d05 `d-04`, d06 `pages/d-bon-fin`, d07 `d-03`, d08 `d-03`, d09 `extra/sig-garage-d`, d10 `d-02`, d11 `d-03`, d12 `jury/sig-4`, d13 `d-02`, d14 `d-03`, d15 `d-03`) |

Scripts : `revue-collection/planches.py` (PIL) et `revue-collection/honnete.py` (contrôle des mentions et des données
d'exemple sur les HTML de `dist/gabarits/`).

## 1. Ce que montre la galerie

Vue d'ensemble : la collection est variée. Elle a quatre ouvertures sombres (d01 coupe au trait sur brun noir, d03
cartouche noir et orange, d07 façade plein cadre, d08 vert sapin) et onze claires. On y trouve trois ouvertures « outil »
(d06 formulaire, d09 maquette isométrique, d12 coupe à cocher), deux ouvertures typographiques monumentales (d03 nom
et numéro, d14 « CINQ RÈGLES »), une liste (d04), une mosaïque (d13), un document (d11) et une revue (d15). À 320 px,
on reconnaît onze gabarits sur quinze du premier coup d'œil. Les quatre autres se confondent par paires ou par la photo.

## 2. Diversité vue (et non déclarée)

| Paire ou groupe | Ce qui se confond | Preuve | Qui bouge, quoi changer |
|---|---|---|---|
| **d10 ↔ d15** | Fond crème ou os, grand titre léger à gauche, à droite la même maison en brique à grande baie cintrée (`neuf-01`), même rapport texte/image (environ 40/60). Les codes déclarés diffèrent (d10 P8·T4·S5, d15 P2·T2·S2), mais la palette perçue est la même (crème). | `p-desktop.jpg` et `p-apercu.jpg` (cases d10, d15) ; `p-mobile.jpg` (même façade en premier écran) ; `dist/gabarits/…-d15…/index.html` ouvre sur `photos/neuf-01-une.webp`. | **d15 bouge.** d10 a besoin de cette paire avant/après, qui est la sienne. d15 change sa photo « à la une » et passe d'une ouverture texte/photo à une couverture de revue. |
| **d07 ↔ d10 ↔ d15** (et d13) | Trois premiers écrans sur quinze montrent la même façade `neuf-01` : en plein cadre (d07), en « après » (d10) et en « à la une » (d15). On la retrouve aussi dans la mosaïque d'ouverture de d13. | `p-desktop.jpg`, `p-mobile.jpg` ; première image de `index.html` : d07 `photos/plein/neuf-01-960.webp`, d10 `neuf-01-s.webp`, d15 `neuf-01-une.webp`. | **d07 bouge** : ouvrir sur l'entrée « Pierre bleue » (`exterieur-05` ou `exterieur-03`, 1920×1200), ce qui sert aussi le concept « pierre du pays ». d15 : voir la ligne d10 ↔ d15. |
| **d10 ↔ d11** | Même photo `neuf-04` (coffrage et armature de la grande arche) dans le premier écran. | `p-mobile.jpg` (d10, d11) ; d11 `index.html` ouvre sur `photos/neuf-04.webp`. | **d11 bouge** : ouvrir sur un autre chantier (`neuf-05` maison en construction avec échafaudage, `neuf-06` ou `exterieur-07`) et garder `neuf-04` plus bas dans le carnet. |
| **d12 ↔ d01 (et d09)** | Même schéma d'ouverture et de signature : un dessin au trait (coupe) occupe la moitié gauche, le texte et les contrôles sont à droite. À 320 px, les frames signature d01 `d-04` (coupe de mur colorée sur crème, « 1,5 cm Enduit ») et d12 `sig-4` (coupe de maison rouge sur rose pâle, cases à droite) sont jumelles. d09 suit le même partage (maison isométrique à gauche, colonne de boutons à droite). d12 déclare P7 (monochrome saturé) mais se perçoit P2 (rose pâle et trait fin). | `p-signature.jpg` (d01, d12), `p-desktop.jpg` (d01, d09, d12). | **d12 bouge** (7,45 contre 7,6 pour d01, et la coupe est le concept de d01) : rendre le P7 visible par un aplat saturé, centrer la coupe sur toute la largeur et poser les postes sur le dessin, sans colonne de cases à droite. |
| d03 ↔ d14 | Le numéro 0479 25 26 16 en très grand corps dans les deux heros. | `p-desktop.jpg` | Aucune action : les palettes (noir contre blanc) et les structures (cartouche contre affiche) les séparent nettement en vignette. |
| d03 ↔ d04 | Même photo d'annexe grise bardée de bois dans le premier écran. | `p-desktop.jpg` | Aucune action : chez d03, c'est une petite case de la grille, et chez d04 une image de survol. |

Règle 2 de la taxonomie, en palettes perçues : 11 ouvertures claires et 4 sombres (d01, d03, d07, d08). Le minimum de
4 est atteint, sans marge. d02 (P4) n'est sombre qu'en pied de page.

## 3. Niveau homogène

Notes pondérées du critique au `JURY-3` (dernière passe, `passes_max` 3, auto-notation marquée self) :

| Rang | Gabarit | Note | Étalon | F1 restants | Segment, gamme, parcours |
|---|---|---|---|---|---|
| 1 | d08 pièce par pièce | 7,65 | proche | 0 | réno, extension, énergie · G2 · V2 |
| 1 | d15 maison par maison | 7,65 | proche | 0 | patrimoine, neuf, réno · G1 · V5 |
| 3 | d01 coupe de mur | 7,6 | proche | 0 | neuf, extension, réno · G2 · V2 |
| 3 | d03 nom du patron | 7,6 | proche | 0 | tous travaux, réno, extension · G3 · V3 |
| 5 | d09 agrandir à la main | 7,55 | proche | 0 | extension, tous travaux, clé sur porte · G2 · V2 |
| 6 | d02 questions franches | 7,45 | proche | 0 | extension, clé, énergie, réno · G3 · V2 |
| 6 | d12 maison thermique | 7,45 | proche | 0 | énergie, réno · G2 · V2 |
| 8 | d06 projet en quatre questions | 7,3 | proche | 1 (design des pages intérieures) | extension, énergie, clé, réno · G2 · V2 |
| 8 | d14 règles de chantier | 7,3 | proche | 0 | tous travaux, réno, neuf · G3 · V3 |
| 10 | d11 carnet de chantier | 7,25 | proche | 1 (« Transformations » déborde) | tous travaux, réno, extension · G3 · V5 |
| 11 | d04 registre des chantiers | 7,2 | proche | 0 | neuf, patrimoine, réno, extension · G1 · V5 |
| 11 | d07 pierre du pays | 7,2 | proche | 0 | patrimoine, réno · G1 · V1 |
| 13 | d05 parcelle aux clés | 7,1 | proche | 1 (accueil et « Les étapes » en doublon) | clé, neuf, extension · G3 · V1 |
| 13 | d13 appareil de briques | 7,1 | proche | 1 (mur sans point focal) | neuf, patrimoine, réno · G2 · V5 |
| 15 | d10 deux états | 6,85 | proche | 2 (image `-m` absente, débordement de 58 px) | réno, extension, patrimoine · G2 · V5 |

La médiane est de 7,3. Aucun gabarit n'est à plus d'un point sous la médiane (le plus bas, d10, est à 0,45), et aucun
n'est `en_dessous` de son étalon : le niveau est homogène. Il est aussi **homogène sous le seuil** : aucun gabarit
n'atteint `seuil_jury` 8 après trois passes, et l'écart total est de 0,8 point. Les jurys disent tous la même chose : le
Design reste à 7 ou 7,5 parce que les pages intérieures retombent au niveau du socle (voir les défauts communs).

## 4. Couverture

Pour cette revue, un gabarit est « réussi » s'il a une note ≥ 7,5 (`seuil_reference`), un étalon `proche` et aucun F0
ni F1 restant. Aucun gabarit n'atteint 8. Sont réussis : d01, d03, d08, d09, d15.

| Élément de la fiche | Gabarits qui le portent | Réussis | État |
|---|---|---|---|
| V2 devis (essentiel), parcours principal | d01, d02, d06, d08, d09, d12 | d01, d08, d09 | OK |
| **V5 réalisations (essentiel)**, parcours principal | d04, d10, d11, d13, d15 | **d15 seul** | **Manque 1** |
| reno-globale | 13 gabarits | d01, d03, d08, d15 | OK |
| extension | 10 | d01, d03, d08, d09 | OK |
| neuf-sur-plan | 6 | d01, d15 | OK (juste) |
| artisan-tous-travaux | d03, d09, d11, d14 | d03, d09 | OK (juste) |
| **cle-sur-porte** | d02, d05, d06, d09 | d09 seul | **Manque 1** |
| **patrimoine-haut-de-gamme** | d04, d07, d10, d13, d15 | d15 seul | **Manque 1** |
| **renov-energetique** | d02, d06, d08, d12 | d08 seul | **Manque 1** |
| **G1** | d04, d07, d15 | d15 seul | **Manque 1** |
| G2 | 7 | d01, d08, d09 | OK |
| **G3** | d02, d03, d05, d11, d14 | d03 seul | **Manque 1** |

Les cibles du § 7 ont été choisies pour combler ces manques : V5 (d10, d11, d13, d15), patrimoine (d07, d10, d13, d15),
G1 (d07, d15), G3 (d05, d11), énergie (d12), clé sur porte (d05).

## 5. Honnêteté (échantillon de 3 gabarits)

`revue-collection/honnete.py` a parcouru tous les HTML de `dist/gabarits/<id>/`.

| Gabarit | Pages | noindex | Mention « Maquette KYW, certaines données sont illustratives » | Pied `kyw-signature` | Données |
|---|---|---|---|---|---|
| d03 nom du patron | 13 | 13 | 13 | 13 | BCE, TVA, adresse, horaires, « 25 ans », « créée en 2010 », devis gratuit, TVA 6 % : tout figure dans `donnees.json`. La méthode est marquée « exemple ». |
| d06 projet en quatre questions | 7 | 7 | 7 | 7 | Commune, année, surface et durée des fiches (« Floreffe, 2021, 35 m², 3 mois ») sont inventées, mais chaque fiche porte « Titre, texte et données d'exemple » et l'en-tête de page le dit. Les durées de méthode portent « (durée d'exemple) ». |
| d14 règles de chantier | 5 | 5 | 5 | 5 | Les cinq règles viennent de `donnees.json` (`engagements`), et TVA 6 % est marqué « exemple ». Aucun chiffre inventé. |

Aucun fait inventé non marqué dans l'échantillon. Une erreur vient de la donnée elle-même : « Transparence du devis à la
fin de chantier » (`donnees.json` → `engagements`) tronque la phrase du client, qui est sur `site-actuel/page.html` :
« La transparence – Des échanges clairs, du devis à la fin de chantier. ». Ainsi tronquée, la phrase dit le contraire
(un devis rendu à la fin du chantier). Elle est publiée dans 13 gabarits sur 15 (tous sauf d12 et d15), voir les
défauts communs.

## 6. Galerie

**La galerie ne présente pas la collection.** `dist/gabarits/index.html` (généré à 16:59, avant les gabarits) ne
contient aucun des 15 gabarits `entreprise-generale` (`grep -c entreprise-generale` = 0). `scripts/galerie.mjs` ne lit
que `data/portfolio/directions.json` (la collection restaurants), et son texte d'intro parle de restaurants et des Potes
au Feu. `dist/index.html` annonce « 15 publiés sur 15 » (le 15 est écrit en dur dans `scripts/index.mjs`, ligne 82) et
ne liste que les gabarits restaurants. **À faire en clôture :**
- `galerie.mjs` doit lire chaque `data/portfolio-<slug>/directions.json` et produire une section ou une page par métier
  (`dist/gabarits/entreprise-generale/` ou une section titrée). Chaque carte montre `apercu.png`, le nom, le pitch, les
  segments (libellés de la fiche), la gamme et le parcours principal (V2 « devis », V5 « réalisations », etc.) ;
- le texte d'intro est réécrit par métier, et `index.mjs` compte les directions au lieu d'écrire 15 en dur ;
- `pnpm index` est relancé, puis on contrôle que les 15 cartes `entreprise-generale` sont présentes.

## 7. Corrections par gabarit visé (7 sur 15)

Niveaux : F0 bloquant, F1 à corriger avant de livrer, F2 qui pèse sur la note, F3 finition. Les captures citées sont
dans `.shots-entreprise-generale-<id>-jury3/`.

### d15-maison-par-maison (7,65 ; seul V5, G1 et patrimoine réussi : à garder au niveau)
1. **F1 · design** : l'ouverture se confond avec d10 et reprend la façade de d07 et d10. Il faut (a) changer la maison
   « à la une » pour une maison qui n'ouvre aucun autre gabarit et qui reste nette en grand : `neuf-07` (façade en brique,
   baies en retrait, 1600×1200) ou `exterieur-08` (volume neuf en brique claire, 2000×1125), et renuméroter le « N° »
   mis en une sur l'accueil et sur `/numeros/` ; (b) remplacer le partage titre/texte à gauche et photo à droite par une
   couverture de revue : titre de tête « Maison par maison » sur toute la largeur, une photo verticale 4:5 centrée sur
   au moins 50 % de la largeur, le sommaire dans une colonne étroite à gauche, le numéro, la date et l'appel dans une
   colonne étroite à droite. Preuve : `p-desktop.jpg` et `p-apercu.jpg` (d10 et d15 côte à côte), `p-mobile.jpg`.
2. **F2 · design** : rangée « Tous les numéros » (`home/d-06-scroll`) : c'est la rangée V5 et c'est la plus petite de la
   page (7 couvertures de 151 px, hauteurs 122, 104 et 107 px). Passer à 4 par rangée sur 2 lignes, avec un
   `aspect-ratio` commun de 4:5 et une étiquette sur une seule ligne (JURY-3, points 1 et 2).
3. **F2 · design** : page `contact` : le téléphone en serif display collé sous « Parler de votre maison » se lit comme
   une troisième ligne de titre. Le séparer par un filet, l'étiquette « Téléphone » et un corps plus petit (JURY-3, point 4).

### d12-maison-thermique (7,45 ; V2, rénovation énergétique)
1. **F1 · design** : l'ouverture et la signature sont jumelles de d01 (coupe au trait à gauche, texte à droite :
   `p-signature.jpg` d01 `d-04` / d12 `sig-4`) et reprennent le partage de d09 (objet à gauche, colonne de choix à
   droite). Il faut rendre visible le P7 déclaré par un aplat d'une seule teinte saturée (terre cuite ou rouge brique,
   plein écran) avec la coupe en trait clair, centrer la coupe en grand sur toute la largeur et poser les 4 postes
   (toiture plate, murs et bardage, sols, combles) en pastilles cliquables sur le dessin, chacune à son endroit, avec
   le compte et le bouton devis en pied. On supprime la colonne de cases à droite. La question tient sur une ligne
   au-dessus. Contrôle : à 320 px, d01, d09 et d12 se distinguent sans lire le texte.
2. **F2 · creativite** : avec 4 postes cochés, les quatre rectangles rouges se superposent aux jonctions
   (`jury/sig-4.png`) : fusionner les contours en une seule enveloppe tracée (JURY-3, point 2).
3. **F2 · design** : pages intérieures. Sur TVA et démarches, la colonne droite flotte (`jury/d-tva-et-demarches.png`),
   et les sept fiches de Réalisations suivent le même gabarit sur 7 000 px (`d-real-a`, `d-real-b`) : varier le rythme
   (une fiche large toutes les trois, coupe agrandie sur l'une) et caler la colonne droite (JURY-3, points 1 et 3).

### d07-pierre-du-pays (7,2 ; V1, G1, patrimoine)
1. **F1 · design** : le premier écran montre la même façade `neuf-01` que d15 (à la une) et d10 (état « après ») :
   la même maison ouvre trois gabarits sur quinze (`p-desktop.jpg`, `p-mobile.jpg`). Ouvrir sur l'entrée
   « Pierre bleue » avec `exterieur-05` (pavage en pierre bleue devant une façade) ou `exterieur-03` (perron et marches),
   en 1920×1200. Garder `neuf-01` pour l'entrée Brique, au choix du visiteur. Reprendre l'alt et la légende d'après le
   `sujet` de `photos/index.json`.
2. **F2 · design** : les façades sont molles en 1440 (`d-01-hero.png`, `d07j3-d-home-bois.png`) : servir la variante la
   plus large au plein cadre bureau (`srcset` ou `sizes` à 100vw). Dans le h1, les jambages de « juge au détail. »
   percutent le chapeau (`d07j3-h1crop.png`) : interligne ou marge à reprendre (JURY-3, points 1 et 4).
3. **F2 · contenu** : les fiches de réalisation n'ont ni commune, ni année, ni contrainte résolue
   (`d07j3-d-fiche2.png`) : ajouter une ligne de faits marquée « données d'exemple », comme d06 (JURY-3, point 3).

### d10-deux-etats (6,85 ; dernier ; V5, patrimoine)
1. **F1 · technique** : `photos/transformation-02-cadre-m.webp` est cité dans le `srcset` de `services/` mais manque dans
   `dist/`. En 390 px DPR 1, le cadre « Isolation de façade » n'affiche que son alt (`extra/m-services-renov.png`).
   Générer la variante `-m` (640w), puis lister toutes les photos citées par les HTML et tester leur présence.
2. **F1 · usabilite** : `services/` déborde de 58 px en 390 px (`scrollWidth` 448, cadre du diptyque de 432 px).
   Donner `min-width: 0` et `max-width: 100%` aux cadres, puis mesurer `scrollWidth` à 390 sur les 13 pages.
3. **F2 · design** : dans l'état basculé (`home/d-02-scroll.png`), le cadre étroit finit 10 px plus haut que le large et
   sa légende passe sur deux lignes. Caler les deux cadres sur le même bas et les légendes sur une même ligne de base.
4. **F2 · design** : pages intérieures. Entreprise et Services d'accueil reprennent la liste titre à gauche / filets à
   droite (`home/d-06-scroll.png`), et la colonne gauche de `devis/` reste vide sur environ 900 px
   (`extra/d-devis-full.png`). Mettre un diptyque d'état en tête de la page Entreprise, et le téléphone, l'adresse et
   les horaires dans la colonne vide du devis (JURY-3, points 4 et 6).
5. **F2 · contenu** : les fiches (`extra/d-fiche-maison-full.png`) n'ont aucune ligne de faits. Ajouter le type et la
   ligne « commune, année : données d'exemple », marquée (JURY-3, point 5).

### d11-carnet-de-chantier (7,25 ; V5, G3)
1. **F1 · technique** : le mot « Transformations » en mono display déborde : h1 de `/albums/transformations/`
   (1559 px à 1440, 435 à 390), et h2 de l'accueil à 360. Régler la taille sur le mot le plus long
   (`font-size: min(var(--t-xl), 8vw)` ou une taille ≤ colonne / 9ch), puis mesurer `scrollWidth` des 11 pages à 1440,
   1024, 390 et 360 (JURY-3, point 1).
2. **F2 · design** : l'ouverture montre la photo `neuf-04` (coffrage de la grande arche), qui est aussi l'« avant » de
   d10 (`p-mobile.jpg`). Ouvrir sur `neuf-05` (maison en construction avec échafaudage) ou `neuf-06` (pignons et
   échafaudage) et garder `neuf-04` plus bas, comme planche du carnet.
3. **F2 · usabilite** : au téléphone, chaque page intérieure s'ouvre sur le téléphone, les horaires et « Planches »
   avant le titre (`pages/m-patron-top`, `m-devis-top`). Passer ce bloc sous le h1 en dessous de 900 px (JURY-3,
   point 2).
4. **F2 · technique** : la page la plus lourde fait 2,5 Mo et la planche 30 reste à moitié peinte en 4G lente
   (`home/m-03-scroll`). Servir une variante 640w (`srcset`/`sizes`) et `loading="lazy"` hors du premier écran (JURY-3,
   point 4).

### d13-appareil-de-briques (7,1 ; V5, patrimoine)
1. **F1 · design** : le mur n'a qu'une seule hauteur de brique et aucun point focal (`home/d-01`, `d-02`,
   `d-matieres`, `d-entreprise`). Introduire 1 ou 2 « briques maîtresses » par page, en double hauteur ou en rangée
   entière, qui portent la grande typographie (titre de page à 120 px et plus, « 25 ans », le numéro de téléphone) ou
   une photo forte. Garder le décalage d'une demi-longueur (JURY-3, point 1).
2. **F2 · design** : les briques de remplissage à opacité réduite se lisent comme des images non chargées
   (`home/m-02`, `d-matieres`). Les remplacer par des aplats couleur mortier à pleine opacité (JURY-3, point 2).
3. **F2 · contenu** : la page Matières répète la même carte « Construction neuve et gros œuvre » sous les 4 matières.
   Écrire pour chaque matière ce qu'on y fait (brique : parement, arche coffrée ; pierre bleue : marches, dallage) et
   lier vers les réalisations filtrées. Sur la page Entreprise, donner à chaque engagement la phrase du client (voir les
   défauts communs) au lieu d'un titre seul (JURY-3, points 4 et 5).

### d05-parcelle-aux-cles (7,1 ; V1, clé sur porte, G3)
1. **F1 · usabilite** : l'accueil et `/les-etapes/` montrent le même hero, le même sommaire et les mêmes six étapes
   (`home/d-01`, `d-91-after-nav`). Le clic sur « Les étapes » ne mène à rien de neuf. Faire de l'accueil une page
   courte : une phrase de métier (construction, rénovation, extension), 3 étapes en aperçu avec un lien, 3
   réalisations, les services en une ligne, la zone et le rendez-vous. Le récit complet reste sur `/les-etapes/`
   (JURY-3, point 1).
2. **F2 · design** : l'ouverture agrandit `neuf-03` à 860 px et la photo est floue (joints et porte baveux). Réserver le
   grand format à une photo nette (1920×1200 : `exterieur-08` ou `annexe-02`, que n'ouvre aucun autre gabarit) et
   passer les photos faibles en vignette de 410 px ou moins (JURY-3, point 3).
3. **F2 · design** : les pages intérieures sont sous-dimensionnées. Les titres de fiche de Réalisations sont petits, les
   descriptions font environ 13 px, et les listes de Services environ 12 px. Monter les titres au niveau des titres
   d'étape de l'accueil et le texte à 16 px (JURY-3, point 5).

## 8. Gabarits non visés (pour mémoire)

- d06 (7,3) garde un F1 : ses pages L'entreprise, TVA et Contact sont des listes à filets en deux colonnes (JURY-3,
  point 1). Il n'est pas visé faute de place (moitié au plus de la collection), mais c'est le premier à reprendre si une
  passe suit. Son F2 « Transparence » est traité par le défaut commun n° 2.
- d04 (7,2, 0 F1) est le plus proche d'une deuxième réussite V5 après d15 : aucun F1, et un jury qui l'estime à environ
  8,3.
- d01, d02, d03, d08, d09, d14 : rien à changer pour la collection.

## 9. Défauts communs (socle ou méthode en cause)

1. **Même photo d'ouverture (méthode).** `neuf-01` (façade à grande baie cintrée) ouvre d07, d10 et d15 et figure dans
   la mosaïque d'ouverture de d13. `neuf-04` ouvre d10 et d11. Chaque agent gabarit choisit seul la « meilleure » photo
   du client, et personne ne répartit les photos. Règle à ajouter au rôle 04-directions : un champ
   `photo_ouverture` par direction, distinct pour les 15 directions (pas plus de 2 ouvertures par photo, et seulement
   quand le concept l'exige, comme la paire de d10), contrôlé par la critique des directions et par le jury.
2. **Donnée client tronquée (méthode, rôle 01-client-reference).** `donnees.json` → `engagements` ne garde que des
   titres, dont un faux : « Transparence du devis à la fin de chantier ». Le site du client dit « La transparence – Des
   échanges clairs, du devis à la fin de chantier. ». Il donne aussi une phrase de preuve pour chaque engagement :
   « La qualité du travail – Des finitions soignées et durables. », « L'écoute – Comprendre vos besoins pour mieux les
   réaliser. », « La présence sur le terrain – Un suivi constant et rigoureux. », « La passion du métier – Car
   construire, c'est plus qu'un travail, c'est une vocation. ». Le contresens est publié dans 13 gabarits (tous sauf
   d12 et d15). À faire : corriger `donnees.json` en `{titre, texte}`, puis remplacer la phrase dans les 13 gabarits
   (au minimum dans les 7 gabarits visés en révision finale ; les autres en clôture, par un `grep` ciblé).
3. **Pages intérieures au niveau du socle (socle `_socle-entreprise-generale`).** La plupart des jurys tiennent le
   Design à 7 ou 7,5 pour la même raison : l'accueil porte la signature, les pages intérieures retombent en listes
   titre à gauche / filets à droite ou en titre court suivi de vide (d05, d06, d10, d12, d14 ; d13 et d15 en partie). Le
   socle fournit une page intérieure générique, et le rôle 06-gabarit ne demande pas que la signature descende dans
   chaque page. Règle à ajouter : chaque page intérieure reprend un élément de la signature en tête. Le jury capture et
   note au moins 3 pages intérieures.
4. **Images sans variante mobile (socle).** Les photos de 1600 à 1920 px sont servies sans `srcset` 640/960, ou avec une
   variante citée mais absente : pages de 2,1 à 2,7 Mo, photos à moitié peintes en 4G lente, image cassée (d05, d06,
   d10, d11, d13). Le socle devrait fournir un composant image unique (variantes 640, 960 et 1440 générées par sharp,
   `sizes`, `loading="lazy"` hors du premier écran) et un contrôle de build : toute photo citée existe dans `dist/`.
5. **Débordement horizontal en 390 et 360 px** sur des titres display ou des diptyques (d10, d11). Le contrôle
   `scrollWidth` doit porter sur toutes les pages, pas seulement sur l'accueil (règle à ajouter au rôle captures).
6. **Galerie non régénérée (clôture).** `scripts/galerie.mjs` ne connaît qu'une collection. Les 15 gabarits ne sont pas
   présentés, ni avec leur pitch, ni avec leurs segments, ni avec leur parcours (§ 6).
7. **Seuil jamais atteint après trois passes.** Les 15 gabarits restent entre 6,85 et 7,65 (auto-notation self, barème
   strict). Le seuil de 8 n'a pas été atteint par la révision ciblée. Les points 3 et 4 (socle) pèsent plus que les
   corrections gabarit par gabarit.

## 10. Verdict de collection : **A_REVISER**

Ce qui fonde le verdict :
- deux groupes se confondent en vignette (d10 et d15 ; d01, d09 et d12) ;
- une photo ouvre trois gabarits ;
- le parcours essentiel V5, les gammes G1 et G3 et trois segments n'ont qu'un gabarit réussi chacun ;
- une donnée client fausse est publiée dans 13 gabarits ;
- la galerie ne présente pas la collection.

Le niveau, lui, est homogène (médiane 7,3, aucun gabarit en dessous de son étalon), et l'honnêteté de l'échantillon est
bonne. Il faut réviser 7 gabarits : d15, d12, d07, d10, d11, d13, d05. Le défaut commun n° 2 s'applique à tous, et la
galerie revient à la clôture. Au contrôle final, refaire `p-desktop.jpg` et `p-mobile.jpg` (`revue-collection/planches.py`)
et vérifier que d15, d07 et d11 n'ouvrent plus sur `neuf-01` ou `neuf-04`, et que d12 se distingue de d01 et de d09 à
320 px.

## Contrôle final (22/12/2026)

Base : aperçus des 7 gabarits révisés recapturés depuis `dist/` (port 4590, 0 erreur console), `dist/gabarits/` identique
au `dist/` de chaque gabarit. Planches dans `revue-collection/` : `controle-desktop.jpg` (15 heros 1440, tirés des
`apercu.png`), `controle-mobile.jpg` (15 premiers écrans 390 ; les 8 non révisés viennent des captures du jury 3),
`controle-320.jpg` (d01, d09, d12).

### Vérifié

| Point signalé | État | Preuve |
|---|---|---|
| d10 ↔ d15 | **résolu** | d15 est une couverture de revue (titre pleine largeur, photo centrée, sommaire), ouvre sur `neuf-07`. d10 garde son titre à gauche et sa paire avant/après. Restent communs le fond crème et la brique : les structures suffisent à les séparer en vignette. |
| d07 ↔ d10 ↔ d15 (et d13), `neuf-01` | **résolu au premier écran** | d07 ouvre sur `exterieur-03`, d15 sur `neuf-07`, d13 ne cite plus `neuf-01`. Seul d10 la montre à l'ouverture. d06 la cite comme première image de son HTML, hors de son premier écran. |
| d10 ↔ d11, `neuf-04` | **résolu** | d11 ouvre sur `neuf-05`. d14 cite `neuf-04` en première image de son HTML, hors de son premier écran. |
| d12 ↔ d01 (et d09) | **résolu** | Aplat rouge plein écran, coupe centrée, pastilles : distinct à 1440, 390 et 320 sans lire le texte (`controle-320.jpg`). |
| d03 ↔ d14, d03 ↔ d04 | inchangés (aucune action demandée) | `controle-desktop.jpg` |
| Nouvelle paire créée par la révision | aucune vue | `controle-desktop.jpg`, `controle-mobile.jpg` |
| F1 de la revue sur d05, d07, d10, d11, d13, d15 | **corrigés** | Tableaux « fait » des `REVISION-collection.md`, confirmés par les `JURY-final.md` (0 F0, 0 F1 pour ces six gabarits ; non remesuré ici). |

### Restant

1. **d12, F1 usabilité (ouvert, reproduit ici)** : à 1440 × 900, 8 s après chargement, clic sur « Demander un devis » au
   pied de l'ouverture : URL `#devis`, `scrollY` 0, section devis toujours à 5026 px (`.logs/ctl-verif.log`).
2. **d12, F1 design (ouvert selon `JURY-final.md`, non remesuré)** : libellé du bouton invisible à 4 postes cochés. Le
   `dist/` est antérieur au jury final et les sources n'ont pas changé depuis le build.
3. **Défaut commun 2** : « Transparence du devis à la fin de chantier » reste dans le `dist/` de 8 gabarits (d01, d02,
   d03, d04, d06, d08, d09, d14 ; visible dans le premier écran de d14) et dans `client/donnees.json` ligne 479.
4. **Galerie** (défaut commun 6) : `dist/gabarits/index.html` ne contient aucune mention d'`entreprise-generale`. À faire
   à la clôture ; les nouveaux `apercu.png` y seront alors copiés.
5. **Seuil** : les 7 `JURY-final.md` concluent tous « A_REVISER » (note sous 8, étalon `proche`).
6. **Défaut commun 3** (signature dans les pages intérieures) : traité seulement en partie (non traité sur d07 et d15).

**Conclusion** : les paires trop proches signalées sont résolues. La collection n'est pas prête à clore tant que les deux
F1 de d12 et la phrase fausse des 8 gabarits ne sont pas corrigés.
