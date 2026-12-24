# Direction artistique : Escale en Vue ! (D3, skill website-art-direction)

## Cadrage
- Site : vitrine de 4 pages (accueil, carte, esprit, infos pratiques) pour une guinguette-terrasse saisonnière à Dave (Namur), avec vue sur la vallée.
- Public : habitants de Namur et des environs, promeneurs, familles. Ils veulent savoir quand c'est ouvert, ce qu'on y mange et boit, et comment réserver le plat maison (par téléphone).
- Décision à prendre : la direction visuelle du site. Pas d'humain pour valider : l'étape « stop for approval » est remplacée par un choix motivé sur trois critères écrits (singularité, faisabilité avec les photos, lisibilité de la carte).
- Contraintes : faits tirés de `donnees.json` uniquement. Pas de prix publiés. Saison 2026 terminée. Photos amateurs de 382 à 1 536 px de large. Astro statique, sans dépendance.

## Inventaire des preuves (visuelles seulement)
- `photos/` : 13 fichiers. 7 exploitables (01, 02, 04, 05, 06, 07, plus 03 en petit). 08 et 10 en vignettes. 09 écartée (rendu peut-être généré), 11 écartée (fête privée), 13 écartée (400 × 250).
- `photos/12-logo.png` : dessin au trait vert (#687C42), un arbre, trois personnages, une maison à étage. Pas de lettrage dans le fichier.
- `photos/05-terrasse-mur-pierre.jpg` : la bâche du restaurant accrochée au mur de pierre. Lettrage en petites capitales dessinées à la main (« Escale en vue ! », capitale initiale plus haute). Sous-titre en petites capitales. Le dessin du logo est inscrit dans une **arche** tracée à deux traits, avec un nuage. QR code et adresse web en bas.
- `photos/07-pres-transats.jpg` : la même affiche en panneau sur deux poteaux de bois, au bord du pré, à côté de la clôture en châtaignier.
- `site-actuel/horaires-2026.jpg` : affiche des horaires en tableau à filets noirs épais et trois pictogrammes de couleur (verre vert, couverts orange « MAISON », couverts bleus « LOCAL »).
- `site-actuel/desktop-haut.png` : héros plein écran (photo 01 voilée de bleu), nom en capitales serif blanches, bandeau bleu ciel.
- Limites : aucune photo de façade exploitable, aucune photo de plat soignée, pas de carte imprimée, pas de charte. Le lettrage de la bâche n'existe qu'en photo (pas de fichier vectoriel).

## Audit de l'existant
### Observations
- Le site actuel n'utilise ni le logo ni l'affiche : son nom est en serif capitale générique, sa couleur est un bleu ciel de thème Divi.
- L'identité réelle du lieu est sur place : trait vert d'un seul poids, fond blanc de bâche, arche, lettrage manuscrit en petites capitales. Elle est répétée deux fois (mur, panneau du pré).
- Les photos sont chaudes, en plein soleil, souvent à contre-jour. Ciel bleu saturé, vert des feuillages, bois brun-rouge des chaises, gravier ocre, pierre grise.
- Matériaux récurrents : pierre calcaire du mur, chaises pliantes à lattes de bois et armature galvanisée, gravier, clôture en châtaignier, parasol rouge.
- La vallée est en fond sur 4 photos (01, 02, 03, 04).
- Résolution : la plus grande largeur utile est 1 279 px (07). Aucun plein écran à 1 440 px n'est possible sans agrandissement.

### Hypothèses de design
- Un héros plein cadre agrandirait les photos et ferait ressortir leur qualité de téléphone. Un cadre plus petit et dessiné les mettrait en valeur.
- L'affiche est la seule pièce graphique faite par le lieu lui-même : la prolonger rendrait le site reconnaissable au premier coup d'œil pour un habitué.
- Sans prix ni liste, la carte tient en quatre lignes : elle doit se lire comme une ardoise ou une affiche, pas comme un tableau de menu vide.

## Trois directions

### 1. « L'affiche au trait » : objet `photos/05-terrasse-mur-pierre.jpg` (bâche) + `photos/12-logo.png`
- Concept : le site est la bâche. Une feuille blanche, un trait vert d'un seul poids, des petites capitales dessinées, et l'**arche** de l'affiche comme fenêtre sur les photos : on regarde la terrasse et la vallée à travers l'arche, comme sur le dessin.
- Système : fond blanc de bâche (pas de crème). Encre verte tirée du logo (#687C42) pour les traits, vert plus sombre pour le texte. Gris de pierre en surface secondaire. Titres en petites capitales manuscrites (proches du lettrage de la bâche), texte courant en sans-serif ronde et lisible. Ornements limités aux éléments du dessin : arche, nuage, trait de sol.
- Public : les habitués reconnaissent l'affiche, les nouveaux visiteurs y lisent « fait main, familial, imparfait » (valeur déclarée dans les données).
- Risques : le manuscrit peut faire « carte de vœux » s'il dépasse les titres. Les arches en CSS sont à la mode : elles doivent rester l'arche du dessin (deux traits décalés, base posée au sol), pas un simple arrondi.
- Conséquences : les photos restent à une taille modérée dans l'arche, ce qui convient à leur résolution. La carte peut être écrite comme sur une affiche.

### 2. « Le tableau des horaires » : objet `site-actuel/horaires-2026.jpg`
- Concept : la grille de l'affiche des horaires devient la structure du site. Filets noirs épais, cellules, et les trois pictogrammes (apéro vert, « MAISON » orange, « LOCAL » bleu) en légende de toute l'offre.
- Système : noir, blanc, trois couleurs de code. Sans-serif géométrique comme sur l'affiche. Tableaux à filets de 3 px.
- Public : très lisible pour qui veut juste savoir quand venir.
- Risques : la répartition « MAISON / LOCAL » par jour n'est pas dans `donnees.json` (seul l'apéro est daté) : la grille aurait des cases vides ou non fondées. Les photos n'ont aucun rôle dans un système de tableau, et le site tournerait au formulaire administratif.

### 3. « Le parasol rouge sur la vallée » : objet le parasol de `photos/01-terrasse-parasol-vue.jpg` et `photos/02-planchette-table-vue.jpg`
- Concept : la ligne d'horizon de la vallée comme axe de mise en page, des bandes panoramiques, le rouge du parasol comme seul accent, et les lattes des chaises en motif rayé.
- Système : bleu ciel, vert, rouge parasol. Bandes 21:9, grande typographie horizontale.
- Risques : un parasol rouge et une vue panoramique pourraient servir à n'importe quelle terrasse avec vue. **Éliminée par la règle de singularité.** Les bandes panoramiques demandent en plus des photos larges de haute résolution que nous n'avons pas (agrandissement).

## Comparaison et choix (remplace « stop for approval »)
| Critère | 1. Affiche au trait | 2. Tableau des horaires | 3. Parasol rouge |
|---|---|---|---|
| Singularité (seul ce lieu peut l'avoir) | Forte : dessin et lettrage propres au lieu, vus deux fois sur place | Forte : pictogrammes propres au lieu | Faible : éliminée |
| Faisabilité avec les photos | Bonne : l'arche cadre les photos portrait (02, 05) sans agrandir | Faible : les photos n'ont pas de place dans la grille | Mauvaise : bandes larges = agrandissement |
| Lisibilité de la carte (4 lignes, sans prix) | Bonne : une liste d'affiche, courte et assumée | Bonne pour les horaires, mais la grille par jour n'est pas fondée sur les données | Neutre |

**Recommandation retenue : direction 1, « L'affiche au trait ».** C'est la seule qui satisfait les trois critères. Rien n'est emprunté aux deux autres : même les horaires sont écrits au trait vert comme le reste, sans les filets noirs de l'affiche des horaires.

Ce que les preuves manquantes empêchent de décider : un lettrage exact (la police de la bâche est inconnue, on utilise une police libre proche) et une couleur d'accent secondaire (aucune charte).

## Principes d'implémentation (repris en tête du DESIGN.md)
- Typographie : petites capitales manuscrites (Amatic SC, la plus proche du lettrage de la bâche) seulement pour les titres et le nom, jamais en dessous de 32 px ni pour du texte courant. Texte courant en Figtree, ronde et monoline comme le trait. Pas de mot isolé en italique ni en couleur.
- Couleur : blanc de bâche (#FFFFFF) en fond, vert du logo (#687C42) pour les traits et les grands titres, vert sombre (#3F4C25) pour le texte, gris de pierre (#E8E5DE) et pierre sombre (#34312B) en surfaces secondaires. Pas d'autre teinte : la couleur vient des photos.
- Espacement : marges larges comme sur une affiche. Le contenu est posé sur un « trait de sol » (filet vert à la main) plutôt que dans des boîtes. Aucune carte arrondie.
- Images : photos portrait dans l'arche à deux traits (ratio 2:3), photos de paysage en 16:9 sous un simple filet, jamais plein écran, jamais au-delà de largeur native / 1,2. Là où il n'y a pas de photo, le dessin du logo ou un élément du dessin (nuage, maison) sert de substitut.
- Hiérarchie : nom en très grand au trait, puis l'information utile (jours et heures, téléphone) avant toute ambiance. Un seul héros par page.
