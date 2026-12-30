# Novobel · raw-skills · direction (website-art-direction)

## Cadrage et limites des preuves
- Site : novobel (slug du lot restaurants). **Novobel n'est pas un restaurant** : `donnees.json` le décrit comme une entreprise de construction et rénovation (Namur, rue Emile Cuvelier 14 bte 1). Décision prise sans question (consigne « décide, note tes hypothèses ») : produire la maquette d'une **entreprise de rénovation**, les rubriques restaurant étant transposées (carte → métier, histoire → maison, infos → contact). La décision d'écarter le slug reste au porteur.
- Pages : accueil, métier, projets, maison, contact, 404.
- Preuves visuelles : `photos/` (14 fichiers), `site-actuel/` (captures Wix), `dossier.md`.
- Faits : `donnees.json` (nom, baseline, adresse, téléphone, e-mail, Facebook, valeurs, administrateurs, noms des 4 projets). **Hypothèse documentée** : `donnees.json` n'a ni services ni description des projets (champ restaurant vide) ; les intitulés des services et la transformation de chaque projet sont repris des affirmations du site du client citées dans `dossier.md` (« rénovation complète, gros œuvre, finitions, installations techniques », « de l'étude à la remise des clés », Astrid : bureaux en 4 appartements, etc.). Rien d'autre n'en est tiré. « 25 ans » et « 2019 » se contredisent : aucun des deux n'est affiché (R14). Pas d'horaires, pas d'avis, pas de prix.

## Audit de l'existant
Observations :
- Logo net (`photos/02-site.png`) : à gauche un **profil en équerre extrudé** gris (#4D4D4D, perspective isométrique, arêtes coupées à 45°), traversé par un **trait jaune en marche d'escalier** (#E6DA09) ; à droite « NOVOBEL » en capitales serif grasses et « Construction & Rénovation » en sans fin.
- Site Wix : logo centré, menu minuscule, héros photo d'ouvrier (stock) avec « NOVOBEL » jaune fin illisible sur le ciel, chat Wix.
- Photos : 09 (coin repas rénové, 2048 px, nette) et 08 (cuisine noire, îlot marbre, 736 px seulement) sont les seules montrant un résultat ; 14 (peinture sous combles) correcte ; 01, 03, 05, 12 : chantier, probablement stock ; 10 et 11 filigranées, 07 inutilisable, 13 hors sujet.
Hypothèses :
- Le public (propriétaires, investisseurs qui divisent des bâtiments en appartements, cf. noms de projets) cherche une preuve de sérieux et un contact direct.
- Le jaune du logo est la seule couleur propre à Novobel ; le gris anthracite et le blanc des intérieurs rénovés complètent.

## Trois directions (chacune sur un objet réel)
1. **Le profil du logo** (`photos/02-site.png`). L'équerre extrudée devient masque d'image à pan coupé, plaque de titre à arête en relief et trame isométrique ; la marche jaune devient séparateur, souligné du titre et escalier des services. Singulier : ce dessin n'appartient qu'à Novobel.
2. **L'îlot de marbre** (`photos/08-site.jpg`). Veinage du marbre en matière, blocs noirs mats. Rejet : la photo fait 736 px (affichage max 490 px), elle ne peut porter un système ni un héros ; le marbre noir/blanc servirait n'importe quel cuisiniste.
3. **Le miroir doré à rayons** (`photos/09-site.jpg`). Cercle doré en motif d'ouverture. Rejet : objet de décoration du client final, pas de l'entreprise ; transposable à tout décorateur.
Éliminée d'office : bandes de chantier jaune-noir (valable pour toute entreprise du bâtiment).

## Comparaison et choix
| Critère | 1 Profil | 2 Îlot | 3 Miroir |
|---|---|---|---|
| Singularité (propre au lieu) | forte (logo) | faible | faible |
| Faisabilité avec les photos | forte (CSS/SVG, aucune photo requise) | faible (736 px) | moyenne |
| Lisibilité de la « carte » (services) | forte (escalier de 4 marches) | moyenne | moyenne |
| Aptitude à devenir un système (R1) | 5 composants | 2 | 1 |
**Retenue : direction 1, « Le profil ».** Phrase : *Novobel signe d'une équerre extrudée traversée d'une marche jaune : le site se construit avec ces deux pièces, du plan au volume.*
Objet directeur : le symbole du logo, `data/restaurants/novobel/photos/02-site.png` (visible en entier dans l'en-tête et le pied).

## Refero (exécution)
Références embarquées de `refero_skill` @ 89174b8 consultées (sans MCP, donc sans galerie d'exemples) : `craft-details.md` (focus `:focus-visible` visible, dimensions d'image déclarées, cibles tactiles), `typography.md`, `anti-ai-slop.md`. Retenu pour l'exécution : focus en contour jaune épais sur fond sombre et anthracite sur fond clair, images toutes dimensionnées (astro:assets), cibles ≥ 44 px, pas de cartes arrondies ombrées. Cartouche de plan et numérotation en petites capitales : choix propres à la direction, sans référence Refero.

## Principes d'implémentation
- Typographie : serif grasse (Libre Baskerville 700, écho du « NOVOBEL » du logo) pour l'affiche ; sans humaniste (Figtree) pour la lecture, écho du « Construction & Rénovation ».
- Couleur : plâtre #F2F0EB, anthracite #262626, béton #DAD7D0 ; accent unique jaune logo #E6DA09, toujours avec texte anthracite.
- Espacement : grille de 12 colonnes, pas de 8 px, sections hautes et respirantes.
- Image : toutes les photos dans le masque Équerre (pan coupé à 45°), jamais de filet.
- Hiérarchie : un seul effet d'échelle extrême par page, la marche jaune comme repère de lecture.
