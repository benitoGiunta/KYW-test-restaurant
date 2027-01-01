# Sanga · raw-skills · direction (phase 1)

Skill appliquée : `website-art-direction` (lue depuis `agents/variante-raw-skills/skills/`, copiée dans `~/.claude/skills/`). Pas d'arrêt pour approbation : le mode agent impose de décider (hypothèse notée).

## 1. Cadre
- Site : Sanga, ramen japonais, rue Saint-Loup 8, Namur. 4 pages + 404 : accueil, carte, esprit, infos.
- Public : habitués du centre de Namur, étudiants, clients de la commande en ligne (sur place, à emporter, livraison).
- Décision : un système graphique tiré d'un objet réel du lieu, qui tienne avec 4 photos de plats et un logo de 155 px.
- Contraintes : faits seulement depuis `donnees.json` ; pas de photo de salle ni de façade ; pas d'outil de réservation (téléphone + commande en ligne).

## 2. Inventaire des preuves (visuel seulement)
| Preuve | Ce qu'on y voit |
|---|---|
| `photos/01-udon-tempura.jpg` | Bol en porcelaine à **damier bleu cobalt et blanc** (motif ichimatsu), cellules de ~90 px, bord visible. |
| `photos/02-ramen-chashu-gyoza.jpg` | Même bol à damier en haut à droite, table en bois, louche en bois. |
| `photos/04-teriyaki-don.jpg` | Plateau laqué noir à bord rouge, bol blanc. |
| `photos/05-ramen-vue-dessus.jpg` | Deux bols vus de dessus, bord bleu à frise, baguettes, nappe claire. Seule photo large (1980 px). |
| `photos/07-logo.png` | Logo au trait : bol fumant (trois volutes), baguettes, 山河 sur le bol, « sanga » en colonne verticale. |
| `site-actuel/desktop-haut.png` | Site WooCommerce : voile mauve sur la photo 05, Lato, vignettes carrées « Commandez maintenant ». |
Manques : salle, façade, équipe, histoire, réseaux sociaux. Limite : aucune direction « lieu » (salle, comptoir) n'est prouvable.

## 3. Audit (observations / hypothèses)
Observations
- Typo unique (Lato) en capitales fines, sans voix d'affiche.
- Couleur : aucune couleur de marque ; voile mauve qui ternit la photo héros.
- Images : photos de qualité inégale (720 px smartphone, 1024 px, une 1980 px d'aspect banque d'images).
- Hiérarchie : le site est une boutique ; la carte est éclatée en vignettes sans prix visibles.
- Le damier bleu revient sur deux photos et sur une vignette du site : c'est le seul objet de service reconnaissable.
Hypothèses
- Le bol à damier est la vaisselle de la maison (il apparaît sur deux photos prises sur place, même table).
- Le public choisit d'abord son bouillon (miso, shio, shoyu), puis sa nouille.

## 4. Trois directions, chacune sur un objet réel
1. **Le bol à damier** (objet : bol ichimatsu bleu cobalt, `01-udon-tempura.jpg`, `02-ramen-chashu-gyoza.jpg`).
   Concept : « Chez Sanga, tout se sert dans le bol à damier bleu. » Le damier devient la grille du site : cases de carte, bandes de transition, bord de bol autour des photos. Palette porcelaine / cobalt / sauce soja, accent bouillon.
   Risques : un damier peut vite faire nappe de pique-nique ; tenu par le cobalt profond et des cases rares.
2. **Le bol fumant du logo** (objet : logo, `07-logo.png`).
   Concept : le trait du logo (bol, trois volutes, colonne « sanga ») dessine les pages au fil. Sobre, très lisible.
   Risques : logo de 155 px à redessiner, le trait seul est pauvre en matière ; proche de n'importe quel logo de bol de soupe.
3. **Le plateau laqué** (objet : plateau noir à bord rouge, `04-teriyaki-don.jpg`).
   Concept : pages en plateaux noirs à liseré rouge, plats posés dessus.
   Risques : un seul cliché le montre ; plateau laqué générique de tout restaurant japonais.

Élimination : la direction 3 pourrait servir à n'importe quel japonais (plateau standard) : éliminée. La direction 2 reste générique (bol fumant = pictogramme universel de soupe).

## 5. Choix motivé
| Critère | 1 Damier | 2 Logo | 3 Plateau |
|---|---|---|---|
| Singularité (propre à Sanga) | forte : vaisselle photographiée chez eux | moyenne | faible |
| Faisabilité avec les photos | 2 photos montrent le bol ; les autres plats se posent dans des « cases » | bonne | 1 photo |
| Lisibilité de la carte | 33 lignes en cases régulières, lisibles | bonne | moyenne (fond noir) |
| Système de composants (R1) | damier, bord de bol, case, bande : 4 composants naturels | 2 (trait, colonne) | 2 |

**Retenue : 1, le bol à damier**, avec un emprunt assumé au logo : la colonne verticale « sanga » devient l'étiquette verticale des sections (même objet de marque, pas une seconde direction).

Objet directeur : le bol à damier bleu cobalt, fichier `photos/01-udon-tempura.jpg` (visible en entier en coin de `02-ramen-chashu-gyoza.jpg`). Le bol se montre en entier sous forme de composant (cercle de photo ceint d'un anneau de damier), pas seulement en photo.

## 6. Exécution (Refero)
Refero (`referodesign/refero_skill`) n'a pas été téléchargé en phase 1 (budget de réponses) : l'exécution s'appuie sur le socle R1 à R22. À reprendre en phase 2 si le budget le permet.
