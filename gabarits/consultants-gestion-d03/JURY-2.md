# Jury 2 · consultants-gestion-d03 « Jusqu'au bouclage »

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.75 < 7.2","6 F0/F1","7 F2 design/usabilité > 2"],"note_stricte":6.75,"notes":{"design":6.5,"usabilite":7,"creativite":7,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":7.5,"creativite":6}},"signature_image_fixe":"tenue"}
```

- **Verdict** : A_REVISER
- **Motifs** : note stricte 6.75 < 7.2 ; 6 F0/F1 ; 7 F2 design/usabilité > 2
- **Notes** : design 6.5, usabilité 7, créativité 7, contenu 6.5 (note stricte 6.75)
- **Étalon** : en dessous (gabarit design 7 / créativité 7.5 ; étalon design 7.5 / créativité 6)
- **Signature en image fixe** : tenue

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F1 | design | Consigne de construction non tenue : le h1 n'est pas le plus grand texte de l'accueil. Les repères 2009 / 23 / 9 (.preuves__n) font 72 px contre 64 px à 1440 et 40 px contre 32 px à 390 ; le h2 de l'appel final fait 67,8 px à 1440. |
| 2 | F2 | usabilite | Le bouton « Demander un entretien sans engagement » du héros est coupé au bas du premier écran à 1440×900 (864-914 px), 1280×720, 1024×768 et 768×1024. Il est entier à 390 et 360, et l'action reste présente dans l'en-tête. |
| 3 | F2 | design | Texte au centre de l'anneau coupé au milieu d'un mot à 1024 (« organisation/coor \| dination », jalon 7, captures/accueil/1024-normal-pin1-75.jpg). |
| 4 | F3 | design | Le libellé long du jalon 7 suit le cercle sur sa moitié gauche : petit et peu lisible, lu à l'envers. |
| 5 | F3 | technique | controle.json : 6 WARN page-pauvre (fiches sans matière publiée supplémentaire) et 1 WARN phrases-copiees-accueil (libellés issus des données sur /expertises/cession/). |
| 6 | F0 | technique | planche-accueil-normal-epingles (1024, jalon 7) : le mot est coupé au centre de l'anneau (« organisation/coor / dination »). Donner un libellé court au jalon 7, ou autoriser la coupure après « / » et réduire le corps. |
| 7 | F1 | usabilite | planche-proposition-normal (768) et planche-contact-normal-pleine (768) : la colonne de titre démarre à mi-écran et la moitié haute gauche reste vide. Aligner les deux colonnes en haut. |
| 8 | F1 | creativite | planche-accueil-normal et planche-accueil-normal-pleine (390, 360) : l'anneau reste au jalon 1 avec huit arcs vides, le moment signature n'existe pas sur téléphone. Remplir l'anneau au défilement, sans épinglage long. |
| 9 | F1 | design | planche-cabinet-normal (1440, 1024, 768) : le portrait de Frédéric Bethume, seul sans biographie dans sa rangée, est plus petit que les autres. Fixer la largeur et le ratio de tous les portraits. |
| 10 | F1 | design | planche-expertises-normal-pleine et planche-expertises-reporting-normal-pleine : les quatre services de conseil ont le même grand anneau plein et vide, lu comme un substitut d'image. Le réduire à un pictogramme ou lui donner un contenu propre (livrables, rythme). |
| 11 | F2 | usabilite | planche-accueil-normal (1440, 768) : le paragraphe ou le bouton sous le héros est tranché par le bas de l'écran. Réduire l'anneau pour que le CTA tienne en entier. |
| 12 | F2 | design | planche-accueil-normal-epingles et planche-etudes-de-cas-normal : libellés courbes minuscules, tournés ou verticaux, illisibles. Supprimer le texte courbe, le centre et les numéros suffisent. |
| 13 | F2 | contenu | planche-accueil-normal-pleine : les neuf jalons sont répétés en liste juste après l'anneau qui vient de les nommer. Indiquer ce que le cédant reçoit à chaque jalon (document, durée) ou fusionner les deux. |
| 14 | F2 | contenu | planche-accueil-normal-pleine : « transactions (chiffre déclaré par le cabinet) » après une autre parenthèse se lit comme une note de rédaction, et « 9 cas racontés » n'est pas une preuve. Sourcer en une note courte avec la période et remplacer le troisième chiffre. |
| 15 | F2 | contenu | planche-expertises-reporting-normal-pleine : « Ce que le cabinet met en avant » avec une liste générique sans majuscules ; pages pauvres. Écrire pour chaque service la situation, les livrables et un exemple. |
| 16 | F2 | design | planche-etudes-de-cas-normal-pleine : neuf blocs au même gabarit en texte dense, avec le même anneau à trois arcs répété. Faire ressortir par cas un fait et varier le rythme. |
| 17 | F2 | usabilite | planche-etudes-de-cas-normal et planche-cabinet-normal (390, 360) : « Entretien » en tête et barre fixe « Demander un entretien » affichés en même temps. N'en garder qu'un à la fois. |
| 18 | F2 | design | planche-proposition-normal (1440, 1024) : après le premier écran, la moitié gauche reste blanche sur toute la longueur du formulaire. Rendre la colonne d'introduction collante. |
| 19 | F2 | contenu | planche-expertises-cession-normal-pleine et planche-expertises-normal-pleine : « anneaux » et « arcs » servent de noms de services. Garder l'image sur l'accueil et la 404, dire « Nos autres services » ailleurs. |
| 20 | F2 | contenu | planche-cabinet-normal : les biographies sont tronquées par « ... » suivi de « Lire la suite ». Donner une ligne complète par personne (spécialité, secteur). |
| 21 | F3 | design | planche-accueil-reduit-pleine : les titres de section sont tantôt centrés, tantôt alignés à gauche. Choisir un axe. |
| 22 | F3 | design | planche-expertises-normal-pleine (1440) : les détails « Préparation / Action » sont en très petit gris. Monter le corps. |
| 23 | F3 | contenu | planche-contact-normal-pleine, pied de page : « linkedin » sans majuscule. |
