# Yummy Ramen · raw-skills · direction (phase 1, 30/12/2026)

Méthode : `website-art-direction` (cadrage, inventaire, audit, 3 directions, comparaison). Pas d'arrêt pour approbation (mode agent sans question) : le choix est tranché ici sur critères écrits.

## 1. Cadrage
- Site : Yummy Ramen, restaurant de ramen, Rue de Bruxelles 26, 5000 Namur. 4 pages + 404 : accueil, carte, esprit (`/esprit/`), infos.
- Public : passants du centre de Namur, étudiants et bureaux du midi, commandes à emporter et livraison (avis Takeaway, commande en ligne).
- Décision : quel objet réel du lieu devient le système graphique.
- Contraintes : faits seulement depuis `donnees.json` ; 89 lignes de carte (R11, forme « plus de 60 lignes ») ; une seule vraie photo de qualité.

## 2. Inventaire des preuves
| Fichier | Ce qu'il apporte | Limite |
|---|---|---|
| `photos/10-carte-2024.jpg` (1804×2520) | La carte imprimée 2024 : fond brun très sombre à motif de vagues, chaque plat numéroté dans un petit carré (1 à 48, 277 à 282), menus A à E dans des cercles, listes encadrées d'un filet doré aux coins arrondis, mots verticaux (« MENU », « ACCOMPAGNEMENTS », « YUMMY RAMEN » en colonne noire), bols photographiés d'en haut en disques | Filigrane d'imprimeur : source visuelle seulement, jamais affichée |
| `photos/06-logo.png` (70 px) | Cercle rouge tracé au pinceau autour d'une flamme et d'un bol | Trop petit pour un grand format |
| `photos/01-ramen-signature.jpg` (1000²) | Seule vraie photo de qualité (4) : bol noir à bord rouge, nori, œuf mollet | 1000 px : affichage ≤ 667 px |
| `photos/02` à `04` (1000²) | Gyoza, tempura, yakitori (qualité 3, aspect banque d'images) | Petit format, mention « photo d'illustration » |
| `photos/05` (1000×668) | Bol en pierre (qualité 2, plat absent de la carte) | Écarté |
| `site-actuel/desktop-haut.png` | Noir, jaune d'or (#fcc24a), police ronde grasse | Gabarit Colorlib, rien de propre |

## 3. Audit (observations / hypothèses)
Observations : le site actuel est un one-page de gabarit ; la carte est une image JPEG ; seul le héros photo porte l'identité. La carte imprimée, elle, a un vrai système : numéros, cadres, disques, mots verticaux, fond brun à vagues, doré.
Hypothèses : la clientèle commande « par numéro » (indice : numéros imprimés sur la carte) ; la carte imprimée est l'objet le plus vu du lieu (posée sur les tables ou au comptoir) — non prouvé, non affirmé dans le texte.

## 4. Trois directions, chacune sur un objet réel
1. **La carte numérotée** (objet : `10-carte-2024.jpg`). Concept : « Chez Yummy Ramen, la carte imprimée range chaque bol par numéro : le site se lit comme cette carte ». Système : pastille-numéro, cadre-prix doré, bande verticale, disque-bol, fond brun à vagues. Risque : rester une copie de PDF ; remède : la carte devient interactive (familles repliables, filtre) et les composants composent des scènes.
2. **Le cercle au pinceau** (objet : `06-logo.png`). Concept : le cercle rouge du logo comme cadre de chaque image et ponctuation. Système : anneaux, masques ronds, rouge. Risque : un cercle rouge au pinceau sert à n'importe quel japonais de quartier → **éliminé** (pas assez singulier).
3. **Les sets A à E** (objet : la colonne des menus A–E de la carte, `08`/`09` et `10`). Concept : cinq lettres cerclées, un ramen + un accompagnement. Système : lettres cerclées, assemblages par paires. Risque : ne couvre qu'une rubrique de 5 lignes sur 89 ; la carte longue resterait hors système.

## 5. Choix motivé
| Critère | 1 Carte numérotée | 2 Cercle | 3 Sets A–E |
|---|---|---|---|
| Singularité (propre à ce lieu) | forte : numéros, colonne « YUMMY RAMEN », vagues brunes de CETTE carte | faible | moyenne |
| Faisabilité avec les photos | bonne : le système est graphique, une seule photo forte suffit | bonne | moyenne |
| Lisibilité de la carte (89 lignes) | excellente : la carte EST le système | neutre | faible |
| Aptitude à un système de composants (R1) | 5 composants | 2 | 2 |

**Retenue : 1, la carte numérotée**, qui absorbe le disque-bol (et le rouge du logo comme filet du disque) et les lettres A–E comme variante de la pastille.

Objet directeur : la carte imprimée 2024, fichier `data/restaurants/yummy-ramen/photos/10-carte-2024.jpg`. Phrase : « La carte imprimée de Yummy Ramen numérote chaque bol ; le site en reprend les numéros, les cadres dorés et la colonne verticale. »

Refero (exécution) : non téléchargé en phase 1 (budget de réponses) ; références d'exécution prises dans la carte elle-même. À reprendre en phase 2 si utile.
