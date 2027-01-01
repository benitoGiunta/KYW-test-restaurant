# Bos Taurus · raw-skills · direction (phase 1)

Skill suivie : `website-art-direction` (étapes 1 à 5 ; l'étape 6 « approbation » est tranchée par l'agent, consigne « ne pose aucune question »).

## Cadre
- Site vitrine de 5 pages (accueil, carte, la maison, infos, 404) pour un restaurant de viande de bœuf maturée, rue du Lombard 50 à Namur, ouvert du mardi au samedi le soir.
- Public : dîneurs namurois et visiteurs qui cherchent une pièce d'exception et réservent en ligne (Zenchef).
- Faits : `data/restaurants/bos-taurus/donnees.json` seulement. Photos, site actuel et dossier : matière visuelle.
- Limites : ni histoire, ni chef, ni année, ni avis citable, ni baseline. La note Google est marquée « à confirmer » dans `manques` : elle n'est pas affichée (R14).

## Audit
Observations (photos) :
- `16-vache-mur-signatures.jpg` : un mur de carreaux en **cubes isométriques** (motif « tumbling blocks » : faces cuivre clair, cuivre sombre, gris-bleu) couvert de **signatures au feutre** de clients, à côté d'un portrait peint de vache.
- `22-salle-cave.jpg` : le même motif de cubes en mosaïque cuivrée couvre tout un mur de la salle ; arche, suspensions ambrées, cave à vin vitrée.
- `11-salle.jpg`, `14-salle-vache.jpg` : lambris orange cuivré, murs anthracite, banquette cuir brun, chaises velours bleu-gris.
- `03-cote-presentee.jpg` : tablier noir brodé « BOS TAURUS » en capitales romaines espacées, couleur sable, sous deux cornes stylisées.
- `01`, `09` : beurre marqué du même taureau.
- Plats (05, 06, 07, 10, 15, 23, 24, 27) : photos professionnelles 1400 × 840, tables en bois, lumière chaude.
- Site actuel : gabarit Zenchef générique, carte en PDF.

Hypothèses de design :
- Le cuivre et l'anthracite de la salle, plus le gris-bleu des chaises et des cubes, forment une palette propre au lieu.
- Le motif de cubes est l'élément le plus singulier : aucun autre restaurant de Namur ne l'a, et il se décline en géométrie (hexagone, losange, arête en zigzag).
- Les photos à 1400 px limitent l'affichage à ~930 px (R5) : pas de photo à fond perdu 1440, d'où des photos encadrées par une forme.

## Trois directions
1. **Le mur de cubes signé** (`16-vache-mur-signatures.jpg`, `22-salle-cave.jpg`). Le mur de mosaïque en cubes isométriques devient la grille du site : photos masquées en hexagone (silhouette d'un cube), fonds en motif de cubes, séparateurs en arête de cube, titres « inscrits » sur le mur comme les signatures. Risque : motif chargé ; réponse : le motif n'occupe que des bandes et le fond des scènes, jamais derrière un texte long.
2. **Le tablier brodé** (`03-cote-presentee.jpg`). Noir profond, capitales sable espacées, cornes en filet doré. Élégant mais proche de tout steakhouse « premium » : un autre restaurant de viande pourrait le porter en changeant le nom. **Éliminée** (critère de singularité).
3. **La planche ronde** (`24-pieces-boeuf-planche.jpg`, `25`). Cercles de découpe, cartes en disques, prix au poids. Lisible pour la carte, mais la planche ronde est un objet commun à toute boucherie. **Éliminée** (singularité), garde l'idée du prix au kilo mis en évidence.

## Choix : le mur de cubes signé
| Critère | Cubes | Tablier | Planche |
|---|---|---|---|
| Singularité (propre au lieu) | forte : mur réel, signatures des clients | faible | faible |
| Faisabilité avec les photos | 2 photos de l'objet, 8 photos de plats q5 | 1 photo | 2 photos |
| Lisibilité de la carte | carte sur fond clair, motif en bordure | bonne | bonne |
| Système de composants (R1) | hexagone, motif, arête, inscription, cube-prix | logo seulement | disque seulement |

Concept en une phrase : **chez Bos Taurus, les clients signent le mur de cubes cuivrés ; le site est ce mur, et chaque page y inscrit sa part.**

Objet directeur : le mur de carreaux en cubes isométriques, `data/restaurants/bos-taurus/photos/16-vache-mur-signatures.jpg` (visible en entier sur la page « La maison »).

Refero (exécution) : le dépôt Refero est installé (`~/.claude/skills/refero`) ; sans MCP, ses références servent seulement à vérifier l'exécution (grille éditoriale, carte à navigation collante). Aucune référence copiée.
