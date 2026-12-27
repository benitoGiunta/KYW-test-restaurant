# Champs Elysées · raw-skills · direction

Skill : `website-art-direction` (lu et appliqué ; l'étape « stop for approval » est remplacée par la consigne « décide, note tes hypothèses »).

## Cadre
- Site : brasserie Champs Elysées, avenue Albert Ier 149, 5000 Namur. 4 pages + 404 : accueil, carte, maison, infos.
- Public : habitués du quartier (hôpital, avenue), familles (carte « djônes »), groupes (réservation Zenchef, téléphone au-delà de 10).
- Décision : une direction tirée d'un objet réel de la salle, qui devient le système graphique (R1).
- Preuves visuelles : `photos/01` à `14`, `site-actuel/desktop-haut.png`, `dossier.md` (matière seulement ; faits = `donnees.json`).

## Audit
### Observations
- Salle refaite en 2025 : boiseries blanches moulurées à **médaillons verts** en forme de stade vertical (`03-salle-banquette.jpg`, `05-salle-tables-dressees.jpg`, `06-salle-banquette-lampe.jpg`), banquettes capitonnées bleu pétrole à côtes verticales, sets de table ovales en cuir cognac, suspensions globe laiton.
- Façade (`01-facade.jpg`) : rez-de-chaussée bleu nuit, étage blanc, enseigne script laiton « Champs Elysées ».
- Logo (`13-mascotte-bouteille.png`) : capitales condensées vert forêt aux terminaisons arrondies, à capitales ornées (C, É) ; sous-titre « bistro convivial » en bas-de-casse espacées.
- Mascotte (`14-mascotte-orange.png`) : serveur au trait orange, une coupe et une bouteille.
- Site actuel : motif d'éventails vert/orange, bulle crème, Montserrat, carte en PDF seulement, widget Zenchef qui couvre le contenu en mobile.
- Photos : 11 en 800 × 1200 (portrait), une seule paysage large (`05`, 2560 × 2214).
### Hypothèses
- Les médaillons sont l'élément le plus propre à CE lieu (les éventails et la mascotte relèvent de la communication, pas de la salle).
- Le public lit la carte au téléphone avant de venir : la carte HTML doit battre le PDF.

## Trois directions
1. **La boiserie à médaillons** (objet : panneaux moulurés à médaillons verts, `03`, `05`, `06`). Le site est un mur de boiserie : les photos s'ouvrent dans des médaillons, les titres sont posés dans des cartouches moulurés, les sections sont séparées par une frise de médaillons, la carte est rangée dans des panneaux.
2. **La banquette capitonnée et le set de table** (objet : banquette pétrole à côtes, sets ovales cognac, `05`, `02`). Fonds à côtes verticales, prix et plats posés sur des ovales cognac comme des couverts dressés.
3. **L'enseigne de façade** (objet : enseigne script laiton sur bandeau bleu nuit, `01`). Bandeau de façade en en-tête, lettrage laiton, vitrines comme cadres photo.

Élimination : la direction 3 pourrait servir à n'importe quelle brasserie à enseigne script (singularité faible) et l'enseigne n'existe qu'en photo de 800 px. La direction 2 est très propre au lieu mais ses formes (ovale, côtes) donnent un fond et une pastille, pas un système de mise en page complet.

## Choix motivé
| Critère | 1 Médaillons | 2 Banquette | 3 Enseigne |
|---|---|---|---|
| Singularité (n'appartient qu'à cette salle) | forte | forte | moyenne |
| Faisabilité avec les photos (portrait 800 px) | forte : le médaillon est vertical, comme les photos | moyenne | faible |
| Lisibilité de la carte | forte : un panneau par famille | moyenne | moyenne |
| Aptitude à devenir un système (R1) | masque, cartouche, frise, panneau | fond, pastille | bandeau |

**Retenue : direction 1, la boiserie à médaillons**, enrichie de deux matières de la direction 2 (côtes de banquette en fond sombre, ovale cognac pour l'action principale).

Concept en une phrase : *depuis 1984 avenue Albert Ier, on mange entre des boiseries à médaillons verts ; le site est cette boiserie.*

Objet directeur : `data/restaurants/champs-elysees/photos/05-salle-tables-dressees.jpg` (médaillons visibles en entier, en rangée), appuyé par `03` et `06`.

Refero (exécution, après le choix) : références de boiseries et de « paneling » éditorial consultées dans les références embarquées de la skill (sans MCP) ; retenu : panneaux en relief par double filet clair/sombre, jamais de bordure plate unique.
