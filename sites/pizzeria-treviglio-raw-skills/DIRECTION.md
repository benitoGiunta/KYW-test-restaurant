# DIRECTION — Pizzeria Treviglio (Flawinne), variante raw-skills

Skill appliquée : `website-art-direction` (étapes 1 à 5 ; l'étape 6 « attendre l'accord » est remplacée par la consigne « décide, note tes hypothèses »).

## Cadre
- Site : 4 pages + 404 (accueil, carte, le four, infos). Public : familles et habitués de Flawinne / Namur qui cherchent une pizzeria de quartier, la carte et ses prix, l'horaire et le numéro.
- Décision : l'objet réel du lieu qui devient le système graphique (R1).
- Preuves visuelles : `photos/` (20 fichiers), `dossier.md` (palette observée du site actuel), logo `09-logo.png`. Faits : `donnees.json` seulement.
- Limites : aucune photo de plus de 1280 px (images extraites de la vidéo du site) ; 8 vignettes de plats à 300 px ; pas de façade ; pas d'année, d'histoire ni de nom de chef (`histoire: null`, `equipe: []`).

## Audit
Observations
- Le four à bois en briques est l'objet le plus photographié : 04, 08, 11, 14, 15, 19 (six fichiers sur dix-huit photos utiles). Sa bouche est un **arc surbaissé en briques claires**, bordé de deux portes métalliques en demi-lune (14, 15), posé sur une **sole de granit noir** (15 : la pizza sortie repose sur ce plan).
- Les murs de salle sont en **briques rouges** (16), les tables portent des **serviettes rouges pliées dans les verres** (05, 16, 17).
- Logo : ruban tricolore, « Treviglio » en script, « Ristorante e Pizzeria » en slab à empattements épais (09).
- Site actuel : rouge vif, crème, titres serif gras ; photos de galerie à 300 px (dossier.md).
Hypothèses
- Le four ouvert sur la salle est ce qui distingue le lieu d'une pizzeria de livraison ; c'est aussi ce que la vidéo « Signature Treviglio » du site met en scène.
- Les vignettes de plats ne peuvent pas porter une grande mise en page : le site doit tenir sur les images 1280 × 720 du four et de la salle.

## Trois directions
1. **La bouche du four** — objet : l'arc en briques du four à bois (`14-four-a-bois-cuisson.jpg`, `15-pizza-sortie-du-four.jpg`). Chaque image passe par une voûte surbaissée ; chaque section repose sur une « sole » de granit ; les changements de section sont des rangs de briques décalés. Lueur de braise comme matière.
2. **La serviette rouge** — objet : la serviette rouge pliée en cornet dans le verre (`05-table-verres-serviettes-rouges.jpg`, `17-salle-principale.jpg`). Pointes rouges comme marqueurs, pli en diagonale comme séparateur. Risque : l'objet est petit, présent en vignette 300 px seulement en gros plan ; il vaut pour beaucoup de trattorias.
3. **Le ruban du logo** — objet : le ruban tricolore de l'enseigne (`09-logo.png`). Ondulation verte-blanche-rouge en séparateur. **Éliminée** : le drapeau italien servirait à n'importe quel restaurant italien.

## Choix
| Critère | 1 Bouche du four | 2 Serviette rouge | 3 Ruban |
|---|---|---|---|
| Singularité (propre au lieu) | forte : arc clair + portes demi-lune + sole noire, visibles sur 6 photos | moyenne | faible (éliminée) |
| Faisabilité photo | les 4 meilleures photos (11, 14, 15, 19) montrent l'objet | 2 photos utilisables | logo seul |
| Lisibilité de la carte | sole = bandeau sombre net pour les prix ; carte sur fond farine | bonne | — |
| Système de composants (R1) | voûte (masque), sole (fond de titre / socle), rang de briques (séparateur), lueur (matière), pelle (marqueur) | 2 composants | 1 |

**Retenu : 1, la bouche du four.** Concept en une phrase : *chez Treviglio, tout passe par la bouche du four à bois ; le site se lit à travers elle.*
Objet directeur : l'arc du four, fichier `15-pizza-sortie-du-four.jpg` (objet visible en entier, avec la sole et la pizza), secondaire `14-four-a-bois-cuisson.jpg`.
La serviette rouge reste une touche d'accent (couleur du bouton), pas un composant.

## Exécution (Refero, après le choix)
Références embarquées de Refero consultées pour l'exécution seulement : masques d'image en arc, titres en surimpression sur le bas de l'image, carte en familles repliables avec index collant. Aucune n'a fixé la direction.
