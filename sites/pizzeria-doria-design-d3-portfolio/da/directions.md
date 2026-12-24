# Website art direction : Pizzeria Doria (D3)

Méthode : skill `website-art-direction` (étapes 1 à 5 ; l'étape 6 « stop for approval » est remplacée par un choix motivé sur critères écrits, consigne D3).

## 1. Cadrage

- Site : vitrine de 5 pages (accueil, carte, vins, l'adresse, infos pratiques) pour une pizzeria-trattoria familiale de Malonne (Namur).
- Public : habitants de Malonne et de Namur, familles, groupes ; visiteurs qui cherchent horaires, prix et téléphone sur mobile.
- Décision : quelle direction visuelle, tirée d'un objet réel du lieu.
- Contraintes : faits uniquement depuis `donnees.json` ; Astro statique, CSS vanilla ; 390 et 1440 px ; AA ; contenu visible sans JS.
- Critères de choix (écrits avant les directions) :
  1. **Singularité** : la direction ne peut servir à aucun autre restaurant.
  2. **Faisabilité avec les photos** : 4 photos réelles seulement, dont la salle en 640 × 800.
  3. **Lisibilité de la carte** : 191 lignes de prix réparties en 12 rubriques.

## 2. Inventaire des preuves et limites

| Pièce | Ce qu'elle montre | Limite |
|---|---|---|
| `photos/01-salle-des-coffres.jpg` | Mur de casiers de banque en acier, poignées et plaques numérotées, quelques casiers ouverts (noirs), plafond en bois brut, tables bois et acier, chaises noires, sol en carreaux de ciment à motifs | 640 × 800 : largeur d'affichage max ≈ 533 px ; ne peut pas être un fond perdu à 1440 |
| `photos/04-decor-bouchons.jpg` | Cadre noir posé en losange, bouchons de liège en chevrons, mur orangé (terre cuite) | 1800 × 2400, bonne résolution ; sujet décoratif lié au vin |
| `photos/02-plat-friture-poisson.jpg` | Assiette de friture et salade sur plan inox | Photo de cuisine, lumière plate, inox visible |
| `photos/03-plat-carpaccio-roquette.jpg` | Assiette roquette, tomates, copeaux, balsamique sur inox | 921 px ; plat non identifié avec certitude |
| `photos/05-logo-doria.png` | Logo : « Doria » en script, « PIZZERIA » espacé avec filets verts, blancs, rouges entre les lettres | Blanc sur transparent : exige un fond sombre |
| `photos/07` à `10` | Banque d'images (Unsplash) | **Exclues** (pas le lieu) |
| `site-actuel/` | Noir + or, script calligraphique, carte en lignes pointillées or, affiche des suggestions vert sapin | Le site actuel est un gabarit WordPress, pas une preuve du lieu |

Manques : pas de photo de pizza réelle, pas de façade, pas de photo de l'équipe, pas de photo de la banque de l'extérieur. Conséquence : les pizzas ne sont pas montrées, la façade n'est pas évoquée en image.

## 3. Audit de l'existant (site actuel)

Observations :
- Fond noir et photos de banque d'images en plein écran ; la salle des coffres n'apparaît qu'en vignette.
- Navigation et titres en script calligraphique, corps en sans-serif gris clair : contraste faible.
- Carte : nom en capitales or, filet pointillé, prix à droite ; lisible mais 19 500 px de haut sur desktop, aucune navigation entre rubriques.
- Ruban tricolore (pastilles vert, blanc, rouge) répété comme ornement.
- Téléphone et adresse en haut de page : point fort.

Hypothèses de design :
- Le lieu a un objet que personne d'autre n'a (la salle des coffres d'une banque) et le site ne s'en sert pas : c'est la plus grande marge.
- Une carte de 191 lignes a besoin d'un index de rubriques et d'une grille de prix alignés (chiffres tabulaires), pas d'un défilé d'une colonne.
- Le noir + or + script lit « pizzeria chic » générique ; le tricolore lit « n'importe quelle pizzeria ».

## 4. Trois directions

### A. « Le mur des coffres » — objet : les casiers de la salle des coffres (`01-salle-des-coffres.jpg`)
- Concept : le site est rangé comme la salle. Chaque rubrique de la carte est un casier numéroté ; l'index de la carte reprend la grille de casiers ; une plaque gravée porte le numéro et le nom.
- Système : fond acier clair (le gris des casiers), encre anthracite (la paroi du fond), une couleur chaude unique tirée du bois du plafond et des tables ; filets fins comme les joints entre casiers ; angles droits, aucun arrondi. Typo : une grotesque à largeur variable, élargie pour les titres (lettrage de banque), normale pour le texte, chiffres tabulaires pour prix et numéros de casier.
- Public : immédiatement reconnaissable par les clients (« on a mangé dans un coffre », avis 2023).
- Risques : froideur métallique pour une pizzeria familiale (compensée par le bois et la photo chaude) ; photo héros petite (533 px max), d'où un héros composé : photo en portrait + grille de casiers dessinée en CSS qui la prolonge (substitut graphique).
- Implications : la carte devient un ledger aligné avec index de casiers ; mise en page orthogonale.

### B. « Le cadre de bouchons » — objet : le cadre de liège en losange sur le mur orangé (`04-decor-bouchons.jpg`)
- Concept : losange à 45° et chevrons de liège comme motif ; fond terre cuite, texte liège et noir.
- Système : terre cuite + beige liège + cadre noir ; motif chevron en fond de section.
- Risques : le beige liège et la terre cuite retombent sur le « crème + terre cuite » de la catégorie restaurant ; le sujet parle de vin (bouchons de vins français), pas de la cuisine ; un motif décoratif répété deviendrait ornement.
- Faisabilité : bonne résolution, mais une seule photo porte toute la direction.

### C. « L'enseigne au filet tricolore » — objet : le logo, lettres de PIZZERIA séparées par des filets verts, blancs, rouges (`05-logo-doria.png`)
- Concept : les filets verticaux du logo deviennent la règle de séparation du site (colonnes de la carte, onglets).
- Système : noir, blanc, vert et rouge du filet ; capitales très espacées.
- Risques : le tricolore et les capitales espacées sont le cliché de toute pizzeria ; fond noir imposé par le logo blanc (sombre par défaut).
- Faisabilité : aucune photo nécessaire, mais rien du lieu n'est montré.

## 5. Comparaison et choix

| Critère | A. Mur des coffres | B. Cadre de bouchons | C. Filet tricolore |
|---|---|---|---|
| Singularité | **Forte** : une salle de coffres de banque, propre à Doria (adresse de 2023) | Moyenne : décor de bouchons fréquent en restaurant | **Éliminatoire** : sert à n'importe quelle pizzeria |
| Faisabilité photo | Moyenne : héros en portrait 533 px + substitut graphique dessiné ; 02, 03, 04 en appui | Bonne pour une page, faible pour un site | Pas de photo, rien du lieu |
| Lisibilité de la carte | **Forte** : casiers = index des 12 rubriques ; plaques = titres ; ledger aligné | Moyenne : motif chevron gêne la lecture | Moyenne : filets verticaux utiles, mais capitales espacées peu lisibles |
| Coût / maintenance | CSS seul (grille, filets) | Motif à produire | Faible |

Recommandation retenue : **A. Le mur des coffres.** C est éliminée (non singulière). B est gardée comme **appoint** : le mur orangé fournit la seule couleur chaude d'accent et la photo 04 sert de héros à la page des vins, où elle a un sens.

Ce que les preuves ne permettent pas de décider : l'aspect de la façade et de la salle principale (aucune photo) ; la présence ou non de terrasse.

## 6. Principes d'implémentation (repris en tête du DESIGN.md)

- Typographie : Archivo (variable largeur 62–125, graisse 100–900), une seule famille. Titres élargis (largeur 118–125, graisse 760–820) comme le lettrage d'une banque ; texte en largeur 100 ; numéros de casier et prix en chiffres tabulaires. Pas d'italique, pas de serif, pas de script en dehors du logo fourni.
- Couleur : acier clair `#DCDCD7` en fond, acier moyen `#C3C2BB` pour les faces de casiers, anthracite `#232120` pour l'encre, paroi `#36312C` pour les bandes sombres (seul fond qui porte le logo blanc), bois `#8A6136` pour les numéros et filets chauds, terre cuite du mur `#97462A` pour l'action principale (Réserver / Appeler). Pas de tricolore décoratif.
- Espacement : grille orthogonale, gouttières égales comme les joints des casiers ; sections séparées par des filets de 1 px plutôt que par des boîtes.
- Imagerie : vraies photos seulement, angles droits, traitement commun léger (voir DESIGN.md) ; la grille de casiers dessinée en CSS remplace la photo là où il n'y en a pas.
- Hiérarchie : une plaque (numéro + nom) par rubrique de la carte ; un seul héros par page ; l'action « Réserver / appeler » toujours au même endroit.
