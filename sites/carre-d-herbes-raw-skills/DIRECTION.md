# Direction : Carré d'herbes (variante raw-skills)

Méthode : `website-art-direction` (SKILL.md lu dans `agents/variante-raw-skills/skills/`, l'installation dans `~/.claude/skills/` ayant été refusée par le mode auto). Faits : `data/restaurants/carre-d-herbes/donnees.json` seulement. Photos, `site-actuel/` et `dossier.md` : matière visuelle.

## Cadre
- Site : maquette vitrine de 4 pages + 404 (accueil, carte, maison, infos).
- Public : table gastronomique décontractée de Wépion, clientèle namuroise qui réserve par téléphone, cadeaux (bon cadeau), fêtes.
- Décision : une direction graphique tirée d'un objet réel du lieu, qui devient système de composants (R1).
- Limites : pas de photo du chef identifiée (les cuisiniers des photos 15, 16, 17 ne sont pas nommés), façade en 600 px seulement, aucune note publique affichable (Gault&Millau et Google contradictoires ou à vérifier : omis).

## Audit de l'existant (site-actuel/desktop-haut.png, photos/)
Observations :
- En-tête bleu nuit, logo gris clair « Carré d'herbes / Restaurant » dont le « h » est une longue tige d'herbe calligraphiée ; bouton vert pomme « Comment réserver? ».
- Héros : gros plan de l'assiette en dentelle (13) avec titre centré blanc et sérif de lecture fine ; bas de héros en pointe.
- Photos : 25 fichiers, cuisine de haut niveau en 2048 px (11, 12, 13, 14), salles en 1920 px (01, 02, 03), parc et carré potager (05), façade brique rouge en 600 px (06).
- Matières visibles : brique rouge de la façade (06), brique blanchie et arches en lattes de bois clair (02, 04), bois brut des tables, bacs potagers carrés en bois dans la pelouse (05), assiettes noires grenées (11, 21).
Hypothèses :
- Le bleu nuit et le vert pomme de l'existant sont des choix du prestataire web, pas du lieu (aucune photo ne les porte).
- La force du lieu tient dans son nom à triple sens (tour carrée, carré potager, chef Herbay) : c'est le seul fait que personne d'autre ne peut revendiquer.

## Trois directions (chacune sur un objet réel nommé)
1. **Le carré potager** — objet : les bacs carrés d'aromates dans le parc (`05-parc-potager.jpg`), qui donnent son nom au lieu. Système : la parcelle carrée (masque d'image 1:1), la grille de semis (les menus en rangs de carrés, un carré par assiette), la tige (trait d'herbe tiré du « h » du logo) comme séparateur, l'étiquette de semis comme fond de titre. Fond crème brique blanchie, vert d'herbe sombre, accent brique.
2. **Les arches de lattes** — objet : les arches en lattes de bois de la salle (`02-salle-table-voutes.jpg`, `04-salle-mur-brique.jpg`). Système : masques en arc, filets verticaux de lattes, rythme de colonnes. Risque : l'arche est un motif courant (cafés, boutiques), peu lisible pour une carte.
3. **La tour de brique** — objet : la tour carrée de la façade (`06-facade-maison.jpg`). Système : appareillage de brique en fond, fenêtres à meneaux comme cadres. Risque : façade en 600 px seulement, brique en texture = cliché « maison de maître ».

Élimination : la direction 2 pourrait servir à n'importe quel bistrot à décor bois (arche générique) : écartée. La 3 n'a pas de photo assez grande pour porter l'objet en entier : écartée.

## Comparaison (critères écrits)
| Critère | 1 Carré potager | 2 Arches | 3 Tour |
|---|---|---|---|
| Singularité (le nom du lieu) | forte : c'est le nom | faible | moyenne |
| Faisabilité avec les photos | 05 (1920) + 13 plats en 2048 recadrables en carré | 02, 04 bonnes | 06 en 600 px : non |
| Lisibilité de la carte | les menus en 2, 3, 4, 5 assiettes deviennent 2, 3, 4, 5 carrés : la donnée devient forme | neutre | neutre |
| Système de composants (R1) | parcelle, grille de semis, tige, étiquette | arc, latte | brique, meneau |

**Choix : direction 1, « Le carré potager ».** Phrase du concept : *le restaurant porte le nom de son carré d'aromates ; le site se plante en carrés, un carré par assiette.*

Objet directeur : le bac carré d'aromates du parc, `data/restaurants/carre-d-herbes/photos/05-parc-potager.jpg` (visible en entier sur la page Maison, photo 05 en 3:2 non recadrée au-delà du bac).

## Exécution (Refero non installé)
Le socle D (Refero, DESIGN.md CLI, web-typography) n'a pas pu être installé au niveau utilisateur (écriture dans `~/.claude/skills/` refusée). Exécution tirée des règles R1 à R20 et des SKILL.md du harnais lus dans le dépôt. Références d'exécution retenues de mémoire de métier : grilles de jardin en plan (planches de semis), étiquettes de pépiniériste, sommaire typographique de menu dégustation.
