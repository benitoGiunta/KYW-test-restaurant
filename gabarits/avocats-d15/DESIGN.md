# avocats-d15 « Nom en mémos »

Source : cahier `d15` de `data/portfolio-avocats/directions.json`. Client de référence : HEGER Association d'avocats (Namur).

## Concept Card
- Idée : le nom Heger est le seul signe propre du cabinet ; ce qu'il a d'abondant, ce sont 111 questions publiées. Le site écrit le nom avec ces questions : de loin on lit HEGER, de près on lit ce que le cabinet explique.
- Métaphore : un calligramme.
- Verbe de mouvement : détacher.
- Signature : HEGER sur une seule rangée dès 1200 px (15 modules et 4 jours sur toute la largeur utile, aligné sur le logo ; révision collection), sur deux lignes HEG / ER de 900 à 1199 px ; accroche sous le nom ; lettres de pavés sur 3 × 5 modules, un titre entier par pavé de 1, 2 ou 3 modules ; cases hors lettre en tuile `#DCDCD6` (`.creux`) pour que la silhouette noire se lise en vignette.
- Étalon : dnco (`captures/dnco/desktop-haut.png`), le nom qui commande la page. Mosaïque : hannessnellman (bord à bord), lenzstaehelin (veille vivante).
- Émotion : l'assurance tranquille d'une maison qui a un nom.

## Système
- Palette : fond `#F7F7F5`, encre et pavés `#121212`, texte doux `#545450`, citron `#EAE15A` (survol, rendez-vous), vert calque `#B9D7C4` (tuiles à réponse), gris tuile `#DCDCD6` (liens).
- Typo : Clash Grotesk 500/600 (Fontshare, -0.03em) pour le nom, les titres et les tuiles ; Plus Jakarta Sans 400/500 (Google) pour le texte et les pavés (13/15 px ; 12 px sous 760 px de haut).
- Grille : aucune grille visible. Nom ≥ 1200 px : largeur `(100cqw − 2 gouttières) / 16,2`, hauteur `clamp(44px, 1,15 × largeur, (100svh − en-tête − 10rem) / 5,4)` ; 900-1199 px : module `h = max(44px, (100svh − en-tête − 8,5rem) / 10,35)`, largeur `(100cqw − 2 gouttières) / 9,6` (HEG bord à bord), jour de 2 px ; texte des pavés `#8F8F89` (la lettre reste une masse noire). Mosaïque : 4 colonnes (2 sous 900 px), sans gouttière.
- Radius 0. Imagerie : typographie seule à l'ouverture ; portraits noir et blanc en tuiles.
- Motion (phase 2, faite) : power3.inOut ; pose des pavés lettre par lettre (0,12 s par lettre, 0,03 s par module), détachement au scrub sur 100vh (Flip par paquets de matière, blocs encre en vol, texte à l'atterrissage, retour au nom en haut de page) ; sous 900 px, le nom plein se défait au défilement ; tuiles en stagger ; rideau encre entre les pages ; aucun mouvement au repos ; reduced motion : tout statique.

## Wireframes
```
ACCUEIL (1er écran)                          puis
+ Heger   Questions Matières ...  [RDV] +    +------+------+------+------+
|  ▛▀▜  ▛▀▀  ▛▀▀                       |    |MATIÈR| rép. | rép. | rép. |
|  ▌ ▐  ▌▀▀  ▌ ▀▌   (HEG)              |    | rép. |visage| lien | lien |
|  ▘ ▝  ▀▀▀  ▀▀▀▘                      |    |honor.| ...  |  RDV | ...  |
|  accroche          ▛▀▜  (ER)          |    +------+------+------+------+
|                    ▌▀▖                |    |  Une question proche ?  [RDV] |
+---------------------------------------+    +---------------------------+

PAGE INTÉRIEURE                              390 px
+ [initiale en pavés]  Titre           +     [H E G E R pleins, 1 module citron par lettre]
|                      chapeau         |     accroche + 5 pavés-questions (H, E, G, E, R)
+ contenu : mosaïque / colonnes        +     [tuile][tuile]
                                             [Rendez-vous][Appeler] fixes
```
- Questions : initiale « ? », filtre 9 matières, mosaïque (43 réponses sur place, autres titres vers avocatsheger.be).
- Matières : index en 9 tuiles encre + 4 services ; une page par matière (initiale, situations, mémos, équipe).
- Avocats : une ligne par avocat (portrait ou initiale), secrétariat, le cabinet, publications.
- Honoraires, Rendez-vous (V1, formulaire `mailto:`), Contact et accès, Mentions : initiale + colonnes.
- 404 : HEGER dont le G n'a aucun titre.

## Test de généricité
Sans le nom, il ne reste rien, et c'est voulu : le nom est écrit avec les questions réelles du cabinet, qu'aucun autre site ne possède. Écartés : bibliothèque floutée, poignée de main, balance, marteau, colonnes.
