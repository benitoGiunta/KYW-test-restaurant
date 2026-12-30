# Ko Lanta (Wépion) · variante raw-skills · direction

Méthode : `website-art-direction` (SKILL.md lu dans `agents/variante-raw-skills/skills/`, l'installation dans `~/.claude/skills/` a été refusée par le mode auto de la session). Faits : `data/restaurants/kolanta/donnees.json` seulement ; photos, `site-actuel/` et `dossier.md` = matière visuelle.

## Cadre
Site vitrine 4 pages + 404 (accueil, carte, maison, infos) pour un restaurant thaïlandais / asian fusion, chaussée de Dinant 717 à Wépion. Public : familles et habitués du sud namurois, passants de la N92. Décision : réserver par téléphone (seul canal réel), lire la carte (56 plats numérotés, 2 menus).

## Audit
Observations (preuves) :
- Enseigne bordeaux à arche dorée de temple thaï (fronton pointu, volutes en flammes aux épaules), lettres fines « KO LANTA », baseline « Restaurant Thaïlandais • Asian Fusion » : `photos/07-enseigne-ko-lanta.jpg`, reprise en plaque sur la façade en pierre `05-facade-entree.jpg` et gravée sur la porte vitrée.
- Salle claire : murs en stuc gris perle, sol en grandes dalles ardoise, tables en chêne, fauteuils cuir terracotta et gris, serviettes bordeaux, statue thaïe dorée au fond : `01`, `02`, `04`. Baie vitrée sur la verdure : `03`.
- Assiettes sombres émaillées (bleu nuit, brun irisé) sur sets cuir brun : `08`, `11`, `12`, `14`, `15`.
- Site actuel : gabarit Colorlib bleu nuit et or, carte en image JPEG non lisible, capitales espacées (`site-actuel/desktop-haut.png`).
- Carte : chaque plat porte un numéro (1 à 53a) ; les currys se déclinent en poulet / bœuf / scampi / canard.

Hypothèses de design :
- L'arche dorée est le seul signe propre au lieu ; elle peut devenir masque, cadre et séparateur sans rien inventer.
- La carte numérotée et déclinée par protéine se lit mieux en matrice qu'en liste.
- Le bleu nuit du site actuel ne vient pas du lieu (l'enseigne et les serviettes sont bordeaux) : il est abandonné.

## Trois directions
1. **L'arche d'or** (objet : arche dorée de l'enseigne, `07-enseigne-ko-lanta.jpg`, `05-facade-entree.jpg`). Chaque page passe sous l'arche : les photos de tête sont taillées dans sa silhouette, les plaques bordeaux à double liseré d'or portent menus et appels, la pointe de l'arche sépare les sections, les numéros de la carte sont gravés dans de petites arches. Voix d'affiche à empattements évasés (Marcellus) contre une linéale géométrique fine (Jost), comme le lettrage de l'enseigne.
2. **Le set de cuir et l'assiette sombre** (objet : set de table cuir brun en goutte + assiette émaillée, `12-plat-scampis-legumes.jpg`, `15-plat-canard-orange.jpg`). Pages composées comme des tables vues de dessus, plats posés sur des sets en goutte. Risque : quatre photos sur neuf seulement en vue plongeante ; la forme « set en goutte » vaut pour beaucoup de restaurants.
3. **Le fauteuil terracotta** (objet : fauteuils cuir terracotta et gris de la salle, `02-salle-banquette.jpg`). Courbes de dossier, coutures, bichromie terracotta / gris. Risque : objet de mobilier banal, transposable à n'importe quelle brasserie ; ne sert pas la carte.

Élimination : la direction 3 pourrait servir à un autre restaurant (refusée, R1). La direction 2 aussi en partie.

## Choix
| Critère | 1 Arche | 2 Set | 3 Fauteuil |
|---|---|---|---|
| Singularité (propre à Ko Lanta) | forte : enseigne unique, nom écrit dessous | moyenne | faible |
| Faisabilité avec les photos | 2 photos de l'objet entier + 14 photos à tailler | 4 photos en plongée | 2 photos |
| Lisibilité de la carte | plaques et numéros en arche, matrice lisible | moyenne | faible |
| Système de composants (R1) | masque, plaque, pointe-séparateur, numéro gravé, semaine d'arches | set, assiette | couture, courbe |

**Retenue : 1, « L'arche d'or ».** Phrase : *Ko Lanta s'annonce chaussée de Dinant par une arche dorée sur une plaque bordeaux ; le site entier passe sous cette arche.*
Objet directeur : l'arche dorée de l'enseigne, `data/restaurants/kolanta/photos/07-enseigne-ko-lanta.jpg` (montrée en entier sur la page maison).

Refero (exécution) : non téléchargé dans cette session (téléchargements hors dépôt refusés par le mode auto) ; références d'exécution remplacées par l'observation directe des photos. À reprendre en phase 2 si l'outil est disponible.

## Principes d'implémentation
- Typographie : Marcellus (affiche, capitales et titres, évasée comme un lettrage gravé) ; Jost (lecture, 400-600, capitales espacées pour les étiquettes comme « KO LANTA » de l'enseigne).
- Couleur : bordeaux de la plaque, or de l'arche (accent unique), crème du stuc ; ardoise du sol en troisième fond.
- Espacement : sections hautes, arches centrées ou décalées, jamais de grille de cartes.
- Imagerie : photos de tête dans l'arche-masque, plats dans de petites arches, aucun filet autour des photos.
- Hiérarchie : h1 en Marcellus ≥ 88 px à 1440, une seule échelle extrême par page, prix toujours plus petits que les noms.
