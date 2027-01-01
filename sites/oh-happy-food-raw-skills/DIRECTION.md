# Oh Happy Food · direction (raw-skills, phase 1, 01/01/2027)

Méthode : skill `website-art-direction` (audit → 3 directions → choix sur critères écrits). Pas d'arrêt pour approbation : mode agent, décision prise et motivée ci-dessous.

## Cadre
- Sujet : Oh Happy Food, activité d'animation culinaire de Gwen à Wépion (Namur). **Pas un restaurant** (donnees.json `positionnement`) : ateliers, teambuilding, stages enfants, traiteur, partage de recettes. Pas de salle, pas de carte, pas d'horaires.
- Pages : accueil, ateliers et tarifs (tient lieu de carte), Gwen et sa cuisine (esprit du lieu), infos et réservation, 404.
- Public : parents (ateliers parent-enfant, stages 6-12 ans), entreprises (teambuilding, lunchs), particuliers en groupe privé.
- Action réelle : téléphone +32 498 57 73 21 et formulaire de contact existant (`reservation.url`).

## Audit
Observations (preuves : `photos/`, `site-actuel/desktop-haut.png`) :
- Site actuel Odoo : blanc, sans-serif ronde, bouton jaune-vert, vagues décoratives ; bandeau e-commerce hors sujet.
- Logo `00-logo.png` : pomme en cercle vert pomme (#50b030) et jaune-vert (#e0d020), cuillère et feuille ; mot-symbole en slab serif fin.
- Photos : 30 fichiers, surtout des plats et collations faites maison, cadrées au-dessus, sur assiettes fleuries, faïence bleue, bocaux sur nappe vichy, papier sulfurisé. Aucune photo du lieu.
- `12-croissants-apero.jpg` : une **fiche recette dessinée à la main** au feutre, titre surligné en bleu pâle, étapes numérotées « 1. 2. 3. 5. » posées sur des taches de surligneur jaune, petits croquis, à côté des croissants sur papier sulfurisé.
- Meilleure photo : `30-assiette-legumes-varies.jpg` (qualité 5, 1280 × 1920).

Hypothèses :
- Le métier de Gwen est de transmettre (ateliers, fiches, e-book) : la fiche recette est son objet de travail le plus propre, plus que l'assiette.
- Un site « cuisine santé » vert et blanc serait interchangeable ; la main de Gwen (feutre, surligneur) ne l'est pas.

## Trois directions
1. **La fiche recette de Gwen** (objet : fiche dessinée, `12-croissants-apero.jpg`). Chaque page est une fiche : titre surligné, étapes numérotées sur tache jaune, liste d'« ingrédients » (ce qui est compris), posée de biais sur du papier sulfurisé. Voix d'affiche manuscrite au feutre, lecture en slab serif (mot-symbole du logo).
2. **Le bocal sur la nappe vichy** (objet : bocaux `22`, `23`, `27`). Masque d'image en bocal, bandeaux vichy rouge, étiquettes de bocal pour les tarifs. Risque : la nappe vichy est un code générique de « fait maison » ; seules 3 photos la portent.
3. **La pomme-cuillère du logo** (objet : `00-logo.png`). Cercles d'assiette, masques ronds, vert pomme partout. Risque : tout site « healthy » peut porter ce système ; éliminée pour manque de singularité.

## Choix : 1, la fiche recette
| Critère | Fiche recette | Bocal vichy | Pomme-cuillère |
|---|---|---|---|
| Singularité (fait du lieu) | forte : fiche faite main par Gwen, métier de transmission | moyenne | faible (éliminée) |
| Faisabilité avec les photos | toutes les photos de plats s'y posent comme « résultat » de la fiche | 3 photos seulement | bonne |
| Lisibilité de la carte (tarifs) | forte : une fiche par formule, « ingrédients » = ce qui est compris | moyenne | moyenne |
| Système de composants (R1) | fiche, numéro surligné, surligneur, papier sulfurisé, trait de feutre | masque, bandeau | masque rond |

Concept en une phrase : **Oh Happy Food se lit comme la fiche recette que Gwen dessine pour ses ateliers : un titre surligné, des étapes numérotées et ce qu'il faut pour cuisiner ensemble.**

Objet directeur : fiche recette dessinée, `data/restaurants/oh-happy-food/photos/12-croissants-apero.jpg` (montrée en entier, sans recadrage, sur la page Gwen).

Refero (exécution) : non téléchargé dans cette phase (sobriété, 40 réponses) ; références d'exécution prises dans l'objet lui-même. Noté comme écart dans ETAT.md.

## Principes d'implémentation
- Typographie : Kalam 700 (feutre) pour l'affiche, les numéros et les prix ; Zilla Slab 400 pour la lecture (parenté avec le mot-symbole du logo).
- Couleur : papier blanc cassé, papier sulfurisé, encre de feutre bleu nuit ; accent plein jaune-vert du logo (boutons) ; surligneur bleu pâle (titres).
- Espacement : fiches de biais (± 1,5°) qui chevauchent les photos ; marges généreuses, rythme d'étapes.
- Images : plats vus du dessus, recadrage carré ou 3:2, aucun filet ; la meilleure (30) en héros d'accueil.
- Hiérarchie : h1 manuscrit surligné, étapes numérotées, prix en manuscrit jamais plus grand que le nom de la formule.
