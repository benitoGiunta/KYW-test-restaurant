# Revue raw-skills · Brasserie Le Bovesse · passe 2

Verdict : **A_CORRIGER** (F0 : 0 · F1 : 1 · F2 : 1 · F3 : 11)

Lecture en une ligne de l'idée du site : le garçon au plateau du logo, traduit en assiettes rondes et en cartouches aux bords bombés sur une nappe crème.

## Scores /10
- design 7 : identité tenue sur les 5 pages (`maison-1440`, `infos-1440`, planches QA) ; plan d'`infos/` toujours schématique.
- usabilité 8 : navigation entière à 320, 360 et 390, rubriques avec chevron, filtre testé (« boeuf » 2 lignes, « entrecote » 1, message si rien).
- créativité 7 : le plateau donne une composition propre à ce restaurant.
- contenu 7 : les deux méta fausses sont corrigées, 102 noms de la carte présents ; des clients restent reconnaissables.
- technique 9 : 20 chargements (5 pages × 1440, 390, 360, 320) avec 0 erreur console, 0 requête en échec, axe 0, `scrollWidth` égal à la largeur, 0 lien interne mort, 0 texte caché en mouvement réduit.

## Corrections annoncées par REVISION-1.md

| id | état | preuve |
|---|---|---|
| F1-1 visages | **partiel** | voir F1-1 ci-dessous |
| F1-2 navigation | vérifié | dernière entrée à 370/390, 350/360, 310/320 ; « Terrasse », « Infos » |
| F1-3 « dès 9 h » | vérifié | méta de l'accueil : « ouverte en continu dès 9 h » |
| F1-4 méta de `maison/` | vérifié | « préparés maison, aloyau Bleu Blanc Belge », conforme à `donnees.json` → `valeurs` (longueur : voir F3-11) |
| F2-1 débordement | vérifié | largeur exacte au chargement et après défilement, 5 pages |
| F2-2 chevron | vérifié | chevron retourné à l'ouverture, `carte/` 390 et 320 |
| F2-3 `.service` | vérifié | grille 2 × 2, axe 0 |
| F2-4 textes | vérifié | « 12 rubriques », « cent couverts au total. La brasserie est ouverte… » |
| F2-5 à emporter | vérifié | `infos/` : « Plats à emporter : renseignements au 081 30 76 65 » |

Build et captures : `QA-revue2.md` (build OK, audit 0 FAIL). `maison/`, `infos/` et `404.html`, absentes du QA, contrôlées par script sur `dist/`.

## Findings

### F1
- **F1-1 · Floutage mal placé : des clients restent reconnaissables, dont un enfant.** `src/assets/photos/09-terrasse-vue-large.jpg` et `04-veranda-arbre.jpg`, affichées par `src/pages/maison.astro`. Preuve (source en 1920 × 1080, puis capture de l'image rendue à 1440) :
  - 09, vers x 1030-1150, y 460-550 : l'enfant au polo bleu a l'ellipse sur l'arrière de la tête ; lunettes, nez et bouche sont nets, aussi à l'écran dans la section « La grande terrasse ».
  - 09, vers x 1700-1860, y 480-620 : l'homme au tee-shirt « San Fran » garde la moitié gauche du visage (œil, lunettes).
  - 04, vers x 230-330, y 390-500 : la femme blonde de profil garde le nez, la bouche et le menton ; masquée par la cartouche à 1440, mais présente dans le fichier servi.
  - Correction : élargir et recentrer ces trois ellipses, rebuild, puis relire 09 et 04 à 100 % par découpes, pas seulement sur la page réduite.

### F2
- **F2-1 · Passants du fond non floutés.** `09-terrasse-vue-large.jpg`, vers x 560-700, y 310-420 (près des tonnelles) : un enfant en tee-shirt gris, un homme barbu et une femme rousse sont nets. Petits à l'écran (environ 15 à 20 px par visage). Correction : les flouter dans la même passe que F1-1.

### F3
Nouveau :
- **F3-11** `src/pages/maison.astro` : méta description de 192 caractères (cible 50 à 160, WARN de l'audit), effet de la correction F1-4. Exemple : « Grande terrasse, véranda couverte et salle du comptoir à Jambes : cent couverts. Bolognaise, boulettes et desserts maison, aloyau Bleu Blanc Belge. »

Repris de la passe 1, non traités et toujours présents :
- **F3-1** accueil : « Sur l'enseigne, un garçon lève son plateau… » explique le concept (`index.astro`).
- **F3-2** « Suggestion du mois » (gibier de décembre) affichée sans date en janvier.
- **F3-3** `--entete: 7rem` pour un en-tête mesuré à 124 px (`global.css`).
- **F3-4** accueil 320 : le cerclage de l'assiette mord sur le bas de « dès 9 h » (`home320`).
- **F3-5** `infos/` 1440 : le grand numéro déborde la grille à droite.
- **F3-6** `infos/` : plan dessiné avec un « 4F » placé arbitrairement.
- **F3-7** `carte/` : pastilles de compte qui ressemblent à des notifications (orange une fois la rubrique ouverte, noires sinon).
- **F3-8** `maison/` : sur-titre au-dessus de presque chaque titre.
- **F3-9** en-tête : logo en rectangle noir sur fond brun foncé.
- **F3-10** JSON-LD : `geo` du milieu de rue (50.4601, 4.8761) publié comme position exacte.

## Ce qui est bien (à ne pas casser)
1. Navigation mobile entière de 320 à 390, nom accessible complet conservé.
2. Carte : 102 noms présents, filtre et chevrons qui marchent, grille 2 × 2 lisible.
3. Socle propre : axe 0 sur les 5 pages, aucun débordement, mention, logo et `noindex` partout, réservation, téléphone et réseaux conformes.

## Hypothèses et limites
- Prix de la carte non recomparés : vérifiés en passe 1, la révision n'annonce aucun changement de données.
- Photo 07 (serveur qui pose) laissée nette, comme en passe 1. Le fauteuil roulant de la photo 04 est jugé non identifiant une fois les visages voisins floutés.
- LCP, CLS et transitions : repris de `QA-revue2.md`, non remesurés.
