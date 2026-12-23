# Bilan de la collection `avocats` (23/12/2026)

Métier : cabinets d'avocats indépendants et associés (droit des particuliers et des entreprises). `categorie_id` 67.
15 gabarits sur 15 acceptés au jury, aucun en escalade. Verdict de la revue de collection : **A_REVISER**
(`REVUE-COLLECTION.md`), corrections non appliquées à la clôture (voir « À corriger »).

## Gabarits

| id | Gabarit | Pitch | Segments | Parcours | Note | Étalon | Passes | Statut |
|---|---|---|---|---|---|---|---|---|
| d01 | Fardes tirées | Les titres de mémos d’une matière à la fois rangés dans un tiroir de dossiers suspendus vu en plongée de biais, onglets entiers… | proximite-generaliste, patrimoine-immobilier, famille | devis, réalisations, rendez-vous | 7,44 | proche | 3 | accepte |
| d02 | Phrase et réponse | La situation du visiteur écrite à la première personne, en capitales condensées plein écran, s’écarte pour laisser passer le… | dommage-corporel, famille, proximite-generaliste | rendez-vous, devis, visite | 7 | proche | 2 | accepte |
| d03 | Barème en disques | Les honoraires, sujet qu’on n’ose pas aborder, deviennent l’ouverture : cinq grands disques pleins, un aplat de couleur par… | entreprise-pme, patrimoine-immobilier, dommage-corporel | devis, rendez-vous, visite | 7,3 | proche | 2 | accepte |
| d04 | Prenons le temps | « Prenons le temps d’en parler », la vraie accroche du cabinet, occupe le premier écran sur un aplat garance en trois mots… | entreprise-pme, public-urbanisme, patrimoine-immobilier | devis, rendez-vous, appel | 7,2 | proche | 1 | accepte |
| d05 | Douze juridictions | Une carte à plat de la Wallonie et de Bruxelles où le cabinet tamponne les douze juridictions où il plaide ; chaque tampon dit la… | penal-roulage, patrimoine-immobilier, proximite-generaliste | rendez-vous, visite, appel | 7,21 | proche | 2 | accepte |
| d06 | Le dossier annoté | Le site s’ouvre sur une page de dossier annotée, le paragraphe des honoraires dont le taux est entouré au stylo bleu, puis se lit… | entreprise-pme, patrimoine-immobilier, public-urbanisme | devis, rendez-vous, réalisations | 7,2 | proche | 2 | accepte |
| d07 | Roue des situations | Une roue des situations publiées par le cabinet en ouverture, qu’on tourne jusqu’à la sienne : la matière, une question de sa FAQ… | proximite-generaliste, famille, penal-roulage | rendez-vous, appel, visite | 7,2 | proche | 2 | accepte |
| d08 | Encre lente | Une seule page en chapitres épinglés, coupée dès l’ouverture par une ligne d’encre : sous chaque question réelle d’une FAQ du… | famille, penal-roulage, dommage-corporel | appel, rendez-vous | 7,05 | proche | 1 | accepte |
| d09 | Deux portes | L’écran est coupé en deux, particulier à gauche, entreprise à droite ; sur la couture, les quatre matières qui publient une… | famille, entreprise-pme, patrimoine-immobilier | devis, rendez-vous, appel | 7,15 | proche | 1 | accepte |
| d10 | Panneaux empilés | Les neuf matières en panneaux arrondis qui s’empilent sur fond de tourbe dès le premier écran, chacun avec une scène au trait… | patrimoine-immobilier, dommage-corporel, entreprise-pme | rendez-vous, devis, réalisations | 7,05 | proche | 1 | accepte |
| d11 | Panneau de roulage | Roulage et pénal sur un panneau à messages variables : en ouverture, un grand panneau noir aux lettres de points jaunes affiche à… | penal-roulage, dommage-corporel | appel, rendez-vous, visite | 7,65 | proche | 2 | accepte |
| d12 | Table du premier rendez-vous | Une table de travail vue du dessus où l’on peut ranger dans la farde les documents utiles au premier rendez-vous ; le bouton… | dommage-corporel, proximite-generaliste, penal-roulage | rendez-vous, devis, visite | 7,2 | proche | 2 | accepte |
| d13 | Lamelles des matières | Une page unique en chapitres où toute la largeur de l’écran est un panneau à lamelles verticales : à chaque cran de défilement,… | entreprise-pme, public-urbanisme, penal-roulage | rendez-vous, devis, réalisations | 6,95 | proche | 1 | accepte |
| d14 | Le fil à deux voies | Une route vert bouteille part de la question du visiteur et se divise en deux larges voies que les FAQ du cabinet décrivent… | famille, dommage-corporel, patrimoine-immobilier | rendez-vous, devis | 7,35 | proche | 2 | accepte |
| d15 | Nom en mémos | Le nom HEGER, sur deux lignes, est construit de pavés de texte : chaque pavé porte des titres réels des mémos du cabinet, entiers… | entreprise-pme, public-urbanisme, patrimoine-immobilier | réalisations, rendez-vous | 7,5 | proche | 3 | accepte |

## Chiffres de la chaîne

- Collecte : 131 entrées (A 42, B 35, C 35, D 19) pour une cible de 140 ; 126 sites retenus dans `sites.json`
  (angle A 38, B 34, C 35, D 15, plusieurs angles 4).
- Évaluation : 126 sites notés (9 lots), 22 au-dessus du seuil de référence 7,5.
- Familles : 39 (`FAMILLES.md`).
- Directions : 15, arrêtées après 4 tours de critique. Jurys : 27 passes au total.

## Client de référence

HEGER Association d'avocats (Namur, BCE 0463.855.780, https://www.avocatsheger.be), fixé par le paramètre `client`
du run. Cabinet d'association couvrant particuliers et entreprises, avec des avocats identifiés (portraits) et un
fonds de questions publiées sur son site, repris par la plupart des signatures. Dossier : `client/dossier.md`.

## Décisions et limites

- Seuil du jury paramétré à 8 ; les acceptations (6,95 à 7,65) suivent la règle du dépôt (comparaison à l'estimation
  jury, pas à la note stricte du critique). Aucune note stricte n'atteint 7,75 et tous les étalons sont « proche ».
- Segment `public-urbanisme` : le client de référence ne le montre pas ; la galerie l'affiche « (structure prête) ».
- Données en partie illustratives ; délais, coûts et modes du premier rendez-vous inconnus.
- Clôture : catégorie `avocats` déclarée dans `scripts/portfolio.mjs`, libellés de segments, 15 aperçus régénérés.
- Contrôles : toutes les pages HTML des 15 gabarits portent noindex, la mention de maquette et `kyw-signature` ;
  chaque gabarit a son `404.html` ; 0,8 à 2,5 Mo par gabarit, aucune vidéo.

## À corriger (revue de collection, avant toute présentation au client ou à des prospects)

1. F1 honnêteté, d01 : compteurs « 30 + », « 90 + », « 15 + », « 44 + » de la section valeurs.
2. Chiffres contradictoires du site client (« plus de 30 ans », « plus de 90 années ») encore affichés (d01, d03, d04,
   d07, d08, d11 selon la revue) : neutraliser dans le socle et les `site.ts`.
3. Faute « Droit Pénal Finacier » reprise du site client (d01, d03, d04, d08, d12, d13, d15 selon la revue).
4. F2 visibles : d02 (hero, mot orphelin, barre mobile), d04 (titre mobile), d07 (aplats P6 absents), d08 (vide
   mobile), d13 (chapitres identiques), d15 (nom illisible en vignette). Détail au § 7 de la revue.

## Publication

**Non faite.** Contrôle du périmètre conforme (`git diff origin/publication HEAD -- dist` ne touche que
`dist/gabarits/avocats-d*`, `dist/portfolio/` et `dist/index.html`), mais le classifieur du mode automatique a refusé
`scripts/publier.sh "Collection avocats"` (motif : action destructive ou non voulue). Aucune autre voie tentée. La
vérification en ligne reste donc à faire. Publier demande l'autorisation de Benito (le script pousse sur
`publication`, puis supprime les anciens déploiements Vercel) ; il est conseillé de traiter d'abord « À corriger ».
