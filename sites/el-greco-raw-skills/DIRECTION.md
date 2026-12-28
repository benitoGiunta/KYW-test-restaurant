# El Greco · raw-skills · direction (phase 1, 28/12/2026)

Démarche `website-art-direction` (skill du harnais). Pas d'arrêt pour validation : mode autonome, le choix est motivé ci-dessous.

## Cadre et limites des preuves
- Site : 4 pages (accueil, carte, maison, infos) + 404. Public : habitants de Bouge et de Namur qui cherchent une table grecque le soir.
- Preuves visuelles : `photos/05-logo.png` (coup de pinceau aquarelle bleu marine, fond transparent, 489 × 195), `site-actuel/desktop-haut.png` (logo manuscrit « El Greco » bleu marine, bandeau Réservation marine, fond blanc), 3 photos de stock (`01`, `02`, `03` : Cyclades, Santorin, coupole bleue) **qui ne montrent pas le restaurant**.
- Manques : aucune photo de la salle, de la façade, de la terrasse ni des plats. Horaires contradictoires (tous « à confirmer »).

## Audit de l'existant
Observations :
- Le site actuel ouvre sur une photo de stock de Santorin et un « Saveurs grecques » en linéale fine blanche : rien n'y dit Bouge ni El Greco.
- La seule matière propre à la marque est le **lavis bleu** du logo : un coup de brosse sèche, chargé à gauche, effiloché à droite, avec des variations d'eau visibles (`05-logo.png`).
- Palette réelle : bleu marine profond (35,58,97), bleu lavis (58,94,142), bord d'eau (142,171,209), blanc.
- La carte est complète en texte avec prix (63 lignes, boissons comprises) : c'est le vrai contenu du site.

Hypothèses de design :
- Le bleu et blanc « carte postale grecque » est générique : tout restaurant grec peut l'avoir. Ce qui est propre ici, c'est le **geste** du pinceau, pas la couleur seule.
- Sans photo, le site doit tenir par la typographie et une matière réelle (R7).

## Trois directions
1. **Le lavis du logo** (objet : le coup de pinceau aquarelle, `photos/05-logo.png`). Le geste du pinceau devient fond de titre, séparateur, puce, bouton et scène d'accueil. La texture d'eau de l'image est la matière du site. Risque : répétition du même geste ; parade : échelles et usages différents (scène, trait, touche).
2. **La bouteille à la ficelle** (objet : « Vin du patron (bouteille à la ficelle) », ligne de la carte dans `donnees.json`). Ficelle qui relie les sections, étiquettes nouées pour les prix. Singulier, mais **aucun fichier photo** à l'appui et l'objet n'est connu que par une ligne de carte : écarté (critère « fichier photo à l'appui » non tenu, faisabilité faible).
3. **La coupole bleue des Cyclades** (objet : `03-stock-eglise-coupole-bleue.jpg`). Arcs et dômes en masques d'image. **Éliminée** : photo de stock, pas le lieu ; la direction servirait à n'importe quel restaurant grec.

## Choix (critères écrits)
| Critère | Lavis | Ficelle | Coupole |
|---|---|---|---|
| Singularité (propre à El Greco) | forte : c'est l'image de sa marque | forte | nulle |
| Faisabilité avec les photos | l'objet EST le fichier | aucun fichier | stock seulement |
| Lisibilité de la carte | fond clair, lavis en titres seulement | étiquettes encombrantes | neutre |
| Système de composants (R1) | 5 composants (ci-dessous) | 3 | 2 |

**Retenu : le lavis du logo.** Concept en une phrase : *« Le coup de pinceau bleu qui porte le nom d'El Greco écrit tout le site : il porte les titres, souligne les plats et ouvre l'accueil d'un seul geste. »*

Objet directeur : `data/restaurants/el-greco/photos/05-logo.png`, copié tel quel en `public/lavis.webp` (485 × 159 après rognage du vide), visible **en entier** dans l'en-tête de chaque page (marque) et dans la scène d'accueil.

## Stratégie R7 (aucune photo du lieu ni des plats)
Système typographique fort + matière réelle : la voix d'affiche italique posée sur le lavis, sur fond chaux. Les trois photos de stock sont écartées (elles montreraient un lieu qui n'est pas El Greco, R6). Aucun pictogramme agrandi, aucune icône en formes primitives.

## Refero (exécution)
Socle D non téléchargé dans cette phase (budget de 40 réponses) : l'exécution s'appuie sur la règle R1–R20 et la skill `section-layout-systems`. À reprendre en phase 2 si besoin (voir ETAT.md).
