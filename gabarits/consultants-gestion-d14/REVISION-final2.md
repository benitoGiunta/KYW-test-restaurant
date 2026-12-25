# Révision final 2 · consultants-gestion-d14

Entrées : verdict calculé (`JURY-final2.md`), `jury/final/PREUVES.md`, `jury/final/CRITIQUE.md`. Port 5506. Mesures :
scripts maison (`mesure.mjs`, `etats.mjs`, launch de browser.mjs), journaux `.logs/consultants-gestion-d14-mesure.log`
et `.logs/consultants-gestion-d14-etats.log`. Contrôle : `qa/controle-revision.json`.

## Corrections

| # | Niv. | Correction | État | Preuve |
|---|---|---|---|---|
| 9 + 2 | F0/F2 | Mots coupés dans la mini-ligne des fiches Conseil financier à 1024 | **fait** | `Plaque.astro` : ligne horizontale à partir de 1280 seulement, `overflow-wrap: normal` (plus de `anywhere`) ; sous 1280, liste point + nom. Mesure par mot (canvas contre largeur de station) sur montage, évaluation, conseil, reporting, cession à 1024/1280/1440 : 0 mot plus large que sa station, scrollWidth = largeur. |
| 1 | F1 | « 23 » plus grand que le h1 | **fait** | `.bande__valeur` = 94 % de la formule du h1 ≥ 900. Mesuré : 1440 h1 64 / 23 60,2 ; 1366 56,8 / 53,4 ; 1280 53,3 / 50,1 ; 1024 56,8 / 53,4. Plus grand texte visible de l'accueil = H1 aux quatre tailles. |
| 10 | F1 | Moitié basse vide pendant l'épinglage | **fait** | Bloc épinglé en `min-height: 100svh − en-tête − 24 px`, panneau en `flex: 1` : bas du bloc à 889/900, 757/768, 709/720, 757/768 à chaque temps (0/25/50/75/100 %) ; contenu dans le panneau (bas du contenu < bas du bloc). La ligne passe au-dessus du panneau : visible au premier écran (bas des stations 436 px à 1440, 408 à 1280×720). La section suivante suit la course sans vide. |
| 11 | F1 | Le cas Yvelec évolue le long du trait | **fait** | Dossier du cas à droite du panneau : chaque temps ajoute sa ligne (temps · rubrique), le courant porte le texte, les acquis restent inscrits (point plein). Mesuré « cession » : C, aC, aa, aaC, aaaC ; « acquisition » : C, aC, aaC, aaaC, aaaaC (a = acquis, C = courant). Au bouclage : issue + « Lire le cas Yvelec ». |
| 12 | F2 | Numéro et titre en tête du panneau | **fait** | Ordre mesuré dans la vue active : rang > titre > texte. |
| 13 | F2 | 1024 réduit : cinq colonnes étroites | **fait** | Entre 900 et 1279 sans mouvement : frise verticale de 768 (1 colonne mesurée à 1024 réduit). |
| 16 | F2 | « 23 » en chiffre d'affiche, source à côté | **fait (dans la contrainte du h1)** | Bande recomposée : chiffre, « Transactions M&A réalisées » en gras, la source (« Classement FUSACQ 2025 (top 20…) ») à côté, et une rangée de 23 stations sur le trait de la signature, une par transaction. Le chiffre ne peut pas dépasser le h1 (correction 1) : l'affiche tient par la composition. |
| 3 | F2 | Réaligner `concept.signature` | **fait** | `directions.json` d14 : `concept.signature` et `composants_cles` décrivent la ligne des cinq temps, le panneau et le dossier du cas ; bureaux en liste. `matrice-diversite.py` : 0 FAIL, 0 WARN. |
| 4 | F2 | « publiées au registre » → « en 2026 » | **fait** | /expertises (plaque et cartes) et fiches : « N opérations en 2026 » (dates 2026 des pages d'opérations au dossier) ; 0 « publiées au registre » dans les sources. |
| 14 | F2 | Un seul nom par station | **fait** | Déroulé des fiches : « Action » des données affiché « Mise en œuvre » (nom du temps de la méthode), comme la plaque et l'accueil. |
| 15 | F2 | Extraits tronqués, cartes sans structure | **fait** | Carte = Situation / Intervention / Issue, chacune une phrase entière (première phrase, `premiere()`), plus de `line-clamp` ; le reste dans « Le cas en entier ». 0 « … » dans /etudes-de-cas. |
| 18 | F2 | /cabinet 390/360 : fiches empilées | **fait** | Sous 600 px : portrait de 5,5 rem à gauche, nom et rôle à droite. Hauteur mesurée : 6272 px à 390, 6432 à 360 (portrait plein largeur de ~450 px auparavant par fiche) ; scrollWidth 390/360. |
| 19 | F2 | « Parcours complet » sans habit de lien | **fait** | `summary` souligné, signe + / − cerclé, marqueur natif retiré. |
| 17 | F2 | Fiches courtes qui se ressemblent | **non fait** | Durée, FAQ, livrables et cas propres sont `null` au dossier pour ces cinq expertises : rien n'est inventé ; demande ajoutée à `client/a-demander-au-client.md`. |
| 20 | F2 | Trait réservé aux séquences | **fait en partie** | Index des cas : la plaque n'a plus de ligne à stations (types de cas sans ordre ; la plaque doublait les filtres). Bureaux (liste) et ligne des deux familles de /expertises : non repris, faute de réponses. |
| 21 | F2 | Rythme des pages intérieures, logotype | **non fait** | Plafond de réponses atteint ; la bande « 23 stations » de l'accueil donne la forme à reprendre (un grand chiffre par page). |
| 22 | F3 | « (siège) » | **fait** | « (numéro du siège) » dans `Panneaux.astro`. |
| 23 | F3 | « 2 lignes » | **fait** | « 2 familles ». |
| 24 | F3 | Trois liens par carte, encadré qui double les filtres | **fait** | Un lien par carte (la fiche) + le dépliant ; « Parler d'un projet comparable » en un bouton sous la grille ; plaque sans liste de types. |
| 26 | F3 | « Hors ligne » | **fait** | « Hors parcours » (404). |
| 8 | F3 | « … » dans les biographies et les issues | **fait** | Biographie : première phrase entière ou rien (le parcours se déplie) ; issues : voir 15. Reste un « … » de donnée dans une liste d'affiliations (« EMEC… »), pas une coupe. |
| 5 | F3 | Moitié droite vide aux temps sans cas | **fait** | Le dossier garde les acquis : à Préparation (Yvelec sans rôle au registre), deux lignes restent inscrites. |
| 6 | F3 | Filet à stations sur l'index des cas | **non fait** | Contredit la correction 20 (trait réservé aux séquences) : appliquée celle-ci. |
| 7 | F3 | Blocs sans source à valider | **reporté au client** | Ajouté à `a-demander-au-client.md`. |
| 25 | F3 | Colonne gauche du formulaire, listes | **non fait** | Plafond de réponses. |

## Reste
- Composition du panneau au bouclage : texte court ancré en bas, milieu de colonne gauche vide à 1440×900.
- F2 21, F3 25 et la part bureaux/familles de la 20.

## Contrôle final
`controle-gabarit` (port 5506, après rebuild) : **0 FAIL**, 7 WARN (page-pauvre 5 : fiches courtes admises par le cahier ;
image-surdimensionnee 1, probablement les portraits de /cabinet servis à 320 px dans une vignette de 5,5 rem à 390 : resserrer
`sizes` dans `Portrait.astro` ; phrases-copiees-accueil 1, déjà présent). `apercu.png` recopié (haut de l'accueil changé).
Bilan : 20 corrections faites, 6 non faites ou partielles (17, 20 en partie, 21, 6, 7 reporté au client, 25).
