# Direction : Les Terrasses du Prince (raw-skills)

Skill : `website-art-direction` (lue et appliquée à la lettre ; l'étape « Stop for approval » est remplacée par la consigne « décide, note tes hypothèses »).

## Cadre et limites
- Pages : accueil, carte, maison (histoire), infos (venir, réserver), 404 de marque.
- Public : clientèle de brasserie de Gembloux et des environs, lunch de semaine, repas du soir, groupes et entreprises.
- Preuves visuelles : `photos/` (12 photos pro de déc. 2025, 2 logos), `site-actuel/` (captures), `dossier.md`. Faits : `donnees.json` seul.
- Manques : aucune photo de terrasse, aucune photo de façade, pas de photo nominative d'un plat de la carte.

## Audit de l'existant
Observations :
- Le site actuel est un one-page WordPress : héros sur photo de salle, bulle grise, logo clair peu lisible sur la photo, carte en PDF seulement, popup.
- Les photos montrent toutes le même mur : papier peint floral sombre (fleurs, oiseaux, feuillage vert) sur fond brun nuit (`09-table-fleurs-jaune.jpg`, `11-gembloux-2.jpg`, `05`, `07`, `08`).
- Autres objets : luminaires linéaires dorés en grille au plafond (`01-salle-longue.jpg`), banquettes et chaises en velours cognac (`02`, `03`), chaises moutarde (`09`), casier à vin en tubes chromés (`04`).
- Logo réel : médaillon gris « T » + « LES TERRASSES / du Prince » en capitales et script, encre sombre sur fond transparent (`00-logo.png`).
Hypothèses :
- Le papier peint est l'élément que les clients retiennent (les photos pro le cadrent presque toutes).
- Les photos portrait 1350 × 2400 ont le format d'un lé de papier peint : une bande haute et étroite.

## Trois directions (chacune sur un objet réel)
1. **Le mur tapissé** (objet : le papier peint floral, `11-gembloux-2.jpg`, `09-table-fleurs-jaune.jpg`). Le site est posé comme un papier peint : bandes verticales (lés) qui portent la matière florale et les photos portrait, raccords décalés entre sections, titres sur une « bordure » nuit comme sur le mur sombre. Gloock (sérif à fort contraste, gravure botanique) + Manrope.
2. **La rampe dorée** (objet : les luminaires linéaires du plafond, `01-salle-longue.jpg`). Grille de filets dorés qui structure les pages, index de carte en traits de lumière, fond crème du plafond. Risque : sur une page sans photo, on obtient une grille de filets qui pourrait servir à n'importe quelle brasserie contemporaine.
3. **Le velours cognac** (objet : banquettes, `02-salle-banquettes.jpg`, `03-salle-fenetre.jpg`). Formes capitonnées arrondies, aplats cognac. Risque : peu de composants tirés de l'objet (un arrondi), fort risque de site « chaleureux » générique.

Élimination : la direction 3 pourrait habiller tout restaurant à banquettes ; elle est écartée. La 2 reste comme composant secondaire.

## Choix motivé
| Critère | 1. Mur tapissé | 2. Rampe dorée | 3. Velours |
|---|---|---|---|
| Singularité (propre à ce lieu) | forte : le mur est sur 6 photos sur 12 | moyenne | faible |
| Faisabilité avec les photos | portraits = lés, matière recadrable (`le-papier-peint.jpg`) | bonne | bonne |
| Lisibilité de la carte | carte sur crème, lé en marge seulement | très bonne | bonne |
| Système de composants (R1) | Lé, Raccord, Bordure de titre (+ Rampe) | filets seuls | arrondi seul |

**Retenue : 1, le mur tapissé**, avec la rampe dorée du plafond comme quatrième composant (filets, index).
Concept en une phrase : *à Gembloux, la brasserie dont tous les murs sont tapissés de fleurs et d'oiseaux ; le site est posé lé après lé, comme ce papier peint.*
Objet directeur : le papier peint floral, fichier `data/restaurants/terrasses-du-prince/photos/11-gembloux-2.jpg` (bande droite recadrée en `src/assets/photos/le-papier-peint.jpg`) et `09-table-fleurs-jaune.jpg` (frise `frise-papier-peint.jpg`).

Refero : non téléchargé dans cette phase (sobriété, 40 réponses) ; l'exécution s'appuie sur les photos du lieu.
