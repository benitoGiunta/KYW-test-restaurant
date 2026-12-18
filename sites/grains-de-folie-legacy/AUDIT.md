# Audit Hallmark · Grains de Folie · 2026-12-18

Source : https://www.grains-de-folie.be (WordPress, Divi), page d'accueil sauvegardée (`data/restaurants/grains-de-folie/site-actuel/page.html`, captures desktop et mobile). Sloplint `--before` rendu (CSS externe chargé dans le HTML sauvegardé) : 208 FAIL, 90 REFLEX, 21 WARN, détail dans `.hallmark/before.txt` (gitignoré).

Genre inféré : editorial (traiteur événementiel, consommateurs et entreprises, tout sauf SaaS ou sombre). Job : demander un devis (proche de `book`, sans réservation en ligne ni horaires).

## Lecture en quatre lignes
1. Pour quoi : présenter un traiteur événementiel et mener au devis (bouton « Devis » orange dans le menu).
2. Ce qui reste : identité noir et orange vif, bonnes photos d'événements, offre rangée par formule, routes (à propos, formules, salles, concepts, contact, devis).
3. Ce qui se lit généré : hero photo + titre de 8 mots (58), deux cartes « Service / Expérience » (8), coupe diagonale, pied à 6 colonnes (42), noir et blanc purs (7b), six familles de polices (37), 709 mots en accueil (58), trois largeurs de conteneur (F15).
4. Ce qui est cassé : `.et_animated` caché au repos (FAIL 62, contenu invisible sans script), aucun `:active` ni `:disabled` (26b), mesure de 96 caractères (25), 900 px de vide sous le hero (79), carte et prix absents.

## Structure d'origine
Menu : À propos, Traiteurs (entreprise, privé), Les formules (cinq), Les salles, Nos concepts, Blog, Job, Contact, Devis. Accueil : hero photo (tablée aux cierges magiques), titre « Traiteur Grains de Folie, Créateur d'émotions culinaires », deux cartes, coupe diagonale noire. Animations d'apparition Divi. Mobile 375 : menu burger, correct. Pied « © By Poush ».

## Findings par tier (before.txt)
- Floor : 62 (opacité 0 au repos), 34 non, 26a partiel.
- Reflex : 7b noir/blanc purs, 24b hors échelle 4 px (x78), 25 mesure, 26b états, 37 six polices, 49b libellé qui passe à la ligne à 320, 79 vide sous le hero.
- Finish / jugées : 3 filet latéral, 10b transition de marge, 29 lueur chromatique, 40 contrastes, 41 surface sombre, 42 pied à colonnes, 58 mots, 77 une section, F3 sans text-wrap balance, F15 trois conteneurs, F19 quatre graisses, F21 h1 vers h3, F22 justifié sans césure, F26 fins de titre orphelines.

## Axes d'amélioration (par coût)
Peu cher : états des contrôles, mesure, un conteneur, `text-wrap`, contraste. Moyen : une seule police de titre, tokens de couleur, hero lisible sans script. Seul le redesign full règle : la composition en deux cartes + coupe diagonale, le pied à colonnes et l'identité typographique.
Blog et Job (menu d'origine) : sans contenu dans le dossier, non repris (voir ETAT.md, `dropped`).
