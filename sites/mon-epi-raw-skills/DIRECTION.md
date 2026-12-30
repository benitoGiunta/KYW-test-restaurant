# Direction artistique : Monepi Boulangerie (variante raw-skills)

Skill appliquée : `website-art-direction` (lue depuis `~/.claude/skills/`). Pas d'arrêt pour approbation : mode agent sans question, choix noté ici.

## Cadre et limites des preuves
- Site : vitrine d'une **boulangerie artisanale** de Loyers (Namur), pas un restaurant : pas de salle, pas de réservation de table. Action réelle : appeler pour commander ou réserver des pains (donnees.json, `reservation.outil`).
- Pages : accueil, carte (pains et viennoiseries), le four et le moulin (histoire), infos pratiques, 404.
- Preuves visuelles : 24 photos + logo (`data/restaurants/mon-epi/photos/`), captures du site actuel (`site-actuel/`), `dossier.md` (visuel seulement).
- Manques qui limitent : horaires connus pour le seul vendredi ; aucune photo de la façade ni de la boutique ; aucune photo de la meunerie ; année du four contradictoire (non affichée).

## Audit du site actuel
Observations :
- Thème WordPress de démonstration, slider, palette ocre (#e8b370 environ) sur blanc, texte gris, sans-serif géométrique.
- Logo noir et or : une **coupole de four** (dôme, cheminée fumante, bouche en arc) traversée d'un épi, « MONEPI » en capitales à empattements contrastés, « BOULANGERIE » en capitales espacées.
- Photos de bonne qualité, deux familles : le four à bois (voûte de briques incandescente, flammes, bouche) et les produits détourés sur fond noir ou posés sur claie en bois.

Hypothèses de design :
- Le four est le vrai sujet du lieu : il est dans le logo, dans 9 photos sur 24 et dans le récit (four à bois breton). Le site actuel ne l'exploite qu'en slider.
- Les fonds noirs des photos produits permettent un fond « suie » continu sans détourage.
- La carte (29 produits) est lisible si elle garde ses familles et ses compositions de farine.

## Trois directions, chacune sur un objet réel
1. **La bouche du four** — objet : la bouche en arc et la voûte de briques du four à bois breton (`06-four-flammes-large.jpg`, `07-voute-four.jpg`, `08-four-facade.jpg`, et le dôme du logo `25-logo.jpg`). Système : masque d'image en arc (« bouche »), rangs de briques appareillés comme séparateurs, anneaux de voûte derrière les titres, lueur de braise comme accent. Risque : trop sombre ; parade : sections farine claires en alternance.
2. **La claie en bois** — objet : la claie à lattes où refroidissent les pains (`15-pain-seigle.jpg`, `16-pains-ronds.jpg`, `17-pains-rustiques.jpg`). Système : lattes comme grille de carte, rythme de barres verticales, étiquettes posées sur latte. Risque : une claie de boulanger existe partout ; le système resterait valable pour une autre boulangerie.
3. **La grigne du pain** — objet : l'entaille de lame sur les pains ronds (`01-pains-ronds-sortie-four.jpg`, `16-pains-ronds.jpg`). Système : entailles obliques comme séparateurs et soulignés, découpes de photos en losange. Risque : motif décoratif sans lien avec ce qui distingue Monepi (four à bois, moulin) ; générique aussi.

Éliminées : 2 et 3 pourraient servir à n'importe quelle boulangerie artisanale. La 1 est tirée du fait distinctif du lieu (four à bois breton, présent dans le logo).

## Comparaison
| Critère | Bouche du four | Claie | Grigne |
|---|---|---|---|
| Singularité (propre à Monepi) | forte : logo + four breton | faible | faible |
| Faisabilité avec les photos | 9 photos du four, produits sur noir | 5 photos | 2 photos |
| Lisibilité de la carte | carte sur fond farine, repères en arc | bonne | bonne |
| Aptitude au système (R1) | arc, briques, voûte, braise : 4 composants | 2 | 2 |

## Choix
**Direction 1, « La bouche du four ».** Concept en une phrase : *chez Monepi, tout passe par la bouche du four à bois breton, alors chaque page s'ouvre et se lit à travers elle.*
Objet directeur : la bouche en arc et sa voûte de briques, photo de référence `08-four-facade.jpg` (bouche entière visible), voûte `07-voute-four.jpg`, dôme du logo `25-logo.jpg`.

## Exécution (Refero, après le choix)
Refero (`referodesign/refero_skill` @ 89174b8) installé au niveau utilisateur pour l’exécution seulement ; en phase 1, seuls ses principes généraux sont appliqués (références embarquées à consulter en phase 2 pour le mouvement et les finitions). Pistes retenues : un seul objet par écran, titres serif contrastés, prix discrets en sans-serif, photographie produit sur noir.
