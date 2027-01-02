# Direction · L'Atelier Terroirs · raw-skills

Skill appliquée : `website-art-direction` (copie figée du harnais). Pas d'arbitrage humain en phase de test : le choix est fait ici sur critères écrits.

## Cadre et limites
- Pages : accueil, carte, l'Atelier (esprit du lieu), infos pratiques, 404.
- Public : clientèle locale (Floreffe, Namur), midi de semaine, soirées jeudi à samedi, comptoir à emporter, entreprises (salles).
- Faits : `donnees.json` seulement. Aucune histoire, aucun chef, aucun avis, aucune photo de plat de la carte.
- Matière visuelle : `photos/` (20 fichiers), `site-actuel/`, `dossier.md`.

## Audit
Observations
- Logo `16-logo.png` : mascotte moulin à poivre + « L'Atelier » en serif vert `#495f4c` + « Terroirs » en serif italique terracotta `#b47960` ; corps du moulin en bois `#c7ad8d`, encre `#3c3b35`.
- Quatre illustrations de la mascotte (`17` chef, `18` vin, `19` café, `20` Noël), même trait, même palette.
- Vrais moulins à poivre en bois posés sur les tables : `02-terrasse.jpg` (au centre, à côté des verres) et `03-table-dressee.jpg` (à côté de la salière).
- Comptoir en carreaux verts émaillés et tabourets terracotta (`01-bar-salle.jpg`, 1200 px seulement).
- Banquette vieux rose, set de table vert d'eau, chêne clair (`03`, `04`, `05`).
- Site actuel : vert profond en barre, terracotta, crème ; serif pour titres, sans-serif pour texte.
Hypothèses
- Le moulin (mascotte ET objet de table) est le seul élément qui distingue ce lieu des brasseries voisines ; le carreau vert est un motif de bar courant.
- Les photos de salle sont bonnes (qualité 4), les autres moyennes ; aucune ne montre un plat de la carte, la planche `04` excepté.

## Trois directions
1. **Le moulin à poivre** (objet : mascotte `16`/`17` et moulins de table `02`, `03`). Le site est « tourné » comme le bois du moulin : images découpées en silhouette de fût à tête ronde, bagues tournées comme filets de titre, mouture de poivre comme matière et séparateur, la mascotte comme guide d'une page à l'autre. Propre au lieu : la mascotte est leur signe.
2. **Le comptoir de carreaux verts** (objet : comptoir `01`). Grille de carreaux verticaux émaillés comme trame, reflets, tabourets terracotta en pastilles. Risque : photo source à 1200 px, motif générique de bar (un autre site du dépôt l'utilise déjà) : éliminée comme non singulière.
3. **L'étiquette de barquette** (objet : pastille ronde « L'Atelier Terroirs » collée sur les barquettes `11`). Prix et rubriques en pastilles rondes, fiches de comptoir. Risque : parle du seul comptoir à emporter, pas du restaurant ; photos `11`/`12` moyennes.

## Choix
| Critère | 1 Moulin | 2 Carreaux | 3 Étiquette |
|---|---|---|---|
| Singularité | forte (mascotte propre) | faible | moyenne |
| Faisabilité avec les photos | `02` 1920 px + `03` 1357 px, moulin visible | `01` 1200 px seulement | `11` moyenne |
| Lisibilité de la carte | bagues = rubriques nettes | bonne | pastilles chargées |
| Système de composants (R1) | fût, bagues, mouture, guide | trame seule | pastille seule |

**Retenue : 1, le moulin à poivre.** Phrase : « À L'Atelier Terroirs, le moulin à poivre est à la fois sur chaque table et dans l'enseigne : le site est tourné dans son bois. »
Objet directeur : le moulin en bois, `data/restaurants/atelier-terroirs/photos/02-terrasse.jpg` (moulin sur la table) et `16-logo.png` (mascotte).

Refero : non téléchargé (voir DESIGN.md, « Outils raw-skills »), l'exécution suit les principes ci-dessous.

## Principes d'implémentation
- Typographie : Young Serif (voix d'affiche, serif chaleureuse proche de « L'Atelier » du logo) ; Switzer (voix de lecture, sans-serif neutre).
- Couleur : vert du logo, terracotta du logo, bois du moulin, crème, encre.
- Espacement : sections hautes, marges généreuses ; bagues comme respirations.
- Image : fût (silhouette du moulin) pour les photos de tête ; petites photos en rectangle arrondi sans filet.
- Hiérarchie : h1 très grand, une seule échelle extrême par page ; prix jamais plus grands que les plats.
