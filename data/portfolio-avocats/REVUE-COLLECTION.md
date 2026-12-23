# Revue de la collection `avocats` (15 gabarits)

Date : 23/12/2026. Rôle : `agents/portfolio-creation/roles/09-revue-collection.md`. Client de référence : HEGER
Association d'avocats (Namur). Entrées : `gabarits/avocats-d01…d15/` (`apercu.png`, dernier `JURY-*.md`, captures
`.shots-avocats-<id>-jury<n>/` de la dernière passe), `directions.json`, `fiche-metier.json`, `client/donnees.json`,
`client/dossier.md`, `taxonomie.md`. Les captures de chaque dernière passe ont été prises après le dernier build
(mtime `home/d-01-hero.png` ≥ mtime `dist/gabarits/avocats-<id>/index.html` pour les 15).

Planches, regardées avant toute lecture (dossier `data/portfolio-avocats/revue-collection/`, script `planches.py`) :

| Planche | Contenu |
|---|---|
| `p-desktop.jpg` | 15 heros bureau `home/d-01-hero.png` en vignettes de 320 px, 5 colonnes (test de la capture, règle 5) |
| `p-apercu.jpg` | 15 `apercu.png`, ce que montre la galerie |
| `p-mobile.jpg` | 15 heros mobiles `home/m-01-hero.png` (390 px) |
| `p-scroll-a/b/c.jpg` | frames `d-02` à `d-05` de chaque accueil (signature en mouvement) |
| `p-mobile-clairs.jpg` | gros plan des heros mobiles clairs à titre serif (d05, d06, d08, d14) et de d04 |

Contrôle d'honnêteté : `revue-collection/honnete.py` (mentions de marque par page, extraits de chiffres et de promesses).

## 1. Ce que montre la galerie

La collection est franchement variée. Quatre ouvertures sombres (d01 tiroir de fardes en 3D, d10 cadre noir et panneau
menthe au trait, d11 panneau à LED jaune, d08 moitié basse noire), trois aplats saturés (d04 garance, d07 paille,
d13 lime), une scission bicolore (d09 blanc et pétrole) et sept ouvertures claires. Les structures d'ouverture sont
toutes différentes : tiroir (d01), phrase géante et portrait en arche (d02), calculateur de barème en disques (d03),
slogan monumental (d04), carte des juridictions (d05), dossier annoté (d06), roue de situations (d07), question sur
la ligne d'encre (d08), deux portes (d09), panneaux empilés (d10), panneau de roulage (d11), table du rendez-vous (d12),
lamelle numérotée (d13), fil à deux voies (d14), nom en pavés (d15). À 320 px, les 15 se reconnaissent du premier coup
d'œil ; aucune paire ne se confond au point d'être une seule direction (règle 5 tenue). La répartition des photos
d'ouverture a marché : les trois portraits partagés (Bayet d02/d10, de Fauconval d03/d11, Laloux d07/d12) ne
dominent qu'un seul des deux heros de chaque paire.

## 2. Diversité vue (et non déclarée)

| Paire ou groupe | Ce qui se rapproche | Preuve | Qui bouge, quoi changer |
|---|---|---|---|
| **d02 ↔ d07 ↔ d13** | Trois ouvertures « jaunes » en vignette : kraft ocre (d02), paille (d07), lime (d13). d07 déclare P6 (aplats multicolores : ciel `#9CC9E8`, paille `#F3D46B`, menthe `#9FD8B5`) mais on ne voit que la paille et du blanc, au hero comme dans toutes les frames. | `p-desktop.jpg`, `p-scroll-b.jpg` (d07 d-02 à d-05), `directions.json` d07 `art_direction.palette`. | **d07 bouge** : rendre P6 visible, un aplat par situation de la roue (ciel, paille, menthe en rotation), le fond du hero change quand on tourne la roue et les sections suivantes reprennent l'aplat choisi. |
| **d15 (seul)** | Le nom n'est pas lisible en vignette : à 1440 il tient sur deux rangs (HEG / ER), les cases hors lettres sont vides, la mosaïque se lit comme des pavés noirs au hasard. Sur mobile, HEGER se lit (une rangée). La signature « Nom en mémos » disparaît de la galerie. | `p-desktop.jpg`, `p-apercu.jpg`, `home/d-01-hero.png` ; cahier : « tuile de la mosaïque (hors lettres) = `#DCDCD6` » non appliquée ; JURY-3 l. 43 « se lisent moins vite ». | **d15** : 5 lettres sur une rangée dès 1200 px et cases hors lettres en tuile `#DCDCD6`. |
| d08 ↔ d14 | Même type d'ouverture : question serif T1 (« Comment se constituer partie civile ? » / « Comment divorcer ? ») et un trait de couleur. | `p-desktop.jpg`, `p-mobile-clairs.jpg` | Aucune action de diversité : la moitié noire de d08 et la fourche verte de d14 les séparent en vignette. Le défaut de d08 est ailleurs (premier écran mobile à moitié vide, voir § 7). |
| d06 ↔ d14 ↔ d05 (mobile) | Fond clair, titre serif sur deux ou trois lignes en haut à gauche. | `p-mobile-clairs.jpg` | Aucune action : accents distincts (prix entouré bleu, barres vertes, carte à tampons). |
| d01 ↔ d10 ↔ d11 | Trois heros sombres. | `p-desktop.jpg` | Aucune action : tiroir 3D, panneau menthe au trait, matrice LED. |

Règle 2 en palettes perçues : 7 ouvertures claires (d02, d03, d05, d06, d12, d14, d15), 4 sombres (d01, d08, d10, d11).
Le minimum de 4 sombres est atteint sans marge, et d10 n'est sombre que par son cadre (le panneau menthe occupe environ
70 % du hero). Ne pas éclaircir d01, d08, d10 ni d11 en révision.

## 3. Niveau homogène

Notes strictes du critique au dernier jury (auto-notation marquée self) ; tous les verdicts sont `ACCEPTE`, tous les
étalons `proche`.

| Rang | Gabarit | Note | Jury | Segments · gamme · parcours |
|---|---|---|---|---|
| 1 | d11 Panneau de roulage | 7,65 | JURY-2 | pénal-roulage, dommage · G2 · V3 |
| 2 | d15 Nom en mémos | 7,5 | JURY-3 | PME, public, patrimoine · G1 · V5 |
| 3 | d01 Fardes tirées | 7,44 | JURY-3 | proximité, patrimoine, famille · G2 · V2 |
| 4 | d14 Le fil à deux voies | 7,35 | JURY-2 | famille, dommage, patrimoine · G2 · V1 |
| 5 | d03 Barème en disques | 7,3 | JURY-2 | PME, patrimoine, dommage · G1 · V2 |
| 6 | d06 Le dossier annoté | 7,24 | JURY-2 | PME, patrimoine, public · G1 · V2 |
| 7 | d05 Douze juridictions | 7,21 | JURY-2 | pénal, patrimoine, proximité · G2 · V1 |
| 8 | d04 Prenons le temps | 7,2 | JURY-1 | PME, public, patrimoine · G1 · V2 |
| 8 | d07 Roue des situations | 7,2 | JURY-2 | proximité, famille, pénal · G3 · V1 |
| 8 | d12 Table du premier rendez-vous | 7,2 | JURY-2 | dommage, proximité, pénal · G3 · V1 |
| 11 | d09 Deux portes | 7,15 | JURY-1 | famille, PME, patrimoine · G2 · V2 |
| 12 | d08 Encre lente | 7,05 | JURY-1 | famille, pénal, dommage · G2 · V3 |
| 12 | d10 Panneaux empilés | 7,05 | JURY-1 | patrimoine, dommage, PME · G2 · V1 |
| 14 | d02 Phrase et réponse | 7,0 | JURY-2 | dommage, famille, proximité · G2 · V1 |
| 15 | d13 Lamelles des matières | 6,95 | JURY-1 | PME, public, pénal · G1 · V1 |

Médiane 7,2 ; écart total 0,7. Aucun gabarit n'est à plus d'un point sous la médiane ni `en_dessous` de son étalon :
la règle du rôle ne vise personne d'office. Les cibles du § 7 sont choisies sur l'honnêteté (d01), la galerie
(d07, d15) et le bas du classement avec un défaut visible en vignette (d13, d02, d08, d04).

## 4. Couverture

| Segment (fiche) | Gabarits réussis (directions) | Verdict |
|---|---|---|
| famille | d01, d02, d07, d08, d09, d14 | couvert |
| penal-roulage | d05, d07, d08, d11, d12, d13 | couvert |
| dommage-corporel | d02, d03, d08, d10, d11, d12, d14 | couvert |
| patrimoine-immobilier | d01, d03, d04, d05, d06, d09, d10, d14, d15 | couvert |
| entreprise-pme | d03, d04, d06, d09, d10, d13, d15 | couvert |
| public-urbanisme | déclaré par d04, d06, d13, d15 ; **montré par aucun** (0 page avec « urbanisme », « marchés publics » ou « Conseil d'État ») | structure plausible, non démontrée : le client de référence n'a pas cette matière |
| proximite-generaliste | d01, d02, d05, d07, d12 (aide juridique montrée par d02, d07, d12) | couvert |

Gammes : G1 d03, d04, d06, d13, d15 (5) ; G2 huit ; **G3 d07 et d12 seulement** (2, minimum exact : les deux doivent
rester au niveau). Parcours essentiels : V1 principal de 7 gabarits (d02, d05, d07, d10, d12, d13, d14), V2 de 5
(d01, d03, d04, d06, d09). V3 (non essentiel) : d08, d11 ; V5 : d15 seul. Chaque gabarit V1 a une page `rendez-vous/`.

## 5. Honnêteté (échantillon de 3 gabarits : d01, d03, d12)

Mentions de marque sur les 15 (tous les HTML de `dist/gabarits/avocats-*`) : `noindex`, mention « Maquette KYW,
certaines données sont illustratives » et `kyw-signature` présents sur 100 % des pages (14 à 65 pages par gabarit).

| Gabarit | Constat | Verdict |
|---|---|---|
| d01 | Section valeurs de l'accueil en **compteurs** : « 30 + ans d'expérience », « 90 + années cumulées », « 15 + pôles de compétence », « 44 + cabinets belges » (Eurojuris). `dossier.md` l. 34 : expérience cumulée « 80 » (accueil client) contre « 90 » (page Le cabinet), « n'afficher aucun des deux chiffres comme compteur » ; l. 39 : chiffres Eurojuris non vérifiés ; `donnees.json` dit « 15 pôles », pas « plus de 15 ». | **F1** (fait gonflé et compteur interdit) |
| d03 | Barème exact (`honoraires.proportionnel`), calcul de tranche sans total inventé ; « Environ 45 minutes » et coût du premier rendez-vous marqués « exemple ». Reste « plus de 30 ans » et « plus de 90 années » dans l'accueil et `/avocats/` (texte client contradictoire). | conforme, sauf défaut commun 1 |
| d12 | Documents à apporter « Liste illustrative, à confirmer par le cabinet » ; « Durée et coût : à préciser par le cabinet ». Le formulaire propose « En visioconférence » alors que `rendez_vous.modes` = `["cabinet"]`, sans marque. | conforme, une réserve F3 |

Hors échantillon, vu au passage : « plus de 30 ans / 90 années » aussi dans d04 (phrase du hero mobile), d07, d08, d11 ;
« Droit Pénal Finacier » (faute du site client recopiée dans `donnees.json`) dans 7 gabarits.

## 6. Galerie

La collection n'apparaît dans aucune galerie. `scripts/portfolio.mjs` (appelé par `pnpm index`) ne connaît que
`entreprise-generale` dans `CATEGORIES` (l. 10) : pour `avocats`, il écrit « catégorie inconnue, ignoré » ;
`dist/portfolio/avocats/` n'existe pas et `dist/portfolio/index.html` ne liste pas le métier. Le gabarit de carte
(l. 67) présente bien aperçu, nom, pitch, segments et parcours : il suffit de déclarer la catégorie. Corrections de
clôture : ajouter `avocats` à `CATEGORIES` (libellé « Avocats : cabinets indépendants et associés »), afficher les
libellés de segments de `fiche-metier.json` au lieu des identifiants, régénérer les 10 `apercu.png` antérieurs à la
dernière révision (d01, d02, d03, d05, d06, d07, d11, d12, d14, d15 ; par Playwright après ~6 s), puis `pnpm index`.

## 7. Corrections par gabarit visé (7 sur 15)

### avocats-d01 Fardes tirées (7,44 ; G2, V2)
- **F1 · contenu** — Accueil, section valeurs (`home/d-02-scroll`, `d-03-scroll`) : retirer les compteurs « 30 + », « 90 + », « 15 + », « 44 + ». Garder les quatre valeurs (Excellence, Exigence, Expertise, Performance) en texte sans chiffre en vedette ; « 15 pôles de compétence » sans « + » dans le texte ; « membre fondateur du réseau Eurojuris » sans les nombres. Preuve : `dossier.md` l. 34 et 39, `donnees.json` `cabinet.valeurs`.

### avocats-d13 Lamelles des matières (6,95 ; dernier ; G1, V1)
- **F2 · design** — Les neuf chapitres de l'accueil ont la même composition (`d-02` à `d-04` : chiffre géant à gauche, titre à droite, même lime) ; au défilement comme en galerie, un seul écran répété. Alterner au moins trois compositions et une lamelle sur deux en noir à chiffre lime (P5 visible), avec le portrait détouré (I3 déclaré, absent de l'accueil) sur les chapitres qui ont un avocat référent.
- **F2 · usabilite** — Mobile (`home/m-02-scroll`) : textes de deux chapitres superposés pendant la transition (JURY-1 n° 4).
- **F2 · contenu** — `matieres/penal/` : phrase d'introduction recopiée sous le titre ; `avocats/` porte « 05 », déjà le numéro du pénal (JURY-1 n° 3 et 6).
- **F2 · contenu** — Premier rendez-vous (JURY-1 n° 5) : durée, coût et visio sont `null` dans `donnees.json` ; écrire « à préciser par le cabinet » (modèle d12, d15), jamais une valeur.

### avocats-d08 Encre lente (7,05 ; G2, V3)
- **F2 · design** — Mobile (`home/m-01-hero`, `p-mobile-clairs.jpg`) : les 45 % du haut du premier écran sont vides (téléphone et Menu seulement), la question est à mi-hauteur. Remonter la ligne d'encre vers 30 % en 390 px pour que la question, deux lignes de réponse et l'appel tiennent dans le premier écran ; au bureau, question à ~7vw (JURY-1 n° 1).
- **F2 · design** — Frames `d-04`, `d-05` : écrans à moitié vides entre deux chapitres (« Comment divorcer ? » seul sur le noir) ; la réponse doit être amorcée quand la question arrive (JURY-1 n° 4).
- **F2 · design** — Bandeau sans marque : wordmark HEGER à gauche et « Prendre rendez-vous » en vrai bouton (JURY-1 n° 2) ; en vignette, rien ne dit qu'il s'agit d'un cabinet.
- **F2 · contenu** — Retirer « plus de 30 ans » et « plus de 90 années » (défaut commun 1).

### avocats-d02 Phrase et réponse (7,0 ; G2, V1)
- **F2 · design** — Hero bureau (`home/d-01-hero`) : la phrase n'occupe que la moitié centrale à 1440 et le portrait est coupé en bas ; porter la phrase à au moins 80 % de la largeur utile et ancrer le portrait en arche à pleine hauteur à droite (comme sur mobile), pour que la vignette se lise « mots géants + un seul sujet » comme l'étalon (JURY-2 n° 4).
- **F2 · creativite** — Mot orphelin « JE » sur les phrases courtes (JURY-2 n° 3).
- **F2 · usabilite** — Mobile : la barre fixe « Rendez-vous » recouvre l'adresse sur `contact/` (JURY-2 n° 1).

### avocats-d04 Prenons le temps (7,2 ; G1, V2)
- **F2 · design** — Mobile (`home/m-01-hero`) : le titre « PRENONS LE TEMPS d'en parler… » est coupé par « Un conseil ? » et par un paragraphe ; garder le titre d'un bloc en 390 px, phrases de marge après le titre (JURY-1 n° 1).
- **F2 · contenu** — La phrase de preuve du hero est le chiffre contesté « plus de 90 années d'expérience » (80 sur l'accueil du site client, `dossier.md` l. 34) : la remplacer par la convention d'honoraires ou « avocats au barreau de Namur, pour les entreprises et les particuliers ».
- **F2 · design** — Hero bureau : moitié droite vide et « Un conseil ? » orphelin ; les 11 heroes de pages sont identiques (garance plein, mots empilés) : varier au moins Particuliers, Entreprises et les matières (JURY-1 n° 2 et 5).

### avocats-d07 Roue des situations (7,2 ; G3, V1 : l'un des deux G3)
- **F2 · design** — P6 jamais vu (`p-desktop.jpg`, `p-scroll-b.jpg`) : un aplat par situation de la roue (ciel `#9CC9E8`, paille `#F3D46B`, menthe `#9FD8B5`), le fond du hero change quand on tourne la roue, et « Trois choses à faire » et « Qui paie l'avocat ? » reprennent l'aplat de la situation choisie. Sépare d07 de d02 et d13 (trois ouvertures jaunes en vignette).
- **F2 · contenu** — Retirer « plus de 30 ans » et « plus de 90 années » de l'accueil (défaut commun 1).

### avocats-d15 Nom en mémos (7,5 ; seul V5 : à garder au niveau)
- **F2 · design** — Hero bureau (`home/d-01-hero`) : nom sur deux rangs (HEG / ER) et cases hors lettres vides ; en vignette 320 px, HEGER ne se lit pas. Poser les cinq lettres sur une rangée dès 1200 px (comme sur mobile) et peindre les cases hors lettres en tuile `#DCDCD6` prévue au cahier, pour que la silhouette des lettres ressorte ; vérifier sur `p-desktop.jpg` refait.

## 8. Gabarits non visés (pour mémoire)

d03, d11 : retirer « plus de 30 ans / 90 années » (défaut commun 1, sans autre correction). d12 : marquer ou retirer
l'option « En visioconférence » du formulaire (F3). d06 : l'ouverture la plus plate de la galerie (texte seul, I8 déclaré
absent du premier écran) ; F2 facultatif : poser la photo traitée `ecran-logo-bureau` agrafée au dossier dès le hero.
d05, d09, d10, d14 : rien au niveau de la collection ; leurs F2 de jury restent facultatifs.

## 9. Défauts communs (socle ou méthode en cause)

1. **Socle `_socle-avocats`** : les valeurs « plus de 30 ans » et « plus de 90 années » s'affichent dans 6 gabarits (d01 en compteur, d04 dans le hero, d03, d07, d08, d11), malgré `dossier.md` l. 34 et la leçon du 23/12 (« neutraliser dans site.ts de chaque gabarit »). Corriger à la source (valeurs du socle sans chiffre) et ajouter un grep « 30 ans|90 années » au contrôle de build.
2. **Donnée client** : « Droit Pénal Finacier » (faute du site client) recopié dans `donnees.json` et affiché par d01, d03, d04, d08, d12, d13, d15. Corriger l'orthographe dans `donnees.json` (pas une invention) et rebâtir ces sept gabarits.
3. **Méthode jury** : trois jurys (d08 n° 5, d10 n° 6, d13 n° 5) demandent d'« ajouter durée, coût, visio » du premier rendez-vous alors que `premier_rdv`, `delai`, `documents` sont vides et `modes` = `["cabinet"]`. Le réviseur écrit « à préciser par le cabinet » ou marque « exemple » (modèles d12, d15, d02, d03), jamais une valeur nue.
4. **Méthode directions** : 9 heros sur 15 vendent la question publiée (d01, d02, d07, d08, d10, d11, d13, d14, d15). C'est le contenu le plus fort du client, mais la galerie paraît répétitive sur le fond ; pour une prochaine collection, plafonner à 5 les ouvertures sur le même actif. Aucune action ici.
5. **Cadrage** : le segment `public-urbanisme` (G1) n'existe pas chez le client de référence ; 4 gabarits le déclarent, aucun ne le montre. Ne pas le présenter comme démontré dans la galerie (libellé « structure prête » ou retrait de la carte).
6. **Clôture** : galerie absente (`CATEGORIES` de `scripts/portfolio.mjs`) et 10 aperçus périmés : voir § 6.

## 10. Verdict de collection : **A_REVISER**

Diversité tenue (aucune paire confondue à 320 px), niveau serré (6,95 à 7,65, tous `ACCEPTE`, étalons `proche`),
couverture complète sauf `public-urbanisme`, que le client ne permet pas de montrer. Une révision ciblée reste
nécessaire avant de présenter la collection : un F1 d'honnêteté (compteurs de d01) et le chiffre contesté affiché par
six gabarits (défaut commun 1, socle), la faute client propagée (défaut commun 2), deux signatures que la galerie ne
montre pas (P6 de d07, nom de d15) et quatre gabarits du bas du classement avec un défaut visible (d13, d02, d08, d04).
La clôture déclare la catégorie `avocats`, régénère les aperçus et lance `pnpm index`.

## Contrôle final (23/12/2026, après révisions et jurys finaux)

Méthode : les 15 accueils recapturés à 1440 x 900 par `scripts/capture-site.mjs` (serveur `dist/` port 4590, journal
`.logs/controle-final-avocats.log`, 0 erreur sur 15). `apercu.png` remplacé pour les 7 révisés (d01, d02, d04, d07,
d08, d13, d15). Planche : `revue-collection/p-controle-final.jpg` (vignettes de 320 px). Aucune source `src/` ou
`public/` n'est plus récente que son `dist/`.

### Vérifié

| Point | État | Preuve |
|---|---|---|
| Trio jaune d02 / d07 / d13 | **résolu** (couleur) | d07 ouvre en ciel `rgb(156,201,232)` (58,5 % des pixels changés contre l'ancien aperçu paille) ; d02 kraft `rgb(203,179,132)` et d13 lime `rgb(195,219,60)` se distinguent. Rotation ciel, paille, menthe mesurée par `avocats-d07/JURY-final.md`. |
| d15, nom illisible en vignette | **résolu avec réserve** | Cinq lettres sur une rangée, cases hors lettres grises. À 320 px, HEGER se déchiffre mais G et R restent les plus faibles (texte dans les pavés, grille 3 x 5). |
| d08 / d14 ; d05 / d06 / d14 ; d01 / d10 / d11 | toujours distincts | Planche : moitié noire contre fourche verte ; carte, dossier annoté et fourche ; tiroir, cadre menthe et panneau LED. |
| Défaut commun 1 (« 30 ans », « 90 années ») | résolu | `grep -rlE` sur `dist/gabarits/avocats-d*` : 0 fichier. |
| Défaut commun 2 (« Finacier ») | résolu | Même périmètre : 0 fichier contenant `Finacier`. |
| Réserve F3 de d12 (visioconférence) | résolu | « visioconf » absent de `dist/gabarits/avocats-d12`. |
| Galerie du métier | présente | `dist/portfolio/avocats/index.html` et `d01.webp` à `d15.webp`. |
| Aperçus non révisés | à jour | d03, d05, d06, d09, d10, d14 : 0,0 % de pixels différents ; d12 : 0,5 % ; d11 : 9,5 %, panneau animé (même composition). |

### Restant

1. **Nouveau rapprochement d02 / d13** : la révision a mis le portrait détouré de Me Bayet au centre du hero de d13,
   comme dans l'arche de d02. Couleurs et structures restent différentes (aucune confusion), mais la règle de
   répartition des portraits (§ 1) n'est plus tenue pour cette paire. Correction possible : ouvrir d13 sur un autre
   avocat référent, à condition qu'il soit référent de la matière 01.
2. **Vignettes de la galerie périmées** : `dist/portfolio/avocats/*.webp` datent d'avant cette recapture. Lancer
   `pnpm index`, puis committer (révisions et `dist/` encore non commités) et publier.
3. Non revérifié ici : les points de jury internes à chaque gabarit (voir chaque `JURY-final.md`) et
   `public-urbanisme`, toujours non démontrable avec ce client.

**Verdict : diversité tenue, collection présentable après le point 2 ; le point 1 est une amélioration facultative.**
