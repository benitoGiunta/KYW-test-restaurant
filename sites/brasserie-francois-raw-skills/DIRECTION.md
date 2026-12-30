# Direction · Brasserie François, raw-skills (phase 1, 30/12/2026)

Skill : `website-art-direction` (lue et appliquée à la lettre ; l'étape « stop for approval » est remplacée par le choix écrit ci-dessous, faute d'interlocuteur : consigne « ne pose aucune question »).

## 1. Cadre
- Site vitrine de 4 pages + 404 : accueil, carte, l'étage (esprit du lieu : décor, salle classée, brunch), infos.
- Public : Namurois et visiteurs du centre qui cherchent une brasserie classique (moules, huîtres, choucroute, gibier), familles du brunch, organisateurs de réceptions.
- Décision : quel objet réel du lieu devient le système graphique.
- Contraintes : faits seulement depuis `donnees.json` ; photos du dossier seulement (10 exploitables, aucune façade) ; 390 et 1440 px ; sans JS.

## 2. Preuves (visuel seulement)
- `photos/11-logo.png` : monogramme BF dans des anneaux dorés entrelacés, « BRASSERIE » maigre espacé + « FRANÇOIS » gras condensé, ruban doré « NAMUR ».
- `site-actuel/desktop-haut.png` : sous-main de table noir imprimé du logo doré, couverts, verres ; bandeau noir charbon, pictos dans des anneaux dorés.
- `photos/06-moules-casseroles.jpg` : casseroles de moules vues du dessus, cercles réguliers.
- `photos/07-table-assiette-saumon.jpg` : banquette de cuir brun, table vernie, verres.
- `photos/09-salle-receptions.jpg` : plafond peint et doré de la salle à l'étage.

## 3. Audit
Observations :
- Identité noir et or déjà forte (logo, sous-mains) ; police condensée de type DIN/Oswald.
- Photos de plats professionnelles (1024 × 680, fond clair) ; panoramas 900 × 360 de la salle et de la terrasse ; bannière brunch à texte incrusté (qualité 2).
- Le site actuel éclate la carte en 10 sous-pages ; le widget de réservation couvre l'écran.
Hypothèses :
- Le noir et or seul risque le cliché « luxe » : il faut une surface claire (assiette, nappe) pour la lecture de la carte.
- Le cercle (anneaux du logo, casseroles, assiettes vues du dessus) est le motif qui relie identité et photos.

## 4. Trois directions
1. **Le sous-main noir et or** — objet : le sous-main de table imprimé du monogramme BF (`site-actuel/desktop-haut.png`, logo `photos/11-logo.png`). Le site se pose comme une table : panneaux noirs à double filet doré (sous-main), anneaux dorés qui cadrent les photos rondes (assiette, casserole), ruban « NAMUR » comme étiquette. Risque : sombre ; corrigé par des sections crème (assiette).
2. **Le plafond de l'étage** — objet : le plafond peint et doré de la salle classée (`photos/09-salle-receptions.jpg`). Caissons, corniches et dorures en cadres. Risque : une seule photo de 900 px, trop faible pour porter tout un système ; la carte n'a rien à voir avec ce plafond.
3. **La casserole de moules** — objet : la casserole inox vue du dessus (`photos/06-moules-casseroles.jpg`). Grille de cercles, inox et noir de moule. Risque : réduit la brasserie à un seul plat ; huîtres, gibier, brunch n'y trouvent pas leur place.

Élimination : la direction 3 servirait à n'importe quelle moulerie de la côte ; la 2 est propre au lieu mais pas faisable avec une seule photo moyenne.

## 5. Choix (critères écrits)
| Critère | 1 Sous-main | 2 Plafond | 3 Casserole |
|---|---|---|---|
| Singularité (seul ce lieu) | forte : monogramme BF, ruban NAMUR | forte | faible |
| Faisabilité avec les photos | bonne : 8 plats ronds sur fond clair + salle | faible (1 photo) | moyenne |
| Lisibilité de la carte | bonne : sous-main = panneau de carte | moyenne | moyenne |
| Système de composants (R1) | Anneau, Ruban, Sous-main | Caisson | Cercle seul |

**Retenue : 1, le sous-main noir et or.** Concept en une phrase : *à la Brasserie François, chaque table porte un sous-main noir frappé de l'anneau doré BF ; le site est ce sous-main, où l'anneau cadre les assiettes et le ruban « Namur » signe chaque rubrique.*

Objet directeur : sous-main noir et or au monogramme BF — fichiers `data/restaurants/brasserie-francois/site-actuel/desktop-haut.png` et `photos/11-logo.png`.

## 6. Exécution (Refero)
Refero (`referodesign/refero_skill`) non téléchargé dans cette phase (budget de réponses) : l'exécution s'appuie sur les références de l'objet lui-même. Hypothèse notée dans ETAT.md.
