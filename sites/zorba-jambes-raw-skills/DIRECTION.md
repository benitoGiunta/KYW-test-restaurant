# Le Zorba (Jambes) · direction raw-skills

Skill appliquée : `website-art-direction` (lue depuis `~/.claude/skills/`, pas d'arrêt pour approbation : mode agent, décision notée ici).

## Cadre
- Site : Le Zorba, restaurant grec familial de Jambes, « Depuis 1972 ». 5 pages : accueil, carte, maison, infos, 404.
- Public : habitués du quartier, familles, clients du soir et de l'emporter ; décision : réserver par téléphone ou commander à emporter.
- Faits : `donnees.json` seulement. Matière visuelle : `photos/` (9), `site-actuel/`, flyer `carte-img/carteA4_Page_1.png`.

## Audit
Observations (vues sur les fichiers) :
- `01-facade-soir.jpg` : façade de briques la nuit ; des **tubes néon bleus** suivent les arêtes de la maison (toit, angles, fenêtres) et dessinent l'enseigne script « Le Zorba ». Jardinières de géraniums rouges sous chaque fenêtre. Vitrophanie d'une agence voisine à droite (à recadrer).
- `02-salle.jpg` : nappes rouges sur nappes blanches, bar à colonnes et fronton blanc « à l'antique », murs saumon.
- `03`, `05`, `06` : la nappe orangée à motif de fleurs de lys sous les assiettes ; assiettes blanches carrées ; photos de plats nettes (Fuji, 2400 px).
- Flyer : « LE ZORBA / DEPUIS 1972 » en capitales géométriques très larges, bleu roi sur blanc, bandeaux bleu ciel.
- Site actuel : WordPress générique, carte en images, aucune identité propre au-delà de la photo de façade.

Hypothèses de design :
- Le néon bleu est la seule chose que l'on reconnaît du trottoir : c'est la signature la plus forte et la plus propre au lieu.
- Les capitales larges du flyer sont la voix « officielle » de la maison depuis longtemps.
- La nappe orangée est la matière chaude qui répond au bleu froid du néon.

## Trois directions
1. **Le contour néon** (objet : les tubes néon bleus de la façade, `01-facade-soir.jpg`). Le site se dessine comme la façade la nuit : une ligne bleue lumineuse suit les arêtes des blocs (toit, angles, fenêtres), sur un fond nuit. Composants : profil de toit, fenêtre à jardinière, enseigne lumineuse. Aucun autre restaurant de Namur n'a cette façade tracée.
2. **La nappe à fleurs de lys** (objet : la nappe orangée, `03`, `05`, `06`). Site chaud, terre cuite, motif de lys en trame, assiettes blanches en découpe. Risque : motif décoratif qui pourrait habiller n'importe quelle taverne ; lisibilité de la carte sur motif.
3. **Le fronton du bar** (objet : le bar à colonnes et fronton blanc, `02-salle.jpg`). Titres posés sous un fronton, colonnes comme séparateurs. Risque fort de cliché « grec antique » valable pour tout restaurant grec : **éliminée** (critère de singularité).

## Choix (critères écrits)
| Critère | 1 Néon | 2 Nappe | 3 Fronton |
|---|---|---|---|
| Singularité (propre à CETTE maison) | fort : façade unique | moyen | faible (éliminée) |
| Faisabilité avec les photos | la façade est une bonne photo (2084 px, q4) | bonnes photos de plats sur nappe | une photo |
| Lisibilité de la carte | carte sur fond clair, néon réservé aux titres | carte sur motif : risque | correct |
| Système de composants (R1) | ligne, masque, enseigne, séparateur : naturel | trame seulement | colonnes seulement |

**Retenue : 1, le contour néon**, avec la nappe (direction 2) comme **matière** secondaire (bandeau chaud, R9).

Concept en une phrase : *la nuit, la maison du Zorba est dessinée au néon bleu ; le site est tracé de la même ligne.*

Objet directeur : les tubes néon bleus qui suivent les arêtes de la façade, fichier `data/restaurants/zorba-jambes/photos/01-facade-soir.jpg`.

Refero / socle D : non téléchargés dans cette phase (hypothèse de sobriété, voir ETAT.md) ; l'exécution suit DESIGN.md.
